import TypewriterText from './TypewriterText';
import StaggerReveal from './StaggerReveal';

const HERO_IMAGE = 'cleaning1.jpg';

export default function Page({ label, title, intro, bg = HERO_IMAGE, children }) {
  const bgStyle = bg ? { '--hero-bg': `url(${import.meta.env.BASE_URL}images/${bg})` } : undefined;
  return (
    <>
      <section className={bg ? 'page-hero has-hero-bg' : 'page-hero'} style={bgStyle}>
        {bg && <div className="page-hero-bg" aria-hidden="true" />}
        <div className="shell">
          <p className="eyebrow">{label}</p>
          <TypewriterText as="h1">{title}</TypewriterText>
          <StaggerReveal as="p" className="lead" fade>{intro}</StaggerReveal>
        </div>
      </section>
      <section className="section shell">{children}</section>
    </>
  );
}
