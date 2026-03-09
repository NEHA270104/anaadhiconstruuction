import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import heroBg from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 hero-overlay" />

      {/* Floating elements */}
      <motion.div
        animate={{ y: [-10, 10, -10] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-[10%] w-3 h-3 rounded-full gold-gradient opacity-40"
      />
      <motion.div
        animate={{ y: [10, -15, 10] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-1/3 right-[15%] w-2 h-2 rounded-full gold-gradient opacity-30"
      />
      <motion.div
        animate={{ y: [-5, 15, -5] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-1/3 left-[20%] w-4 h-4 rounded-full gold-gradient opacity-20"
      />

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold text-primary-foreground mb-4 leading-tight"
        >
          ANAADHI <span className="gold-gradient-text">CONSTRUUCTION</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="text-xl md:text-2xl lg:text-3xl font-heading font-semibold text-primary-foreground/80 mb-6"
        >
          Reliable Civil Construction & Turnkey Solutions
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-lg md:text-xl text-primary-foreground/70 font-body font-light mb-10 max-w-2xl mx-auto"
        >
          Crafting Spaces with Care
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            to="/services"
            className="px-8 py-4 gold-gradient text-primary-foreground font-body font-semibold rounded-lg hover:opacity-90 transition-opacity text-sm tracking-wide"
          >
            Explore Services
          </Link>
          <Link
            to="/projects"
            className="px-8 py-4 border border-primary-foreground/30 text-primary-foreground font-body font-semibold rounded-lg hover:bg-primary-foreground/10 transition-colors text-sm tracking-wide"
          >
            View Projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
