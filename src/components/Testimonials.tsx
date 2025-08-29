import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: "Marie Dupont",
      role: "Propriétaire",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote: "J'ai trouvé un gardien exceptionnel pour ma maison et mes deux chats. Les mises à jour quotidiennes avec des photos m'ont permis de profiter pleinement de mes vacances sans inquiétude.",
      rating: 5
    },
    {
      id: 2,
      name: "Thomas Laurent",
      role: "Gardien",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote: "Grâce à PawsHome, j'ai pu transformer ma passion pour les animaux en activité complémentaire. La plateforme est intuitive et me met en relation avec des propriétaires de confiance.",
      rating: 5
    },
    {
      id: 3,
      name: "Sophie Martin",
      role: "Propriétaire",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote: "Je pars régulièrement en voyage d'affaires et j'ai maintenant un gardien attitré que j'ai rencontré sur PawsHome. Un vrai soulagement de savoir mon labrador entre de bonnes mains !",
      rating: 5
    },
    {
      id: 4,
      name: "Alexandre Petit",
      role: "Gardien",
      image: "https://images.unsplash.com/photo-1542178243-bc20204b769e?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80",
      quote: "En tant qu'étudiant, je cherchais un logement temporaire et un moyen de gagner de l'argent. Le home-sitting est la solution parfaite et PawsHome m'a permis de trouver facilement des missions.",
      rating: 4
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter: (direction: number) => {
      return {
        x: direction > 0 ? 1000 : -1000,
        opacity: 0,
        scale: 0.95
      };
    },
    center: {
      x: 0,
      opacity: 1,
      scale: 1
    },
    exit: (direction: number) => {
      return {
        x: direction < 0 ? 1000 : -1000,
        opacity: 0,
        scale: 0.95
      };
    }
  };

  const [direction, setDirection] = useState(1);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <svg 
        key={index}
        xmlns="http://www.w3.org/2000/svg" 
        className={`h-5 w-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        viewBox="0 0 20 20" 
        fill="currentColor"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="bg-[#E6F8F7] text-[#40E0D0] text-sm font-medium py-1 px-3 rounded-full">
            Ils nous font confiance
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">
            Ce que disent nos utilisateurs
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Découvrez les témoignages de propriétaires et de gardiens qui utilisent notre plateforme au quotidien.
          </p>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
            {/* Quotation mark decoration */}
            <div className="absolute -top-6 -left-6 text-[#40E0D0] opacity-20">
              <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>

            <div className="h-[350px] md:h-[300px]">
              <AnimatePresence custom={direction} initial={false}>
                <motion.div
                  key={activeIndex}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="absolute inset-0 p-8 md:p-12"
                >
                  <div className="flex flex-col md:flex-row gap-8 h-full">
                    <div className="w-full md:w-1/3 flex flex-col items-center md:items-start">
                      <img 
                        src={testimonials[activeIndex].image} 
                        alt={testimonials[activeIndex].name} 
                        className="w-24 h-24 rounded-full object-cover border-4 border-[#E6F8F7]"
                      />
                      <div className="mt-4 text-center md:text-left">
                        <h3 className="text-xl font-bold">{testimonials[activeIndex].name}</h3>
                        <p className="text-[#40E0D0]">{testimonials[activeIndex].role}</p>
                        <div className="flex mt-2 justify-center md:justify-start">
                          {renderStars(testimonials[activeIndex].rating)}
                        </div>
                      </div>
                    </div>
                    <div className="w-full md:w-2/3 flex items-center">
                      <p className="text-gray-700 text-lg md:text-xl italic leading-relaxed">
                        "{testimonials[activeIndex].quote}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="absolute bottom-4 right-6 flex space-x-2">
              <motion.button
                onClick={() => {
                  setDirection(-1);
                  prevTestimonial();
                }}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#40E0D0] hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </motion.button>
              <motion.button
                onClick={() => {
                  setDirection(1);
                  nextTestimonial();
                }}
                className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-[#40E0D0] hover:text-white transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>

            {/* Pagination dots */}
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => {
                    setDirection(index > activeIndex ? 1 : -1);
                    setActiveIndex(index);
                  }}
                  className={`w-3 h-3 rounded-full ${
                    index === activeIndex ? 'bg-[#40E0D0]' : 'bg-gray-300'
                  }`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.8 }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: '15K+', label: 'Propriétaires' },
            { value: '12K+', label: 'Gardiens' },
            { value: '35K+', label: 'Réservations réussies' },
            { value: '50+', label: 'Villes couvertes' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5, boxShadow: '0 10px 40px -15px rgba(0, 0, 0, 0.1)' }}
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 100, delay: 0.2 + index * 0.1 }}
                viewport={{ once: true }}
                className="text-4xl font-bold text-[#40E0D0] mb-2"
              >
                {stat.value}
              </motion.div>
              <p className="text-gray-600 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
