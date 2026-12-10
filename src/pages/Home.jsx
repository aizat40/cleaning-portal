import TypewriterText from '../components/TypewriterText';
import StaggerReveal from '../components/StaggerReveal';
import HeroSlideshow from '../components/HeroSlideshow';
import ProjectTimeline from '../components/ProjectTimeline';
import { Link } from 'react-router';
import { ArrowUpRight, Building2, Sparkles, Monitor, Recycle, Trees, Utensils } from 'lucide-react';
import { company, services } from '../data/content';

const icons = { building: Building2, sparkles: Sparkles, monitor: Monitor, recycle: Recycle, trees: Trees, utensils: Utensils };

export default function Home() {
  return <>
    <HeroSlideshow />

    <section className="section shell home-split">
      <div><p className="eyebrow">About the company</p><TypewriterText>One partner across six services.</TypewriterText></div>
      <div><StaggerReveal as="p" fade>{company.overview}</StaggerReveal><Link className="text-link" to="/about">More about us <ArrowUpRight size={17}/></Link></div>
    </section>

    <section className="section shell">
      <div className="section-head">
        <div><p className="eyebrow">What we do</p><TypewriterText>Six service areas.</TypewriterText></div>
        <Link className="text-link" to="/services">All services <ArrowUpRight size={17}/></Link>
      </div>
      <StaggerReveal className="card-grid">
        {services.map(service => {
          const Icon = icons[service.icon] ?? Building2;
          return <article className="detail-card service-card" key={service.title}>
            <Icon aria-hidden="true" size={26} />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>;
        })}
      </StaggerReveal>
    </section>

    <section className="why-band">
      <div className="section shell home-split">
        <div><p className="eyebrow">Why choose us</p><TypewriterText>Coordinated delivery.</TypewriterText></div>
        <div><StaggerReveal as="p" fade>{company.whyChooseUs}</StaggerReveal><Link className="text-link" to="/who-we-serve">Who we serve <ArrowUpRight size={17}/></Link></div>
      </div>
    </section>

    <ProjectTimeline />
  </>;
}
