import { Octokit } from 'octokit';
import type { Repository } from '../types/index.js';
import * as storage from './storage.js';

let octokit: Octokit | null = null;

export function initOctokit(): void {
  const token = storage.getToken();
  if (token) {
    octokit = new Octokit({ auth: token });
  }
}

export function getOctokit(): Octokit {
  if (!octokit) {
    initOctokit();
  }
  if (!octokit) {
    throw new Error('Not authenticated. Run "github-cli login" first.');
  }
  return octokit;
}

export async function authenticate(): Promise<{ id: number; login: string }> {
  const token = storage.getToken();
  if (!token) {
    throw new Error('No token found. Please login first.');
  }

  const octokit = new Octokit({ auth: token });
  const { data: user } = await octokit.rest.users.getAuthenticated();

  storage.saveUser({ id: user.id, login: user.login });

  return { id: user.id, login: user.login };
}

export async function listRepositories(page = 1, perPage = 20): Promise<Repository[]> {
  const octokit = getOctokit();
  
  const { data: repos } = await octokit.rest.repos.listForAuthenticatedUser({
    sort: 'updated',
    direction: 'desc',
    page,
    per_page: perPage,
  });

  return repos.map(repo => ({
    id: repo.id,
    name: repo.name,
    full_name: repo.full_name,
    description: repo.description,
    html_url: repo.html_url,
    clone_url: repo.clone_url,
    language: repo.language,
    private: repo.private,
    default_branch: repo.default_branch,
    updated_at: repo.updated_at
  }));
}

export async function searchRepositories(query: string): Promise<Repository[]> {
  const octokit = getOctokit();
  
  const { data: repos } = await octokit.rest.search.repos({
    q: `${query} user:${storage.getUser()?.login}`,
    per_page: 20
  });

  return repos.items.map(repo => ({
    id: repo.id,
    name: repo.name,
    full_name: repo.full_name,
    description: repo.description,
    html_url: repo.html_url,
    clone_url: repo.clone_url,
    language: repo.language,
    private: repo.private,
    default_branch: repo.default_branch,
    updated_at: repo.updated_at
  }));
}
