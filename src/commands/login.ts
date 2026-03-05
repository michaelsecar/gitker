import { text, confirm } from '@clack/prompts';
import { execSync } from 'child_process';
import * as storage from '../services/storage.js';
import * as github from '../services/github.js';
import { getToken } from '../services/storage.js';
import { intro, logInfo, logSuccess, logWarn, logError } from '../utils/logger.js';

const CLIENT_ID = 'YOUR_GITHUB_CLIENT_ID';
const SCOPES = 'repo user';

export async function login(): Promise<void> {
  intro('🔐 GitHub Login');
  
  const existingToken = getToken();
  if (existingToken && storage.isAuthenticated()) {
    const user = storage.getUser();
    logWarn(`Already logged in as ${user?.login}`);
    
    const shouldReauth = await confirm({
      message: 'Do you want to re-authenticate?'
    });
    
    if (!shouldReauth) {
      return;
    }
  }

  const authUrl = `https://github.com/login/device/code?client_id=${CLIENT_ID}&scope=${SCOPES}`;

  logInfo('To authenticate, please visit:');
  console.log(`\n  ${authUrl}\n`);
  
  logWarn('Note: If running on a remote server without a browser,');
  logWarn('copy the URL above and open it on your local machine.\n');

  const token = await text({
    message: 'Enter the device code from GitHub:',
    placeholder: 'XXXX-XXXX'
  });

  if (!token || typeof token !== 'string') {
    logError('Authentication cancelled');
    return;
  }

  try {
    execSync('gh auth login --with-token', {
      input: token,
      stdio: 'pipe'
    });
    
    logSuccess('Successfully authenticated!');
    
    const user = await github.authenticate();
    logSuccess(`Welcome, ${user.login}!`);
    
  } catch (error) {
    logError('Authentication failed. Please try again.');
    logError(String(error));
  }
}

export async function logout(): Promise<void> {
  storage.clearAuth();
  logSuccess('Logged out successfully');
}
