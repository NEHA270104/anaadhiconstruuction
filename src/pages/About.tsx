import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBullseye, faEye, faUserTie, faLocationDot, faDraftingCompass, faFileContract, faHammer, faMagnifyingGlass, faHandshake } from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';

const workflowSteps = [
  { icon: faLocationDot, title: 'Site Visit', desc: 'Comprehensive site assessment and analysis.' },
  { icon: faDraftingCompass, title: 'Design & Planning', desc: 'Detailed architectural planning and blueprints.' },
  { icon: faFileContract, title: 'Agreement', desc: 'Transparent contracts with clear terms.' },
  { icon: faHammer, title: 'Construction', desc: 'Quality construction with skilled workforce.' },
  { icon: faMagnifyingGlass, title: 'Inspection', desc: 'Rigorous quality checks at every stage.' },
  { icon: faHandshake, title: 'Project Handover', desc: 'Seamless handover with complete documentation.' },
];

const About = () => {
  return (
    <main className="pt-20">
      {/* Hero Banner */}
      <section className="section-padding purple-gradient text-center">
        <SectionHeading title="About Us" subtitle="Building the future with integrity and innovation." light />
      </section>

      {/* Company Intro */}
      <section className="section-padding bg-background">
        <AnimatedSection className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground font-body text-lg leading-relaxed mb-6">
            ANAADHI CONSTRUUCTION stands as a premier construction company delivering unmatched quality across residential,
            commercial, industrial, and civil engineering projects. Our team of certified engineers and skilled professionals
            brings decades of combined experience to every project.
          </p>
          <p className="text-muted-foreground font-body leading-relaxed">
            From concept to completion, we ensure every structure we build meets the highest standards of quality, safety,
            and design excellence. Our commitment to transparent communication, timely delivery, and client satisfaction
            has made us a trusted name in the construction industry.
          </p>
        </AnimatedSection>
      </section>

      {/* Mission, Vision, Founder */}
      <section className="section-padding bg-muted/50">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: faBullseye,
              title: 'Our Mission',
              desc: 'Deliver high-quality construction services with professionalism and integrity. We aim to exceed client expectations while maintaining the highest standards of safety and sustainability.',
            },
            {
              icon: faEye,
              title: 'Our Vision',
              desc: 'Lead the construction industry with innovation and excellence. We envision building structures that stand the test of time while embracing modern technology and sustainable practices.',
            },
            {
              icon: faUserTie,
              title: 'Founder',
              desc: 'Er. Nikhil Nanabhau Tamhane — A certified civil engineer with extensive experience in residential, commercial, and industrial construction. His leadership drives ANAADHI\'s commitment to excellence.',
            },
          ].map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.15}>
              <div className="glass-card-solid p-8 text-center h-full hover-lift">
                <div className="w-16 h-16 rounded-full gold-gradient flex items-center justify-center mx-auto mb-5">
                  <FontAwesomeIcon icon={item.icon} className="text-primary-foreground text-xl" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-xl mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed">{item.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Workflow Section */}
      <section className="section-padding bg-foreground">
        <SectionHeading title="Our Workflow" subtitle="A streamlined process ensuring excellence at every step." light />
        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-primary/30 -translate-x-1/2" />
            <div className="space-y-8 md:space-y-12">
              {workflowSteps.map((s, i) => (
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
        </div>
      </section>
    </main>
  );
};

export default About;
