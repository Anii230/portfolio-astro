import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, RotateCcw, Search } from 'lucide-react';
import type { ProjectLinkEntry } from '../data/site';

interface ProjectFilterProps {
  projects: ProjectLinkEntry[];
}

export default function ProjectFilter({ projects }: ProjectFilterProps) {
  const [selectedDomain, setSelectedDomain] = useState<string>('All');
  const [featuredOnly, setFeaturedOnly] = useState<boolean>(false);
  const [query, setQuery] = useState<string>('');

  const domains = useMemo(() => {
    const unique = new Set<string>();
    projects.forEach((p) => p.domainTags.forEach((tag) => unique.add(tag)));
    return ['All', ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...projects]
      .sort((a, b) => a.priority - b.priority)
      .filter((project) => {
        if (featuredOnly && !project.featured) return false;
        if (selectedDomain !== 'All' && !project.domainTags.includes(selectedDomain)) {
          return false;
        }
        if (q) {
          const haystack = [
            project.name,
            project.category,
            project.summary,
            ...project.domainTags,
            project.code,
          ]
            .join(' ')
            .toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      });
  }, [projects, selectedDomain, featuredOnly, query]);

  const resetFilters = () => {
    setSelectedDomain('All');
    setFeaturedOnly(false);
    setQuery('');
  };

  const hasActiveFilter = selectedDomain !== 'All' || featuredOnly || query.trim().length > 0;

  return (
    <div className="space-y-8">
      {/* Filter Toolbar */}
      <div
        className="border border-[var(--border)] bg-[var(--bg-elevated)]/65 p-4 sm:p-5 space-y-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Domain Tabs */}
          <div role="group" aria-label="Filter projects by domain" className="flex flex-wrap gap-1.5">
            {domains.map((domain) => {
              const active = selectedDomain === domain;
              return (
                <button
                  key={domain}
                  type="button"
                  onClick={() => setSelectedDomain(domain)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 font-mono text-xs transition-colors border cursor-pointer ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-text)] font-medium'
                      : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  {domain}
                </button>
              );
            })}
          </div>

          {/* Search & Featured Toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <label className="relative flex items-center">
              <span className="sr-only">Search projects</span>
              <Search
                size={14}
                aria-hidden="true"
                className="pointer-events-none absolute left-3 text-[var(--text-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by keyword..."
                className="w-full sm:w-56 border border-[var(--border)] bg-[var(--bg)] py-1.5 pl-8 pr-3 font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={() => setFeaturedOnly((prev) => !prev)}
              aria-pressed={featuredOnly}
              className={`inline-flex items-center justify-center gap-2 border px-3 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                featuredOnly
                  ? 'border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text)] font-medium'
                  : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 border ${
                  featuredOnly
                    ? 'border-[var(--accent)] bg-[var(--accent)]'
                    : 'border-[var(--border-strong)] bg-transparent'
                }`}
              />
              Featured Only
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border)] font-mono text-[11px] text-[var(--text-muted)]">
          <span>
            Showing <strong className="text-[var(--text)] tabular-nums">{filtered.length}</strong> of{' '}
            <span className="tabular-nums">{projects.length}</span> projects (ordered by priority)
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline cursor-pointer"
            >
              <RotateCcw size={12} aria-hidden="true" />
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* Results or Empty State */}
      {filtered.length === 0 ? (
        <div className="border border-[var(--border)] bg-[var(--bg-elevated)]/40 p-10 text-center space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
            No Matching Projects
          </p>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            No projects matched the current domain filter and keyword query. Clear the active
            filters to view all {projects.length} prioritized systems.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg)] px-4 py-2 font-mono text-xs text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
          >
            <RotateCcw size={13} aria-hidden="true" />
            Show all projects
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="project-row py-7 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              {/* Left Metadata Column */}
              <div className="lg:col-span-3 space-y-2">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                    {project.code}
                  </span>
                  {project.featured && (
                    <span className="border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[var(--text)]">
                      Featured
                    </span>
                  )}
                  <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                    {project.year}
                  </span>
                </div>
                <p className="font-mono text-xs text-[var(--text-secondary)]">{project.category}</p>
                <p
                  className={`inline-block font-mono text-[11px] px-2 py-0.5 border ${
                    project.status === 'In Progress'
                      ? 'border-[var(--status-progress)]/40 bg-[var(--status-progress-bg)] text-[var(--status-progress)]'
                      : 'border-[var(--status-verified)]/35 bg-[var(--status-verified-bg)] text-[var(--status-verified)]'
                  }`}
                >
                  {project.status}
                </p>
              </div>

              {/* Main Content Column */}
              <div className="lg:col-span-6 space-y-4">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[var(--text)]">
                  <a
                    href={`/projects/${project.slug}`}
                    className="link-underline text-[var(--text)] hover:text-[var(--accent)] transition-colors no-underline"
                  >
                    {project.name}
                  </a>
                </h2>

                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-3xl">
                  {project.summary}
                </p>

                {/* Verified Links */}
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`/projects/${project.slug}`}
                    className="arrow-link inline-flex items-center gap-1.5 border border-[var(--accent)] bg-[var(--accent)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--accent-text)] no-underline transition-colors hover:bg-[var(--accent-hover)]"
                  >
                    <span>Case Study</span>
                    <ArrowRight size={13} aria-hidden="true" data-arrow />
                  </a>

                  {project.publication && (
                    <a
                      href={project.publication}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>Read Research Paper</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2 font-mono text-xs font-medium text-[var(--text)] no-underline transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                    >
                      <span>View Source</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Supporting Visual / Technical Metadata */}
              <div className="lg:col-span-3">
                {project.image ? (
                  <figure className="border border-[var(--border)] bg-[var(--bg-elevated)]/65 p-2.5">
                    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden border border-[var(--border)] bg-[var(--bg)] p-2">
                      <img
                        src={project.image.src}
                        alt={project.image.alt}
                        width={project.image.width}
                        height={project.image.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <figcaption className="mt-2 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      <span>{project.image.label}</span>
                      <span className="text-[var(--status-verified)]">Verified</span>
                    </figcaption>
                  </figure>
                ) : (
                  <div className="h-full border border-[var(--border)] bg-[var(--bg-elevated)]/55 p-4 space-y-3">
                    <p className="eyebrow">Technical focus</p>
                    <ul className="flex flex-wrap gap-1.5">
                      {project.domainTags.map((tag) => (
                        <li
                          key={tag}
                          className="border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    <p className="border-t border-[var(--border)] pt-3 font-mono text-[10px] leading-relaxed text-[var(--text-muted)]">
                      Verified scope · {project.category}
                    </p>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
