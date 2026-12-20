import projectsData from "./projectsData.js";

const GITHUB_OWNER = "abdurrah0006";
const REFRESH_AFTER = 60_000;
const REPOSITORIES_URL = `https://api.github.com/users/${GITHUB_OWNER}/repos`;

function repositoryKey(url) {
  return url?.match(/^https:\/\/github\.com\/([^/]+\/[^/?#]+)\/?$/i)?.[1].toLowerCase();
}

function screenshotUrl(repo) {
  if (!repo.default_branch) return undefined;

  const name = encodeURIComponent(repo.name);
  const branch = encodeURIComponent(repo.default_branch);
  const revision = encodeURIComponent(repo.pushed_at ?? "");
  return `https://raw.githubusercontent.com/${GITHUB_OWNER}/${name}/refs/heads/${branch}/.github/portfolio.jpg?v=${revision}`;
}

function websiteUrl(value) {
  if (typeof value !== "string") return undefined;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    return undefined;
  }
}

export function mergeGitHubProjects(repositories) {
  const publicRepos = repositories.filter(
    (repo) => !repo.private && !repo.archived && repo.full_name && repo.name !== "CivilCard_Deployed"
  );
  const reposByName = new Map(publicRepos.map((repo) => [repo.full_name.toLowerCase(), repo]));
  const existingNames = new Set(projectsData.map((project) => repositoryKey(project.links.github)));

  const caseStudies = projectsData.map((project) => {
    const repo = reposByName.get(repositoryKey(project.links.github));
    if (!repo || project.portfolioOnly) return project;

    return {
      ...project,
      cardDescription: repo.description?.trim() || project.preview.description,
      lastPushed: repo.pushed_at,
      links: {
        ...project.links,
        live: websiteUrl(repo.homepage) ?? project.links.live,
      },
    };
  });

  const discoveredProjects = publicRepos
    .filter((repo) => repo.topics?.includes("portfolio") && !existingNames.has(repo.full_name.toLowerCase()))
    .map((repo) => ({
      id: `github-${repo.id}`,
      githubOnly: true,
      title: repo.name.replace(/[_-]+/g, " ").trim() || repo.name,
      category: "GitHub Repository",
      year: repo.created_at?.slice(0, 4),
      image: screenshotUrl(repo),
      cardDescription: repo.description?.trim(),
      lastPushed: repo.pushed_at,
      features: [],
      technologies: repo.language ? [repo.language] : [],
      links: {
        github: `https://github.com/${GITHUB_OWNER}/${encodeURIComponent(repo.name)}`,
        live: websiteUrl(repo.homepage),
      },
    }));

  return { caseStudies, discoveredProjects };
}

let cachedProjects = { caseStudies: projectsData, discoveredProjects: [] };
let refreshAfter = 0;
let pendingRequest;

export function getCachedGitHubProjects() {
  return cachedProjects;
}

async function fetchRepositories() {
  const repositories = [];

  for (let page = 1; ; page += 1) {
    const response = await fetch(`${REPOSITORIES_URL}?type=owner&sort=pushed&per_page=100&page=${page}`, {
      cache: "no-cache",
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);

    repositories.push(...await response.json());
    if (!response.headers.get("link")?.includes('rel="next"')) return repositories;
  }
}

export async function refreshGitHubProjects() {
  if (pendingRequest) return pendingRequest;
  if (Date.now() < refreshAfter) return cachedProjects;

  pendingRequest = fetchRepositories()
    .then((repositories) => {
      cachedProjects = mergeGitHubProjects(repositories);
      return cachedProjects;
    })
    .catch(() => cachedProjects)
    .finally(() => {
      refreshAfter = Date.now() + REFRESH_AFTER;
      pendingRequest = undefined;
    });

  return pendingRequest;
}
