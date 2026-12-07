import Photo from '../components/Photo';
import Page from '../components/Page';
import { projects } from '../data/content';
export default function Projects() {
  return <Page label="Our work" title="Projects" intro="Project details and case studies will be added once confirmed.">
    <p>These cards are placeholders, not descriptions of actual projects. Illustrative photography does not depict actual work.</p><div className="card-grid project-grid">{projects.map((project) => <article className="detail-card project-card" key={project.title}><div className="project-image"><Photo src={project.image} alt={project.alt} /></div><div className="project-copy"><h2>{project.title}</h2><p>Sample category: {project.category}</p><p>{project.description}</p><p>{project.status}</p></div></article>)}</div>
  </Page>;
}
