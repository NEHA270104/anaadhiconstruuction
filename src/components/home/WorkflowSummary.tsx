import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot, faDraftingCompass, faFileContract,
  faHammer, faMagnifyingGlass, faHandshake,
} from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';

const steps = [
  { icon: faLocationDot, title: 'Site Visit', desc: 'Comprehensive site assessment and analysis.' },
  { icon: faDraftingCompass, title: 'Design & Planning', desc: 'Detailed architectural planning and blueprints.' },
  { icon: faFileContract, title: 'Agreement', desc: 'Transparent contracts with clear terms.' },
  { icon: faHammer, title: 'Construction', desc: 'Quality construction with skilled workforce.' },
  { icon: faMagnifyingGlass, title: 'Inspection', desc: 'Rigorous quality checks at every stage.' },
  { icon: faHandshake, title: 'Project Handover', desc: 'Seamless handover with complete documentation.' },
];

const WorkflowSummary = () => {
  return (
    <section className="section-padding bg-foreground">
      <SectionHeading title="Our Workflow" subtitle="A streamlined process ensuring excellence at every step." light />
      <div className="max-w-5xl mx-auto">
        <div className="relative">
          {/* Timeline line */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/30 -translate-x-1/2" />
          <div className="space-y-8 md:space-y-12">
            {steps.map((s, i) => (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <div className={`flex items-center gap-6 md:gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <h3 className="font-heading font-semibold text-primary-foreground text-lg mb-1">{s.title}</h3>
                    <p className="text-sm text-primary-foreground/60 font-body">{s.desc}</p>
                  </div>
                  <div className="relative z-10 w-14 h-14 rounded-full gold-gradient flex items-center justify-center shrink-0 shadow-lg">
                    <FontAwesomeIcon icon={s.icon} className="text-primary-foreground" />
                  </div>
                  <div className="flex-1 hidden md:block" />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
        <div className="text-center mt-12">
          <Link
            to="/workflow"
            className="inline-block px-8 py-3 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide"
          >
            View Full Process
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSummary;
