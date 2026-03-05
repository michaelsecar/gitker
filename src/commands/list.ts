import { confirm, select } from '@clack/prompts';
import * as github from '../services/github.js';
import type { Repository } from '../types/index.js';
import { intro, logInfo, logWarn, logError, log } from '../utils/logger.js';

export async function listRepositories(): Promise<void> {
  intro('📋 Your Repositories');

  try {
    let page = 1;
    let repos: Repository[] = [];
    let hasMore = true;

    while (hasMore) {
      const newRepos = await github.listRepositories(page);
      repos = [...repos, ...newRepos];
      
      if (newRepos.length < 20) {
        hasMore = false;
      } else {
        const shouldContinue = await confirm({
          message: `Loaded ${repos.length} repos. Load more?`
        });
        
        if (!shouldContinue) {
          hasMore = false;
        } else {
          page++;
        }
      }
    }

    if (repos.length === 0) {
      logWarn('No repositories found');
      return;
    }

    logInfo(`Found ${repos.length} repositories:\n`);

    repos.forEach((repo) => {
      const icon = repo.private ? '🔒' : '📂';
      const lang = repo.language ? ` [${repo.language}]` : '';
      const desc = repo.description ? ` - ${repo.description.substring(0, 50)}` : '';
      
      log(`${icon} ${repo.name}${lang}${desc}`);
    });

  } catch (error) {
    logError(`Failed to list repositories: ${error}`);
  }
}

export async function selectRepository(): Promise<Repository | null> {
  intro('📋 Select Repository');

  try {
    let page = 1;
    let repos: Repository[] = [];
    let hasMore = true;

    while (hasMore) {
      const newRepos = await github.listRepositories(page);
      repos = [...repos, ...newRepos];
      
      if (newRepos.length < 20) {
        hasMore = false;
      } else {
        page++;
      }
    }

    if (repos.length === 0) {
      logWarn('No repositories found');
      return null;
    }

    const choices = repos.map(repo => ({
      label: repo.name,
      value: repo.full_name,
      hint: repo.language || (repo.private ? 'private' : 'public')
    }));

    const selected = await select({
      message: 'Choose a repository:',
      options: choices
    });

    if (!selected || typeof selected !== 'string') {
      logWarn('No repository selected');
      return null;
    }

    return repos.find(r => r.full_name === selected) || null;

  } catch (error) {
    logError(`Failed to list repositories: ${error}`);
    return null;
  }
}
