import "server-only";
import { PROJECTS } from "@/data/projects";

export type GitHubUser = {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
};

export type GitHubRepo = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  fork: boolean;
  html_url: string;
  homepage: string | null;
};

export type GitHubData = {
  user: GitHubUser | null;
  repos: GitHubRepo[];
  ok: boolean;
  message?: string;
};

export type ProjectRepoStat = {
  stars: number | null;
  language: string | null;
  pushedAt: string | null;
};

export type ProjectRepoStats = Record<string, ProjectRepoStat>;

export type MergedPrCount = { ok: true; count: number } | { ok: false };

const USERNAME = "kartik00052";

async function ghFetch(path: string) {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = {
    "User-Agent": "kartik-portfolio",
    Accept: "application/vnd.github+json",
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`https://api.github.com${path}`, {
    headers,
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status}`);
  }
  return res.json();
}

export async function getGitHubData(): Promise<GitHubData> {
  try {
    const [user, repos] = await Promise.all([
      ghFetch(`/users/${USERNAME}`),
      ghFetch(`/users/${USERNAME}/repos?per_page=100&sort=updated`),
    ]);

    const cleanRepos = (repos as GitHubRepo[])
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 6);

    return {
      user: user as GitHubUser,
      repos: cleanRepos,
      ok: true,
    };
  } catch (err) {
    return {
      user: null,
      repos: [],
      ok: false,
      message: err instanceof Error ? err.message : "GitHub API unavailable",
    };
  }
}

export async function getMergedPrCount(): Promise<MergedPrCount> {
  if (!process.env.GITHUB_TOKEN) return { ok: false };
  try {
    const q = encodeURIComponent(
      "author:kartik00052 is:pr is:merged -user:kartik00052"
    );
    const data = (await ghFetch(`/search/issues?q=${q}`)) as {
      total_count?: number;
    };
    return {
      ok: true,
      count: typeof data.total_count === "number" ? data.total_count : 0,
    };
  } catch {
    return { ok: false };
  }
}

export async function getProjectRepoStats(): Promise<ProjectRepoStats> {
  const empty: ProjectRepoStat = {
    stars: null,
    language: null,
    pushedAt: null,
  };

  const entries = await Promise.all(
    PROJECTS.map(async (project) => {
      if (!process.env.GITHUB_TOKEN) return [project.slug, empty] as const;

      const match = project.github.match(
        /github\.com\/([^/]+)\/([^/]+)\/?$/i
      );
      if (!match) return [project.slug, empty] as const;

      try {
        const data = (await ghFetch(`/repos/${match[1]}/${match[2]}`)) as {
          stargazers_count?: number;
          language?: string | null;
          pushed_at?: string | null;
        };
        return [
          project.slug,
          {
            stars:
              typeof data.stargazers_count === "number"
                ? data.stargazers_count
                : null,
            language: typeof data.language === "string" ? data.language : null,
            pushedAt:
              typeof data.pushed_at === "string" ? data.pushed_at : null,
          },
        ] as const;
      } catch {
        return [project.slug, empty] as const;
      }
    })
  );

  return Object.fromEntries(entries);
}
