import TypewriterText from '../components/TypewriterText';
import StaggerReveal from '../components/StaggerReveal';
import Page from '../components/Page';
import AboutOrbitalSection from '../components/AboutOrbitalSection';
import { company } from '../data/content';

export default function About() {
  return <Page label="Our company" title="About us" intro="AIMR DEVELOPMENT SDN BHD was established on 30 January 2019.">
    <StaggerReveal className="content-grid">
      <div>
        <TypewriterText>Company overview</TypewriterText>
        <p>{company.overview}</p>
      </div>
      <div className="info-panel">
        <h2>Established</h2>
        <p>{company.established}</p>
        <h2 className="panel-heading">Registered address</h2>
        <p>{company.address}</p>
      </div>
    </StaggerReveal>
    <AboutOrbitalSection />
  </Page>;
}
