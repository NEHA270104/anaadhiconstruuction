import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBuilding, faHardHat, faIndustry, faRoad } from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';

const AboutSummary = () => {
  const features = [
    { icon: faBuilding, label: 'Residential Construction' },
    { icon: faHardHat, label: 'Commercial Construction' },
    { icon: faIndustry, label: 'Industrial Construction' },
    { icon: faRoad, label: 'Civil Engineering Work' },
  ];

  return (
    <section className="section-padding bg-background">
      <SectionHeading
        title="About Us"
        subtitle="Building excellence with integrity, innovation, and commitment to quality craftsmanship."
      />
      <AnimatedSection className="max-w-4xl mx-auto text-center">
        <p className="text-muted-foreground font-body leading-relaxed mb-10 text-base md:text-lg">
          ANAADHI CONSTRUUCTION is a trusted name in the construction industry, delivering top-quality residential,
          commercial, industrial, and civil engineering projects. Led by experienced engineers, we bring precision,
          professionalism, and passion to every project we undertake.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {features.map((f, i) => (
            <AnimatedSection key={f.label} delay={i * 0.1} className="glass-card-solid p-6 hover-lift">
              <FontAwesomeIcon icon={f.icon} className="text-2xl text-primary mb-3" />
              <p className="text-sm font-body font-medium text-foreground">{f.label}</p>
            </AnimatedSection>
          ))}
        </div>
        <Link
          to="/about"
          className="inline-block px-8 py-3 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide"
        >
          Learn More
        </Link>
      </AnimatedSection>
    </section>
  );
};

export default AboutSummary;
