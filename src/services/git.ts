import simpleGit, { SimpleGit, StatusResult } from 'simple-git';
import fs from 'fs';
import path from 'path';
import type { GitStatus } from '../types/index.js';

export async function cloneRepository(url: string, targetPath: string): Promise<void> {
  const git: SimpleGit = simpleGit();
  await git.clone(url, targetPath);
}

export async function getGitStatus(repoPath: string): Promise<GitStatus> {
  const git: SimpleGit = simpleGit(repoPath);
  
  const status: StatusResult = await git.status();
  const lastCommitDate = await getLastPullDate(repoPath);

  return {
    current: status.current,
    tracking: status.tracking,
    ahead: status.ahead,
    behind: status.behind,
    lastPullDate: lastCommitDate
  };
}

async function getLastPullDate(repoPath: string): Promise<string | null> {
  try {
    const git: SimpleGit = simpleGit(repoPath);
    const log = await git.log({ maxCount: 1 });
    return log.latest?.date || null;
  } catch {
    return null;
  }
}

export function isGitRepository(dirPath: string): boolean {
  const gitDir = path.join(dirPath, '.git');
  return fs.existsSync(gitDir);
}

export async function pullRepository(repoPath: string): Promise<void> {
  const git: SimpleGit = simpleGit(repoPath);
  await git.pull();
}
