import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { promisify } from 'util';
import type { DockerInfo } from '../types/index.js';

const execAsync = promisify(exec);

export function detectDockerFiles(dirPath: string): DockerInfo {
  const dockerfilePath = path.join(dirPath, 'Dockerfile');
  const dockerComposePath = path.join(dirPath, 'docker-compose.yml');
  const dockerComposeYamlPath = path.join(dirPath, 'docker-compose.yaml');

  const hasDockerfile = fs.existsSync(dockerfilePath);
  const hasDockerCompose = fs.existsSync(dockerComposePath) || fs.existsSync(dockerComposeYamlPath);

  return {
    hasDockerfile,
    hasDockerCompose,
    isRunning: false
  };
}

export async function getContainerStatus(dirPath: string): Promise<boolean> {
  const projectName = path.basename(dirPath).toLowerCase().replace(/[^a-z0-9]/g, '-');
  
  try {
    const { stdout } = await execAsync(`docker ps --filter "name=${projectName}" --format "{{.Names}}"`);
    return stdout.trim().length > 0;
  } catch {
    return false;
  }
}

export async function deployWithDocker(dirPath: string): Promise<void> {
  const dockerInfo = detectDockerFiles(dirPath);
  
  if (!dockerInfo.hasDockerfile && !dockerInfo.hasDockerCompose) {
    throw new Error('No Dockerfile or docker-compose.yml found in this project');
  }

  if (dockerInfo.hasDockerCompose) {
    console.log('Running docker-compose up...');
    await execAsync('docker-compose up -d', { cwd: dirPath });
  } else {
    console.log('Building and running Docker container...');
    const imageName = path.basename(dirPath).toLowerCase();
    await execAsync(`docker build -t ${imageName} .`, { cwd: dirPath });
    await execAsync(`docker run -d --name ${imageName} ${imageName}`, { cwd: dirPath });
  }
}

export async function stopContainer(dirPath: string): Promise<void> {
  const projectName = path.basename(dirPath).toLowerCase().replace(/[^a-z0-9]/g, '-');
  
  try {
    await execAsync(`docker stop ${projectName}`);
    await execAsync(`docker rm ${projectName}`);
  } catch {
    throw new Error(`No container found for ${projectName}`);
  }
}

export async function isDockerAvailable(): Promise<boolean> {
  try {
    await execAsync('docker --version');
    return true;
  } catch {
    return false;
  }
}
