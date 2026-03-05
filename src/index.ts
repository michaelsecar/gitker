#!/usr/bin/env node

import { isAuthenticated } from './services/storage.js';
import * as login from './commands/login.js';
import * as list from './commands/list.js';
import * as clone from './commands/clone.js';
import * as status from './commands/status.js';
import * as deploy from './commands/deploy.js';
import { intro, log as logFn, logInfo, logWarn, logError } from './utils/logger.js';

const args = process.argv.slice(2);
const command = args[0];

async function main() {
  if (!command) {
    intro('🐙 Gitker CLI');
    
    logFn('Usage: gitker <command>');
    logFn('');
    logFn('Commands:');
    logFn('  login              Authenticate with GitHub');
    logFn('  logout             Logout from GitHub');
    logFn('  repos              List your repositories');
    logFn('  clone              Clone a repository');
    logFn('  status <path>      Show project status');
    logFn('  deploy <path>      Deploy with Docker');
    logFn('');
    logFn('Examples:');
    logFn('  gitker login');
    logFn('  gitker repos');
    logFn('  gitker status ./my-project');
    logFn('  gitker deploy ./my-project');
    
    process.exit(0);
  }

  if (!isAuthenticated() && command !== 'login') {
    logWarn('Not authenticated. Run "gitker login" first.');
    process.exit(1);
  }

  switch (command) {
    case 'login':
      await login.login();
      break;
      
    case 'logout':
      await login.logout();
      break;
      
    case 'repos':
      await list.listRepositories();
      break;
      
    case 'clone':
      await clone.cloneRepo();
      break;
      
    case 'status':
      const statusPath = args[1];
      await status.showStatus(statusPath);
      break;
      
    case 'deploy':
      const deployPath = args[1];
      await deploy.deploy(deployPath);
      break;
      
    default:
      logError(`Unknown command: ${command}`);
      logFn('Run "gitker" without arguments to see available commands');
      process.exit(1);
  }
}

main().catch(error => {
  logError(`Error: ${error}`);
  process.exit(1);
});
