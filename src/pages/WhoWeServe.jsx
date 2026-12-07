import Page from '../components/Page';
import { sectors } from '../data/content';

export default function WhoWeServe() {
  return <Page label="Spaces and their needs" title="Who We Serve" intro="Different spaces call for different approaches to cleaning.">
    <p>These sectors illustrate the kinds of spaces where cleaning matters; they do not represent claimed customer relationships.</p>
    <div className="card-grid sector-grid">{sectors.map(sector => <article className="detail-card" key={sector.title}><h2>{sector.title}</h2><p>{sector.description}</p></article>)}</div>
  </Page>;
}
