import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouseChimney, faDraftingCompass, faHandshake, faIndustry,
  faHammer, faKey, faBriefcase, faClipboardList, faWarehouse,
} from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';

const services = [
  { icon: faHouseChimney, title: 'Residential & Commercial', desc: 'Complete building solutions from foundation to finish.' },
  { icon: faDraftingCompass, title: 'Architecture & Interior', desc: 'Modern designs blending aesthetics with functionality.' },
  { icon: faHandshake, title: 'Real Estate Consultant', desc: 'Expert guidance for property investment and development.' },
  { icon: faIndustry, title: 'Industrial Maintenance', desc: 'Comprehensive maintenance for industrial facilities.' },
  { icon: faHammer, title: 'Renovation & Remodeling', desc: 'Transform spaces with expert renovation services.' },
  { icon: faKey, title: 'Lock & Key Projects', desc: 'End-to-end turnkey project solutions.' },
  { icon: faBriefcase, title: 'Commercial Spaces', desc: 'Modern office and commercial space construction.' },
  { icon: faClipboardList, title: 'Project Management', desc: 'Professional oversight ensuring timely delivery.' },
  { icon: faWarehouse, title: 'Industrial PEB', desc: 'Pre-engineered building construction and industrial sheds.' },
];

const ServicesSummary = () => {
  return (
    <section className="section-padding bg-muted/50">
      <SectionHeading
        title="Our Services"
        subtitle="Comprehensive construction solutions tailored to your vision."
      />
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <AnimatedSection key={s.title} delay={i * 0.05}>
            <div className="glass-card-solid p-6 h-full hover-lift group cursor-pointer">
              <div className="w-12 h-12 rounded-lg gold-gradient flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={s.icon} className="text-primary-foreground text-lg" />
              </div>
              <h3 className="font-heading font-semibold text-foreground text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground font-body leading-relaxed">{s.desc}</p>
            </div>
          </AnimatedSection>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          to="/services"
          className="inline-block px-8 py-3 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide"
        >
          View All Services
        </Link>
      </div>
    </section>
  );
};

export default ServicesSummary;
