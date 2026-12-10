import { Link } from 'react-router';
import { Building2, Sparkles, Monitor, Recycle, Trees, Utensils } from 'lucide-react';
import StaggerReveal from '../components/StaggerReveal';
import Page from '../components/Page';
import { services } from '../data/content';

const icons = { building: Building2, sparkles: Sparkles, monitor: Monitor, recycle: Recycle, trees: Trees, utensils: Utensils };

export default function Services() {
  return <Page label="What we do" title="Our services" intro="Six connected service areas delivered for government agencies and institutional clients.">
    <StaggerReveal className="card-grid">
      {services.map(({ icon, title, description }) => {
        const Icon = icons[icon] ?? Building2;
        return <article className="detail-card service-card" key={title}
          id={icon === 'monitor' ? 'ict-services' : undefined}
          tabIndex={icon === 'monitor' ? -1 : undefined}>
          <Icon aria-hidden="true" size={28} />
          <h2>{title}</h2>
          <p>{description}</p>
        </article>;
      })}
    </StaggerReveal>
    <p className="section-note">Service scope is agreed per engagement. Specific capabilities, certifications and technical specifications are not listed here.</p>
    <Link className="text-link" to="/projects">See related project records</Link>
  </Page>;
}
