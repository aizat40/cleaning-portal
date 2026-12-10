import { BedDouble, Building2, GraduationCap, Landmark, MapPinHouse, Shield } from 'lucide-react';
import StaggerReveal from '../components/StaggerReveal';
import Page from '../components/Page';
import Photo from '../components/Photo';
import { sectors } from '../data/content';

const icons = {
  government: Landmark,
  education: GraduationCap,
  public: MapPinHouse,
  defence: Shield,
  office: Building2,
  residential: BedDouble,
};

export default function WhoWeServe() {
  return (
    <Page label="Sectors" title="Who We Serve" intro="The kinds of organisations AIMR DEVELOPMENT SDN BHD supports across its six service areas.">
      <StaggerReveal className="card-grid sector-grid">
        {sectors.map(({ title, description, icon, image }) => {
          const Icon = icons[icon];
          return (
            <article className="detail-card sector-card" key={title}>
              <Photo className="sector-image" src={image.src} alt={image.alt}
                width={image.width} height={image.height}
                style={{ '--sector-image-position': image.position }}
                fallback="Photo unavailable" />
              <div className="sector-card-copy">
                <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                <h2>{title}</h2>
                <p>{description}</p>
              </div>
            </article>
          );
        })}
      </StaggerReveal>
    </Page>
  );
}
