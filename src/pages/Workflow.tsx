import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faLocationDot, faDraftingCompass, faFileContract,
  faHammer, faMagnifyingGlass, faHandshake,
} from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';

const steps = [
  {
    icon: faLocationDot,
    title: 'Site Visit',
    desc: 'Our team conducts a thorough site assessment, analyzing soil conditions, topography, accessibility, and surrounding infrastructure to ensure the best approach for your project.',
  },
  {
    icon: faDraftingCompass,
    title: 'Design & Planning',
    desc: 'Expert architects create detailed blueprints and 3D visualizations. We plan every aspect — structural integrity, aesthetics, utilities, and compliance with building codes.',
  },
  {
    icon: faFileContract,
    title: 'Agreement',
    desc: 'We establish transparent contracts with clear timelines, cost breakdowns, and milestones. No hidden charges — complete transparency from day one.',
  },
  {
    icon: faHammer,
    title: 'Construction',
    desc: 'Our skilled workforce brings the design to life using premium materials and modern construction techniques. Regular progress updates keep you informed at every stage.',
  },
  {
    icon: faMagnifyingGlass,
    title: 'Inspection',
    desc: 'Rigorous quality checks at every phase ensure structural integrity and finish quality. We never compromise on standards — every detail matters.',
  },
  {
    icon: faHandshake,
    title: 'Project Handover',
    desc: 'A seamless handover with complete documentation, warranty details, and after-service support. Your satisfaction is our ultimate measure of success.',
  },
];

const Workflow = () => {
  return (
    <main className="pt-20">
      <section className="section-padding purple-gradient text-center">
        <SectionHeading title="Our Workflow" subtitle="A proven process delivering excellence at every step." light />
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-3xl mx-auto">
          {steps.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.1}>
              <div className="flex gap-6 mb-12 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full gold-gradient flex items-center justify-center shrink-0 shadow-lg">
                    <FontAwesomeIcon icon={s.icon} className="text-primary-foreground text-lg" />
                  </div>
                  {i < steps.length - 1 && <div className="w-px flex-1 bg-primary/20 mt-3" />}
                </div>
                <div className="pb-8">
                  <span className="text-xs font-body text-primary font-semibold tracking-wider uppercase">Step {i + 1}</span>
                  <h3 className="font-heading font-bold text-foreground text-xl mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground font-body leading-relaxed">{s.desc}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Workflow;
