#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { KyntriStack } from './stacks/kyntri-stack';
import { getConfig } from './config/environment';

const app = new cdk.App();

const env = app.node.tryGetContext('env') || 'dev';
const config = getConfig(env);

new KyntriStack(app, `Kyntri-${config.environment}`, {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: config.region,
  },
  config,
  tags: {
    App: 'Kyntri',
    Environment: config.environment,
    Owner: 'EHS-Team',
    CostCenter: 'Engineering',
  },
});