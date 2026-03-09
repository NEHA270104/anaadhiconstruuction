import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUserTie, faGem, faShieldHalved, faClock, faListCheck, faHelmetSafety,
} from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';

const features = [
  { icon: faUserTie, title: 'Expert & Certified Engineers', desc: 'Skilled professionals with years of industry experience.' },
  { icon: faGem, title: 'High Quality Materials', desc: 'Premium materials ensuring lasting structures.' },
  { icon: faShieldHalved, title: 'Safety & Compliance First', desc: 'Strict adherence to safety standards and regulations.' },
  { icon: faClock, title: 'On Time Project Delivery', desc: 'Meeting deadlines without compromising quality.' },
  { icon: faListCheck, title: 'End to End Handling', desc: 'Complete project management from start to finish.' },
  { icon: faHelmetSafety, title: 'All Types of Civil Work', desc: 'Comprehensive civil engineering solutions.' },
];

const WhyChooseUs = () => {
  return (
    <section className="section-padding bg-muted/50">
      <SectionHeading
        title="Why Choose Us"
        subtitle="What sets ANAADHI apart in the construction industry."
      />
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <AnimatedSection key={f.title} delay={i * 0.08}>
            <div className="glass-card-solid p-6 text-center hover-lift group">
              <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={f.icon} className="text-primary-foreground text-lg" />
              </div>
              <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground font-body">{f.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;
