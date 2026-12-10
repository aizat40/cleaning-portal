import { useState } from 'react';
import StaggerReveal from '../components/StaggerReveal';
import Page from '../components/Page';
import Photo from '../components/Photo';
import ClientLogoMarquee from '../components/ClientLogoMarquee';
import { projects, projectCategories, clientLogoFor } from '../data/content';

const dayMonthYear = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const asDate = value => new Date(`${value}T00:00:00`);
const formatDate = value => dayMonthYear.format(asDate(value));

// Inclusive duration in whole months, derived from the supplied dates only.
function durationInMonths(start, end) {
  const a = asDate(start);
  const b = asDate(end);
  return (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth()) + 1;
}

function ClientMark({ agency }) {
  const logo = clientLogoFor(agency);
  return (
    <div className="client-mark">
      {logo
        ? <Photo className="client-logo" src={logo.src} alt={logo.alt} width={96} height={56}
            fallback={agency.slice(0, 2).toUpperCase()} />
        : <span className="client-logo-fallback" aria-hidden="true">{agency.slice(0, 2).toUpperCase()}</span>}
      <span className="client-name">{agency}</span>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return <>
    <Page label="Our work" title="Projects" intro="All 13 contract records with agency and contract period exactly as supplied.">
      <p className="section-note">
        Contract periods are taken from the supplied documents. Duration is calculated from those
        dates and does not imply verified completion or performance.
      </p>

      <div className="filter-row" role="group" aria-label="Filter projects by service category">
        {projectCategories.map(category => <button
          key={category}
          type="button"
          className={filter === category ? 'filter-chip is-active' : 'filter-chip'}
          aria-pressed={filter === category}
          onClick={() => setFilter(category)}
        >{category}</button>)}
      </div>

      <p className="filter-count" aria-live="polite">
        Showing {shown.length} of {projects.length} projects.
      </p>

      <StaggerReveal className="project-grid">
        {shown.map(project => <article className="project-card" key={project.no}>
          <div className="record-head">
            <ClientMark agency={project.agency} />
            <span className="record-category">{project.category}</span>
          </div>

          <h2 className="record-title">{project.title}</h2>

          <dl className="record-meta">
            <div>
              <dt>Start</dt>
              <dd>{formatDate(project.start)}</dd>
            </div>
            <div>
              <dt>End</dt>
              <dd>{formatDate(project.end)}</dd>
            </div>
            <div>
              <dt>Duration</dt>
              <dd>{durationInMonths(project.start, project.end)} months</dd>
            </div>
          </dl>
        </article>)}
      </StaggerReveal>
    </Page>

    <ClientLogoMarquee />
  </>;
}
