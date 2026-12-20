import { useEffect, useState } from "react";
import { getCachedGitHubProjects, refreshGitHubProjects } from "../data/githubProjects";

const POLL_INTERVAL = 5 * 60_000;

export default function useGitHubProjects() {
  const [projects, setProjects] = useState(getCachedGitHubProjects);

  useEffect(() => {
    let mounted = true;

    async function refresh() {
      if (document.hidden) return;
      const latest = await refreshGitHubProjects();
      if (mounted) setProjects(latest);
    }

    refresh();
    document.addEventListener("visibilitychange", refresh);
    const timer = window.setInterval(refresh, POLL_INTERVAL);

    return () => {
      mounted = false;
      document.removeEventListener("visibilitychange", refresh);
      window.clearInterval(timer);
    };
  }, []);

  return projects;
}
