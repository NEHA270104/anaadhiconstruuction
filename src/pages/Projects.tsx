import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import SectionHeading from '@/components/SectionHeading';
import work1 from '@/assets/work-1.jpeg';
import work2 from '@/assets/work-2.jpeg';
import work3 from '@/assets/work-3.jpeg';
import work4 from '@/assets/work-4.jpeg';
import work5 from '@/assets/work-5.jpeg';
import work6 from '@/assets/work-6.jpeg';
import work7 from '@/assets/work-7.jpeg';
import work8 from '@/assets/work-8.jpeg';
import work9 from '@/assets/work-9.jpeg';
import work10 from '@/assets/work-10.jpeg';
import work11 from '@/assets/work-11.jpeg';
import work12 from '@/assets/work-12.jpeg';
import work13 from '@/assets/work-13.jpeg';
import work14 from '@/assets/work-14.jpeg';
import work15 from '@/assets/work-15.jpeg';
import work16 from '@/assets/work-16.jpeg';
import work17 from '@/assets/work-17.jpeg';
import work18 from '@/assets/work-18.jpeg';

const projectImages = [
  { image: work1, name: 'Foundation Work' },
  { image: work2, name: 'Structural Framework' },
  { image: work3, name: 'Concrete Pouring' },
  { image: work4, name: 'Column Construction' },
  { image: work5, name: 'Slab Casting' },
  { image: work6, name: 'Brickwork & Masonry' },
  { image: work7, name: 'Reinforcement Work' },
  { image: work8, name: 'Building Elevation' },
  { image: work9, name: 'Industrial Structure' },
  { image: work10, name: 'RCC Slab Work' },
  { image: work11, name: 'Multi-Storey Construction' },
  { image: work12, name: 'Interior Brickwork' },
  { image: work13, name: 'Slab Construction' },
  { image: work14, name: 'Column Formwork' },
  { image: work15, name: 'Residential Building' },
  { image: work16, name: 'Commercial Complex' },
  { image: work17, name: 'Shuttering Work' },
  { image: work18, name: 'Steel Structure' },
];

const Projects = () => {
  return (
    <main className="pt-20">
      <section className="section-padding purple-gradient text-center">
        <SectionHeading title="Our Projects" subtitle="Explore our portfolio of exceptional construction work." light />
      </section>

      <section className="section-padding bg-background">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectImages.map((p, i) => (
            <AnimatedSection key={i} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
                className="rounded-xl overflow-hidden group cursor-pointer aspect-[4/3] relative shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="p-4 text-background font-heading font-semibold text-lg">{p.name}</p>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Projects;
