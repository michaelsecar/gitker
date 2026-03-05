import { text, select } from '@clack/prompts';
import path from 'path';
import * as docker from '../services/docker.js';
import { detectDockerFiles, isDockerAvailable } from '../services/docker.js';
import { intro, logInfo, logSuccess, logWarn, logError } from '../utils/logger.js';

export async function deploy(dirPath?: string): Promise<void> {
  intro('🚀 Deploy Project');

  const dockerAvail = await isDockerAvailable();
  if (!dockerAvail) {
    logError('Docker is not available on this system');
    return;
  }

  const targetPath = dirPath || await text({
    message: 'Project path:',
    placeholder: process.cwd()
  });

  if (!targetPath || typeof targetPath !== 'string') {
    logWarn('No path provided');
    return;
  }

  const resolvedPath = path.resolve(targetPath);

  const dockerInfo = detectDockerFiles(resolvedPath);

  if (!dockerInfo.hasDockerfile && !dockerInfo.hasDockerCompose) {
    logError('No Dockerfile or docker-compose.yml found');
    return;
  }

  if (dockerInfo.hasDockerCompose) {
    logInfo('Detected docker-compose.yml');
    
    const action = await select({
      message: 'Choose action:',
      options: [
        { label: 'Start services', value: 'up' },
        { label: 'Stop services', value: 'down' }
      ]
    });

    if (!action || typeof action !== 'string') return;

    if (action === 'up') {
      try {
        await docker.deployWithDocker(resolvedPath);
        logSuccess('Services started successfully!');
      } catch (error) {
        logError(`Failed to start services: ${error}`);
      }
    } else {
      try {
        await docker.stopContainer(resolvedPath);
        logSuccess('Services stopped');
      } catch (error) {
        logError(`Failed to stop: ${error}`);
      }
    }

  } else {
    logInfo('Detected Dockerfile');

    const isRunning = await docker.getContainerStatus(resolvedPath);
    
    const action = await select({
      message: 'Choose action:',
      options: isRunning 
        ? [{ label: 'Stop container', value: 'stop' }]
        : [{ label: 'Build & Run', value: 'run' }]
    });

    if (!action || typeof action !== 'string') return;

    if (action === 'run') {
      try {
        await docker.deployWithDocker(resolvedPath);
        logSuccess('Container started successfully!');
      } catch (error) {
        logError(`Failed to deploy: ${error}`);
      }
    } else {
      try {
        await docker.stopContainer(resolvedPath);
        logSuccess('Container stopped');
      } catch (error) {
        logError(`Failed to stop: ${error}`);
      }
    }
  }
}
