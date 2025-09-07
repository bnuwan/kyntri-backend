import * as cdk from 'aws-cdk-lib';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as logs from 'aws-cdk-lib/aws-logs';
import { Construct } from 'constructs';
import { EnvironmentConfig } from '../config/environment';

export interface ApiConstructProps {
  config: EnvironmentConfig;
  mainTableName: string;
  mainTableArn: string;
  attachmentsBucketName: string;
  attachmentsBucketArn: string;
  eventBusName: string;
  eventBusArn: string;
  encryptionKeyArn: string;
  userPoolId: string;
  userPoolClientId: string;
  sharedLayerArn: string;
  lambdaRoleArn: string;
}

export class ApiConstruct extends Construct {
  public readonly api: apigateway.RestApi;
  public readonly lambdaFunctions: Record<string, lambda.Function> = {};

  constructor(scope: Construct, id: string, props: ApiConstructProps) {
    super(scope, id);

    const { config } = props;

    // Create Lambda functions
    this.createLambdaFunctions(props);

    // Create API Gateway
    this.api = new apigateway.RestApi(this, 'Api', {
      restApiName: `kyntri-api-${config.environment}`,
      description: 'Kyntri EHS Platform API',
      endpointConfiguration: {
        types: [apigateway.EndpointType.REGIONAL],
      },
      deployOptions: {
        stageName: config.environment,
        tracingEnabled: config.enableXRay,
        accessLogDestination: new apigateway.LogGroupLogDestination(
          new logs.LogGroup(this, 'ApiAccessLogs', {
            logGroupName: `/aws/apigateway/kyntri-${config.environment}`,
            retention: logs.RetentionDays.ONE_MONTH,
            removalPolicy: cdk.RemovalPolicy.DESTROY,
          })
        ),
        accessLogFormat: apigateway.AccessLogFormat.jsonWithStandardFields({
          caller: false,
          httpMethod: true,
          ip: true,
          protocol: true,
          requestTime: true,
          resourcePath: true,
          responseLength: true,
          status: true,
          user: true,
        }),
      },
      defaultCorsPreflightOptions: {
        allowOrigins: config.corsOrigins,
        allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowHeaders: [
          'Content-Type',
          'X-Amz-Date',
          'Authorization',
          'X-Api-Key',
          'X-Amz-Security-Token',
          'X-Tenant-Id',
        ],
      },
    });

    // Create API resources and methods
    this.createApiResources();
  }

  private createLambdaFunctions(props: ApiConstructProps) {
    const { config } = props;

    const commonEnvironment = {
      NODE_ENV: config.environment,
      LOG_LEVEL: config.logLevel,
      MAIN_TABLE_NAME: props.mainTableName,
      ATTACHMENTS_BUCKET_NAME: props.attachmentsBucketName,
      EVENT_BUS_NAME: props.eventBusName,
      USER_POOL_ID: props.userPoolId,
      USER_POOL_CLIENT_ID: props.userPoolClientId,
      ENCRYPTION_KEY_ARN: props.encryptionKeyArn,
      AWS_XRAY_TRACING_NAME: `kyntri-${config.environment}`,
    };

    const lambdaProps = {
      runtime: lambda.Runtime.NODEJS_20_X,
      architecture: lambda.Architecture.ARM_64,
      timeout: cdk.Duration.seconds(30),
      memorySize: 1024,
      environment: commonEnvironment,
      layers: [lambda.LayerVersion.fromLayerVersionArn(this, 'SharedLayer', props.sharedLayerArn)],
      role: iam.Role.fromRoleArn(this, 'LambdaRole', props.lambdaRoleArn),
      tracing: config.enableXRay ? lambda.Tracing.ACTIVE : lambda.Tracing.DISABLED,
      logRetention: logs.RetentionDays.ONE_MONTH,
    };

    // Incident handlers
    this.lambdaFunctions.createIncident = new lambda.Function(this, 'CreateIncidentFunction', {
      ...lambdaProps,
      functionName: `kyntri-${config.environment}-create-incident`,
      description: 'Create a new incident',
      code: lambda.Code.fromAsset('../services/dist', {
        exclude: ['**/*', '!handlers/incidents/create-incident.*'],
      }),
      handler: 'handlers/incidents/create-incident.handler',
    });

    this.lambdaFunctions.getIncident = new lambda.Function(this, 'GetIncidentFunction', {
      ...lambdaProps,
      functionName: `kyntri-${config.environment}-get-incident`,
      description: 'Get incident by ID',
      code: lambda.Code.fromAsset('../services/dist', {
        exclude: ['**/*', '!handlers/incidents/get-incident.*'],
      }),
      handler: 'handlers/incidents/get-incident.handler',
    });

    this.lambdaFunctions.listIncidents = new lambda.Function(this, 'ListIncidentsFunction', {
      ...lambdaProps,
      functionName: `kyntri-${config.environment}-list-incidents`,
      description: 'List incidents with filtering',
      code: lambda.Code.fromAsset('../services/dist', {
        exclude: ['**/*', '!handlers/incidents/list-incidents.*'],
      }),
      handler: 'handlers/incidents/list-incidents.handler',
      timeout: cdk.Duration.seconds(60), // Longer timeout for list operations
    });

    this.lambdaFunctions.updateIncident = new lambda.Function(this, 'UpdateIncidentFunction', {
      ...lambdaProps,
      functionName: `kyntri-${config.environment}-update-incident`,
      description: 'Update incident',
      code: lambda.Code.fromAsset('../services/dist', {
        exclude: ['**/*', '!handlers/incidents/update-incident.*'],
      }),
      handler: 'handlers/incidents/update-incident.handler',
    });

    this.lambdaFunctions.deleteIncident = new lambda.Function(this, 'DeleteIncidentFunction', {
      ...lambdaProps,
      functionName: `kyntri-${config.environment}-delete-incident`,
      description: 'Delete incident (soft delete)',
      code: lambda.Code.fromAsset('../services/dist', {
        exclude: ['**/*', '!handlers/incidents/delete-incident.*'],
      }),
      handler: 'handlers/incidents/delete-incident.handler',
    });

    this.lambdaFunctions.getIncidentStatistics = new lambda.Function(this, 'GetIncidentStatisticsFunction', {
      ...lambdaProps,
      functionName: `kyntri-${config.environment}-get-incident-statistics`,
      description: 'Get incident statistics for dashboard',
      code: lambda.Code.fromAsset('../services/dist', {
        exclude: ['**/*', '!handlers/incidents/get-incident-statistics.*'],
      }),
      handler: 'handlers/incidents/get-incident-statistics.handler',
      timeout: cdk.Duration.seconds(60),
    });

    // Add CloudWatch alarms for Lambda functions
    Object.entries(this.lambdaFunctions).forEach(([name, func]) => {
      // Error rate alarm
      new cdk.aws_cloudwatch.Alarm(this, `${name}ErrorAlarm`, {
        alarmName: `${func.functionName}-errors`,
        alarmDescription: `High error rate for ${func.functionName}`,
        metric: func.metricErrors(),
        threshold: 5,
        evaluationPeriods: 2,
        comparisonOperator: cdk.aws_cloudwatch.ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD,
      });

      // Duration alarm
      new cdk.aws_cloudwatch.Alarm(this, `${name}DurationAlarm`, {
        alarmName: `${func.functionName}-duration`,
        alarmDescription: `High duration for ${func.functionName}`,
        metric: func.metricDuration(),
        threshold: 25000, // 25 seconds
        evaluationPeriods: 2,
        comparisonOperator: cdk.aws_cloudwatch.ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD,
      });
    });
  }

  private createApiResources() {
    // Health check endpoint
    const healthResource = this.api.root.addResource('health');
    healthResource.addMethod('GET', new apigateway.MockIntegration({
      integrationResponses: [{
        statusCode: '200',
        responseTemplates: {
          'application/json': JSON.stringify({
            status: 'healthy',
            timestamp: '$context.requestTime',
            version: '1.0.0',
          }),
        },
      }],
      requestTemplates: {
        'application/json': '{"statusCode": 200}',
      },
    }), {
      methodResponses: [{ statusCode: '200' }],
    });

    // API version
    const v1 = this.api.root.addResource('v1');

    // Incidents resource
    const incidents = v1.addResource('incidents');
    
    // Incident statistics endpoint
    const incidentStats = incidents.addResource('statistics');
    incidentStats.addMethod('GET', new apigateway.LambdaIntegration(this.lambdaFunctions.getIncidentStatistics));

    // Incidents CRUD endpoints
    incidents.addMethod('POST', new apigateway.LambdaIntegration(this.lambdaFunctions.createIncident));
    incidents.addMethod('GET', new apigateway.LambdaIntegration(this.lambdaFunctions.listIncidents));

    // Individual incident resource
    const incident = incidents.addResource('{id}');
    incident.addMethod('GET', new apigateway.LambdaIntegration(this.lambdaFunctions.getIncident));
    incident.addMethod('PUT', new apigateway.LambdaIntegration(this.lambdaFunctions.updateIncident));
    incident.addMethod('PATCH', new apigateway.LambdaIntegration(this.lambdaFunctions.updateIncident));
    incident.addMethod('DELETE', new apigateway.LambdaIntegration(this.lambdaFunctions.deleteIncident));

    // TODO: Add other resources (actions, permits, inspections, etc.)
    
    // Error handling for undefined routes
    this.api.root.addProxy({
      anyMethod: true,
      defaultIntegration: new apigateway.MockIntegration({
        integrationResponses: [{
          statusCode: '404',
          responseTemplates: {
            'application/json': JSON.stringify({
              success: false,
              error: {
                type: 'NOT_FOUND',
                title: 'Endpoint Not Found',
                status: 404,
                detail: 'The requested endpoint does not exist',
              },
            }),
          },
        }],
        requestTemplates: {
          'application/json': '{"statusCode": 404}',
        },
      }),
      defaultMethodOptions: {
        methodResponses: [{ statusCode: '404' }],
      },
    });
  }
}