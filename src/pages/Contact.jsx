import Page from '../components/Page';
import { company } from '../data/content';
import { Mail, MapPin, Phone } from 'lucide-react';
export default function Contact() {
  return <Page label="Get in touch" title="Contact us" intro="Sample contact details only — not verified or active.">
    <div className="contact-grid">{[[Mail, 'Email', company.email], [Phone, 'Phone', company.phone], [MapPin, 'Address', company.address]].map(([Icon, title, value]) => <div className="contact-item" key={title}><Icon size={24} aria-hidden="true" /><h2>{title}</h2><p>{value}</p></div>)}</div>
    <div className="contact-form-wrap">
      <h2>Send an enquiry</h2>
      <p id="form-status">This form is not active and cannot accept enquiries. Please check back for verified contact details.</p>
      <form aria-describedby="form-status"><fieldset disabled>
        <label htmlFor="contact-name">Name</label><input id="contact-name" name="name" type="text" />
        <label htmlFor="contact-email">Email</label><input id="contact-email" name="email" type="email" />
        <label htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows="5" />
        <button className="button" type="submit">Send enquiry</button>
      </fieldset></form>
    </div>
  </Page>;
}
