import Photo from '../components/Photo';
import Page from '../components/Page';
import { projects } from '../data/content';
export default function Projects() {
  return <Page label="Our work" title="Projects" intro="A closer look at different cleaning settings.">
    <p>These are illustrative concepts, not descriptions of actual projects. Illustrative photography does not depict verified company work.</p><div className="card-grid project-grid">{projects.map((project) => <article className="detail-card project-card" key={project.title}><div className="project-image"><Photo src={project.image} alt={project.alt} /></div><div className="project-copy"><h2>{project.title}</h2><p>{project.category}</p><p>{project.description}</p></div></article>)}</div>
  </Page>;
}
