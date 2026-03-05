export interface Repository {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  clone_url: string;
  language: string | null;
  private: boolean;
  default_branch: string;
  updated_at: string | null;
}

export interface GitStatus {
  current: string | null;
  tracking: string | null;
  ahead: number;
  behind: number;
  lastPullDate: string | null;
}

export interface DockerInfo {
  hasDockerfile: boolean;
  hasDockerCompose: boolean;
  containerName?: string;
  isRunning: boolean;
}

export interface ProjectStatus {
  path: string;
  git: GitStatus;
  docker: DockerInfo;
}
