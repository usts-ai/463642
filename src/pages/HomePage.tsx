import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Footer from '../components/Footer';
import { motion, useScroll, useSpring } from 'framer-motion';

const HomePage: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    // Ajout de la classe sur le body pour permettre un défilement fluide
    document.body.classList.add('smooth-scroll');
    return () => {
      document.body.classList.remove('smooth-scroll');
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Barre de progression du scroll */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#40E0D0] z-50 origin-left"
        style={{ scaleX }}
      />
      
      <Header />
      <Hero />
      <HowItWorks />
      <Features />
      <Testimonials />

      {/* Section CTA avant le footer */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="bg-gradient-to-r from-[#004052] to-[#00283D] rounded-3xl p-8 md:p-16 text-center shadow-xl"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 100 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-3xl md:text-4xl font-bold text-white mb-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              Prêt à rejoindre notre communauté de home-sitting ?
            </motion.h2>
            <motion.p
              className="text-white text-opacity-90 text-xl max-w-2xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              Inscrivez-vous gratuitement en quelques minutes et découvrez le home-sitting en toute sérénité.
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              viewport={{ once: true }}
            >
              <motion.button
                className="bg-[#40E0D0] hover:bg-[#3AC0B0] text-white px-8 py-4 rounded-full font-medium text-lg transition-all"
                whileHover={{ scale: 1.05, boxShadow: '0px 5px 15px rgba(64, 224, 208, 0.4)' }}
                whileTap={{ scale: 0.95 }}
              >
                Je suis propriétaire
              </motion.button>
              <motion.button
                className="bg-white hover:bg-gray-100 text-[#40E0D0] px-8 py-4 rounded-full font-medium text-lg transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Je suis gardien
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Section Partenaires */}
          <div className="mt-20">
            <motion.h3
              className="text-center text-2xl font-bold text-gray-700 mb-8"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Ils parlent de nous
            </motion.h3>
            <motion.div
              className="flex flex-wrap justify-center items-center gap-8 md:gap-16"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1, delayChildren: 0.2 }}
              viewport={{ once: true }}
            >
              {['Le Monde', 'Le Figaro', 'BFM TV', 'France 2', 'Le Parisien'].map((partner, index) => (
                <motion.div
                  key={index}
                  className="text-gray-400 font-bold text-xl opacity-70 hover:opacity-100 transition-opacity"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {partner}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />

      {/* Bouton de retour en haut */}
      <motion.button
        className="fixed bottom-8 right-8 bg-[#40E0D0] hover:bg-[#3AC0B0] text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg z-40"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: scrollYProgress.get() > 0.2 ? 1 : 0,
          scale: scrollYProgress.get() > 0.2 ? 1 : 0
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </motion.button>
    </div>
  );
};

export default HomePage;
