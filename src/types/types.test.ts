import { describe, it, expect, beforeEach } from 'vitest';
import type { Repository, GitStatus, DockerInfo, ProjectStatus } from './index.js';

describe('Types', () => {
  describe('Repository', () => {
    it('should have correct structure', () => {
      const repo: Repository = {
        id: 1,
        name: 'test-repo',
        full_name: 'user/test-repo',
        description: 'Test description',
        html_url: 'https://github.com/user/test-repo',
        clone_url: 'https://github.com/user/test-repo.git',
        language: 'TypeScript',
        private: false,
        default_branch: 'main',
        updated_at: '2024-01-01T00:00:00Z'
      };

      expect(repo.id).toBe(1);
      expect(repo.name).toBe('test-repo');
      expect(repo.full_name).toBe('user/test-repo');
      expect(repo.private).toBe(false);
      expect(repo.language).toBe('TypeScript');
    });

    it('should allow null description and language', () => {
      const repo: Repository = {
        id: 1,
        name: 'test-repo',
        full_name: 'user/test-repo',
        description: null,
        html_url: 'https://github.com/user/test-repo',
        clone_url: 'https://github.com/user/test-repo.git',
        language: null,
        private: true,
        default_branch: 'main',
        updated_at: '2024-01-01T00:00:00Z'
      };

      expect(repo.description).toBeNull();
      expect(repo.language).toBeNull();
      expect(repo.private).toBe(true);
    });
  });

  describe('GitStatus', () => {
    it('should have correct structure', () => {
      const status: GitStatus = {
        current: 'main',
        tracking: 'origin/main',
        ahead: 2,
        behind: 1,
        lastPullDate: '2024-01-01T00:00:00Z'
      };

      expect(status.current).toBe('main');
      expect(status.ahead).toBe(2);
      expect(status.behind).toBe(1);
    });

    it('should allow null values', () => {
      const status: GitStatus = {
        current: null,
        tracking: null,
        ahead: 0,
        behind: 0,
        lastPullDate: null
      };

      expect(status.current).toBeNull();
      expect(status.lastPullDate).toBeNull();
    });
  });

  describe('DockerInfo', () => {
    it('should detect docker files correctly', () => {
      const info: DockerInfo = {
        hasDockerfile: true,
        hasDockerCompose: false,
        isRunning: true
      };

      expect(info.hasDockerfile).toBe(true);
      expect(info.hasDockerCompose).toBe(false);
      expect(info.isRunning).toBe(true);
    });

    it('should allow containerName', () => {
      const info: DockerInfo = {
        hasDockerfile: false,
        hasDockerCompose: true,
        isRunning: false,
        containerName: 'my-project'
      };

      expect(info.containerName).toBe('my-project');
    });
  });

  describe('ProjectStatus', () => {
    it('should combine git and docker info', () => {
      const status: ProjectStatus = {
        path: '/path/to/project',
        git: {
          current: 'main',
          tracking: 'origin/main',
          ahead: 0,
          behind: 0,
          lastPullDate: '2024-01-01T00:00:00Z'
        },
        docker: {
          hasDockerfile: true,
          hasDockerCompose: true,
          isRunning: true
        }
      };

      expect(status.path).toBe('/path/to/project');
      expect(status.git.current).toBe('main');
      expect(status.docker.hasDockerfile).toBe(true);
    });
  });
});
