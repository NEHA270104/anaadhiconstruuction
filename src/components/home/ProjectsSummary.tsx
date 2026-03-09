import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AnimatedSection from '../AnimatedSection';
import SectionHeading from '../SectionHeading';
import work1 from '@/assets/work-1.jpeg';
import work2 from '@/assets/work-2.jpeg';
import work3 from '@/assets/work-3.jpeg';
import work4 from '@/assets/work-4.jpeg';

const projects = [
  { image: work1, name: 'Foundation Work' },
  { image: work2, name: 'Structural Framework' },
  { image: work3, name: 'Concrete Pouring' },
  { image: work4, name: 'Column Construction' },
];

const ProjectsSummary = () => {
  return (
    <section className="section-padding bg-background">
      <SectionHeading
        title="Our Projects"
        subtitle="Explore our portfolio of exceptional construction projects."
      />
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {projects.map((p, i) => (
          <AnimatedSection key={i} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -8 }}
              className="relative rounded-xl overflow-hidden group cursor-pointer aspect-[3/4]"
            >
              <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <p className="p-4 text-background font-heading font-semibold text-lg">{p.name}</p>
              </div>
            </motion.div>
          </AnimatedSection>
        ))}
      </div>
      <div className="text-center mt-10">
        <Link
          to="/projects"
          className="inline-block px-8 py-3 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide"
        >
          View All Projects
        </Link>
      </div>
    </section>
  );
};

export default ProjectsSummary;
