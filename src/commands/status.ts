import { text } from '@clack/prompts';
import path from 'path';
import * as git from '../services/git.js';
import * as docker from '../services/docker.js';
import { isGitRepository } from '../services/git.js';
import type { ProjectStatus } from '../types/index.js';
import { intro, logInfo, logWarn, logError, log } from '../utils/logger.js';

export async function showStatus(dirPath?: string): Promise<void> {
  intro('📊 Project Status');

  const targetPath = dirPath || await text({
    message: 'Project path:',
    placeholder: process.cwd()
  });

  if (!targetPath || typeof targetPath !== 'string') {
    logWarn('No path provided');
    return;
  }

  const resolvedPath = path.resolve(targetPath);

  if (!isGitRepository(resolvedPath)) {
    logError('Not a Git repository');
    return;
  }

  try {
    const gitStatus = await git.getGitStatus(resolvedPath);
    const dockerInfo = docker.detectDockerFiles(resolvedPath);
    const isContainerRunning = await docker.getContainerStatus(resolvedPath);

    const status: ProjectStatus = {
      path: resolvedPath,
      git: gitStatus,
      docker: { ...dockerInfo, isRunning: isContainerRunning }
    };

    logInfo(`📁 Path: ${status.path}\n`);
    
    logInfo('📊 Git Status:');
    log(`   Branch: ${status.git.current || 'unknown'}`);
    log(`   Tracking: ${status.git.tracking || 'none'}`);
    log(`   Ahead: ${status.git.ahead}`);
    log(`   Behind: ${status.git.behind}`);
    log(`   Last Pull: ${status.git.lastPullDate || 'never'}\n`);

    logInfo('🐳 Docker:');
    log(`   Dockerfile: ${status.docker.hasDockerfile ? '✓' : '✗'}`);
    log(`   Docker Compose: ${status.docker.hasDockerCompose ? '✓' : '✗'}`);
    log(`   Container Running: ${status.docker.isRunning ? '✓' : '✗'}`);

  } catch (error) {
    logError(`Failed to get status: ${error}`);
  }
}
