import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiGithub, FiSearch } from "react-icons/fi";
import PageHero from "../../components/common/PageHero/PageHero";
import ProjectLastPushed from "../../components/common/ProjectLastPushed";
import pagesData from "../../data/pagesData";
import useGitHubProjects from "../../hooks/useGitHubProjects";
import "./Projects.css";

const PROJECTS_PER_PAGE = 6;
const GITHUB_GROUP = "GitHub Repositories";
const page = pagesData.projects;

function getProjectGroup(project) {
  if (project.githubOnly) return GITHUB_GROUP;

  const category = project.category.toLowerCase();

  if (category.includes("learning") || category.includes("python application")) {
    return "Learning Projects";
  }
  if (category.includes("ui/ux") || category.includes("design")) {
    return "UI/UX & Design";
  }
  if (
    category.includes("utility") ||
    category.includes("game") ||
    category.includes("ui component")
  ) {
    return "Utilities & Games";
  }
  if (category.includes("website") || category.includes("portfolio")) {
    return "Websites & Portfolios";
  }
  return "Web Applications";
}

function Projects() {
  const { caseStudies, discoveredProjects } = useGitHubProjects();
  const [activeGroup, setActiveGroup] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [requestedPage, setCurrentPage] = useState(1);
  const scrollAfterPageChange = useRef(false);
  const groups = discoveredProjects.length || activeGroup === GITHUB_GROUP
    ? [...page.groups, GITHUB_GROUP]
    : page.groups;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...discoveredProjects, ...caseStudies].filter((project) => {
      const matchesGroup = activeGroup === "All" || getProjectGroup(project) === activeGroup;
      const searchable = [
        project.title,
        project.category,
        project.preview?.description,
        project.cardDescription,
        ...project.features,
        ...project.technologies
      ]
        .join(" ")
        .toLowerCase();

      return matchesGroup && (!query || searchable.includes(query));
    });
  }, [activeGroup, searchQuery, caseStudies, discoveredProjects]);

  const totalPages = Math.ceil(filteredProjects.length / PROJECTS_PER_PAGE);
  const currentPage = Math.min(requestedPage, Math.max(totalPages, 1));
  const startIndex = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = filteredProjects.slice(startIndex, startIndex + PROJECTS_PER_PAGE);

  const handleGroupChange = (group) => {
    setActiveGroup(group);
    setCurrentPage(1);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setCurrentPage(1);
  };

  // Pagination scrolls back to the start of the list; filtering does not.
  const goToPage = (target) => {
    scrollAfterPageChange.current = true;
    setCurrentPage(Math.min(Math.max(target, 1), totalPages));
  };

  useEffect(() => {
    if (!scrollAfterPageChange.current) return;
    scrollAfterPageChange.current = false;

    document
      .getElementById("projects-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [currentPage]);

  return (
    <div className="ui-page projects-page">
      <PageHero
        index={page.index}
        label={page.label}
        note={page.note}
        title={page.title}
        lead={page.lead}
        meta={[
          { label: "Total projects", value: String(caseStudies.length + discoveredProjects.length) },
          { label: "Showing", value: String(filteredProjects.length) }
        ]}
      />

      <section id="projects-section" className="projects-section">
        <div className="container">
          <div className="projects-toolbar">
            <div className="projects-filters" role="group" aria-label="Filter projects by type">
              {groups.map((group) => (
                <button
                  type="button"
                  key={group}
                  className="button button-secondary project-filter"
                  aria-pressed={activeGroup === group}
                  onClick={() => handleGroupChange(group)}
                >
                  {group}
                </button>
              ))}
            </div>

            <label className="field-control projects-search">
              <FiSearch aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder={page.searchPlaceholder}
                aria-label={page.searchPlaceholder}
              />
            </label>
          </div>

          {visibleProjects.length > 0 ? (
            <div className="projects-grid">
              {visibleProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  number={startIndex + index + 1}
                />
              ))}
            </div>
          ) : (
            <p className="projects-empty">{page.emptyText}</p>
          )}

          {totalPages > 1 && (
            <nav className="projects-pagination" aria-label="Project pages">
              <button
                type="button"
                className="button button-secondary pagination-arrow"
                disabled={currentPage === 1}
                onClick={() => goToPage(currentPage - 1)}
                aria-label="Previous page"
              >
                <FiChevronLeft />
              </button>

              <div className="pagination-pages">
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                  <button
                    type="button"
                    key={number}
                    className="button button-secondary pagination-page"
                    onClick={() => goToPage(number)}
                    aria-current={currentPage === number ? "page" : undefined}
                  >
                    {String(number).padStart(2, "0")}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="button button-secondary pagination-arrow"
                disabled={currentPage === totalPages}
                onClick={() => goToPage(currentPage + 1)}
                aria-label="Next page"
              >
                <FiChevronRight />
              </button>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, number }) {
  const [failedImage, setFailedImage] = useState(null);
  const destination = project.githubOnly ? project.links.github : `/projects/${project.id}`;
  const description = project.cardDescription ?? project.preview?.description;

  return (
    <article className="project-card ui-card">
      <Link to={destination} className="project-card-media" tabIndex={-1} aria-hidden="true">
        {project.image && project.image !== failedImage ? (
          <img
            key={project.image}
            src={project.image}
            alt=""
            loading="lazy"
            onError={() => setFailedImage(project.image)}
          />
        ) : (
          <span className="project-card-placeholder"><FiGithub /></span>
        )}
        <span className="project-card-number">{String(number).padStart(2, "0")}</span>
      </Link>

      <div className="project-card-body">
        <div className="project-card-meta ui-label">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <Link to={destination} className="project-card-title">
          <h2 className="ui-h3">{project.title}</h2>
          <FiArrowUpRight />
        </Link>

        {description && <p>{description}</p>}
        <ProjectLastPushed timestamp={project.lastPushed} />

        {project.technologies.length > 0 && (
          <ul className="ui-chips">
            {project.technologies.slice(0, 4).map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        )}

        {project.githubOnly && project.links.live && (
          <a href={project.links.live} className="ui-link" target="_blank" rel="noreferrer">
            Live demo
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default Projects;
