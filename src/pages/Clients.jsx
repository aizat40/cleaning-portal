import Page from '../components/Page';
import { clients } from '../data/content';
export default function Clients() {
  return <Page label="Working together" title="Clients" intro="Client information will be added once confirmed and approved for publication.">
    <h2>Client logos</h2><p>These sample names and logos are placeholders, not representations of actual clients.</p><div className="logo-grid" aria-label="Client logo placeholders">{clients.map(client => <div className="logo-placeholder" key={client.name}><div>{client.logo}<br />{client.name}</div></div>)}</div>
  </Page>;
}
