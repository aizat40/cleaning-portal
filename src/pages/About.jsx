import Page from '../components/Page';
import { company } from '../data/content';
export default function About() {
  return <Page label="Our company" title="About us" intro="A considered approach to caring for everyday spaces.">
    <div className="content-grid"><div><h2>Our approach</h2><p>{company.overview}</p></div><div className="info-panel"><h2>Our mission</h2><p>{company.mission}</p><h2 className="panel-heading">Our vision</h2><p>{company.vision}</p><h2 className="panel-heading">Our values</h2><p>{company.values}</p><h2 className="panel-heading">Why choose us</h2><p>{company.whyChooseUs}</p></div></div>
  </Page>;
}