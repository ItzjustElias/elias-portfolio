export type YearCount = { year: number; count: number };
export type GitHubStats = {
  years: YearCount[];
  repositories: number;
  stars: number;
  forks: number;
};

/**
 * Public repository stats and non-fork repositories created per year. Runs at build time.
 * Returns null on any failure so the section is left out instead of showing made-up numbers.
 */
export async function repoStats(): Promise<GitHubStats | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    const headers = {
      Accept: "application/vnd.github+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };
    const res = await fetch(
      "https://api.github.com/users/ItzjustElias/repos?per_page=100&type=owner",
      { headers },
    );
    if (!res.ok) return null;
    const repos = (await res.json()) as {
      created_at: string;
      fork: boolean;
      stargazers_count: number;
      forks_count: number;
      language: string | null;
    }[];
    const originals = repos.filter((r) => !r.fork);
    const years = originals
      .map((r) => new Date(r.created_at).getUTCFullYear());
    if (years.length === 0) return null;
    const first = Math.min(...years);
    const last = new Date().getUTCFullYear();
    return {
      years: Array.from({ length: last - first + 1 }, (_, i) => ({
        year: first + i,
        count: years.filter((y) => y === first + i).length,
      })),
      repositories: originals.length,
      stars: originals.reduce((total, repo) => total + repo.stargazers_count, 0),
      forks: originals.reduce((total, repo) => total + repo.forks_count, 0),
    };
  } catch {
    return null;
  }
}
