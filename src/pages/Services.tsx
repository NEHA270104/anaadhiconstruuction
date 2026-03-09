import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faHouseChimney, faDraftingCompass, faHandshake, faIndustry,
  faHammer, faKey, faBriefcase, faClipboardList, faWarehouse,
} from '@fortawesome/free-solid-svg-icons';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';

const services = [
  {
    icon: faHouseChimney,
    title: 'Residential & Commercial Construction',
    desc: 'From modern homes to commercial complexes, we deliver comprehensive building solutions with premium quality materials and expert craftsmanship.',
    features: ['Custom home building', 'Apartment complexes', 'Commercial buildings', 'Foundation to finish'],
  },
  {
    icon: faDraftingCompass,
    title: 'Architecture & Interior Design',
    desc: 'Our architects create stunning designs that blend aesthetics with functionality, ensuring every space tells a story.',
    features: ['3D visualization', 'Interior planning', 'Landscape design', 'Structural engineering'],
  },
  {
    icon: faHandshake,
    title: 'Real Estate Consultant',
    desc: 'Expert guidance for property investment, land acquisition, and real estate development opportunities.',
    features: ['Market analysis', 'Investment advisory', 'Land acquisition', 'Project feasibility'],
  },
  {
    icon: faIndustry,
    title: 'Industrial Maintenance Work',
    desc: 'Comprehensive maintenance services for industrial facilities ensuring optimal operational efficiency.',
    features: ['Preventive maintenance', 'Structural repairs', 'Equipment installation', 'Safety upgrades'],
  },
  {
    icon: faHammer,
    title: 'Renovation & Remodeling',
    desc: 'Transform existing spaces with modern renovation and remodeling services that breathe new life into structures.',
    features: ['Home renovation', 'Office remodeling', 'Structural upgrades', 'Modern finishes'],
  },
  {
    icon: faKey,
    title: 'Lock & Key Projects',
    desc: 'End-to-end turnkey project solutions where we handle everything from design to final handover.',
    features: ['Complete project delivery', 'Single point contact', 'Quality assurance', 'Timely completion'],
  },
  {
    icon: faBriefcase,
    title: 'Commercial and Office Spaces',
    desc: 'Modern office and commercial space construction designed for productivity and professional appeal.',
    features: ['Office fit-outs', 'Retail spaces', 'Showrooms', 'Co-working spaces'],
  },
  {
    icon: faClipboardList,
    title: 'Project Management',
    desc: 'Professional project management ensuring on-time, on-budget delivery with transparent communication.',
    features: ['Timeline management', 'Budget control', 'Quality oversight', 'Progress reporting'],
  },
  {
    icon: faWarehouse,
    title: 'Industrial PEB Construction',
    desc: 'Pre-Engineered Building construction for industrial warehouses, factories, and storage facilities.',
    features: ['PEB structures', 'Warehouse construction', 'Factory buildings', 'Steel structures'],
  },
];

const Services = () => {
  return (
    <main className="pt-20">
      <section className="section-padding purple-gradient text-center">
        <SectionHeading title="Our Services" subtitle="Comprehensive construction solutions for every need." light />
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <AnimatedSection key={s.title} delay={i * 0.05}>
              <div className="glass-card-solid p-6 h-full hover-lift group">
                <div className="w-14 h-14 rounded-xl gold-gradient flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <FontAwesomeIcon icon={s.icon} className="text-primary-foreground text-xl" />
                </div>
                <h3 className="font-heading font-bold text-foreground text-lg mb-3">{s.title}</h3>
                <p className="text-sm text-muted-foreground font-body leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1">
                  {s.features.map((f) => (
                    <li key={f} className="text-xs text-muted-foreground font-body flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full gold-gradient shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Services;
