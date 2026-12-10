import { company } from '../data/content';
import { photoUrl } from '../utils/images';

const logo = 'images/logo.png';

export default function CompanyLogo({ decorative = false }) {
  return (
    <span className="company-logo">
      <img src={photoUrl(logo)} alt={decorative ? '' : company.name}
        width={1600} height={1131} decoding="async" />
    </span>
  );
}
