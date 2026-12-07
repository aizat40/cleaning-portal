import { Link } from 'react-router';
import { BriefcaseBusiness, ClipboardList, MessagesSquare } from 'lucide-react';
import Page from '../components/Page';
import { services } from '../data/content';
const icons = { briefcase: BriefcaseBusiness, clipboard: ClipboardList, messages: MessagesSquare };
export default function Services() {
  return <Page label="What we do" title="Our services" intro="Cleaning approaches for interiors, floors and outdoor surfaces.">
    <div className="card-grid">{services.map(({ icon, title, description }) => { const Icon = icons[icon]; return <article className="detail-card" key={title}>{Icon && <Icon aria-hidden="true" size={28}/>}<h2>{title}</h2><p>{description}</p></article>; })}</div>
    <Link className="text-link" to="/who-we-serve">Explore the spaces we consider</Link>
  </Page>;
}
