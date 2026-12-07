import { Link } from 'react-router';
import Page from '../components/Page';
export default function NotFound(){return <Page label="404" title="Page not found" intro="The page you are looking for does not exist or may have moved."><Link className="button" to="/">Return to home</Link></Page>}
