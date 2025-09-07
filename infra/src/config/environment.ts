export interface EnvironmentConfig {
  environment: string;
  region: string;
  domainName?: string;
  certificateArn?: string;
  enableWaf: boolean;
  enableXRay: boolean;
  logLevel: string;
  corsOrigins: string[];
  cognito: {
    userPoolName: string;
    userPoolClientName: string;
    identityPoolName: string;
  };
  dynamodb: {
    billingMode: 'PAY_PER_REQUEST' | 'PROVISIONED';
    pointInTimeRecovery: boolean;
  };
  apiGateway: {
    throttleRateLimit: number;
    throttleBurstLimit: number;
  };
}

const baseConfig: Partial<EnvironmentConfig> = {
  enableXRay: true,
  corsOrigins: ['http://localhost:3000'],
  cognito: {
    userPoolName: 'kyntri-users',
    userPoolClientName: 'kyntri-web-client',
    identityPoolName: 'kyntri-identity',
  },
  dynamodb: {
    billingMode: 'PAY_PER_REQUEST',
    pointInTimeRecovery: true,
  },
  apiGateway: {
    throttleRateLimit: 1000,
    throttleBurstLimit: 2000,
  },
};

const environments: Record<string, EnvironmentConfig> = {
  dev: {
    ...baseConfig,
    environment: 'dev',
    region: 'us-east-2',
    enableWaf: false,
    logLevel: 'DEBUG',
  } as EnvironmentConfig,
  
  test: {
    ...baseConfig,
    environment: 'test',
    region: 'us-east-2',
    enableWaf: false,
    logLevel: 'INFO',
  } as EnvironmentConfig,
  
  stage: {
    ...baseConfig,
    environment: 'stage',
    region: 'us-east-2',
    enableWaf: true,
    logLevel: 'INFO',
    corsOrigins: ['https://stage.kyntri.com'],
  } as EnvironmentConfig,
  
  preprod: {
    ...baseConfig,
    environment: 'preprod',
    region: 'us-east-2',
    enableWaf: true,
    logLevel: 'WARN',
    corsOrigins: ['https://preprod.kyntri.com'],
  } as EnvironmentConfig,
  
  prod: {
    ...baseConfig,
    environment: 'prod',
    region: 'us-east-2',
    enableWaf: true,
    logLevel: 'ERROR',
    corsOrigins: ['https://app.kyntri.com'],
    apiGateway: {
      throttleRateLimit: 5000,
      throttleBurstLimit: 10000,
    },
  } as EnvironmentConfig,
};

export function getConfig(environment: string): EnvironmentConfig {
  const config = environments[environment];
  if (!config) {
    throw new Error(`Environment ${environment} not found`);
  }
  return config;
}