import { text } from '@clack/prompts';
import path from 'path';
import * as git from '../services/git.js';
import * as list from './list.js';
import { intro, logInfo, logSuccess, logWarn, logError } from '../utils/logger.js';

const DEFAULT_CLONE_DIR = process.cwd();

export async function cloneRepo(): Promise<string | null> {
  intro('📥 Clone Repository');

  const repo = await list.selectRepository();
  
  if (!repo) {
    return null;
  }

  const targetDir = await text({
    message: 'Target directory:',
    placeholder: DEFAULT_CLONE_DIR,
    initialValue: path.join(DEFAULT_CLONE_DIR, repo.name)
  });

  if (!targetDir || typeof targetDir !== 'string') {
    logWarn('Clone cancelled');
    return null;
  }

  try {
    logInfo(`Cloning ${repo.full_name}...`);
    await git.cloneRepository(repo.clone_url, targetDir);
    logSuccess(`Successfully cloned to: ${targetDir}`);
    return targetDir;
  } catch (error) {
    logError(`Failed to clone: ${error}`);
    return null;
  }
}

export async function cloneToPath(repoUrl: string, targetPath: string): Promise<boolean> {
  try {
    await git.cloneRepository(repoUrl, targetPath);
    return true;
  } catch (error) {
    logError(`Failed to clone: ${error}`);
    return false;
  }
}
