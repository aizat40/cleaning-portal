import { Link } from 'react-router';
import { BriefcaseBusiness, ClipboardList, MessagesSquare } from 'lucide-react';
import Page from '../components/Page';
import { services } from '../data/content';
const icons = { briefcase: BriefcaseBusiness, clipboard: ClipboardList, messages: MessagesSquare };
export default function Services() {
  return <Page label="What we do" title="Our services" intro="Sample services for illustration only; actual offerings are to be confirmed.">
    <div className="card-grid">{services.map(({ icon, title, description }) => { const Icon = icons[icon]; return <article className="detail-card" key={title}>{Icon && <Icon aria-hidden="true" size={28}/>}<h2>{title}</h2><p>{description}</p></article>; })}</div>
    <p>Looking for more information? Visit our contact page for the latest details.</p><Link className="text-link" to="/contact">Contact us</Link>
  </Page>;
}
