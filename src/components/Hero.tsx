import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Hero: React.FC = () => {
  const controls = useAnimation();

  useEffect(() => {
    controls.start('visible');
  }, [controls]);

  return (
    <div className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: 'easeOut' }}
          className="w-full h-full relative"
        >
          <div className="absolute inset-0 bg-black opacity-50 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
            alt="Chien avec son gardien"
            className="object-cover w-full h-full"
          />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 z-20 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="w-full lg:w-1/2 text-white mb-10 lg:mb-0">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.2,
                  },
                },
              }}
            >
              <motion.span
                className="inline-block py-1 px-3 rounded-full bg-[#40E0D0] text-white font-medium text-sm mb-5"
                variants={{
                  hidden: { opacity: 0, x: -20 },
                  visible: { opacity: 1, x: 0 }
                }}
              >
                Nouveau en France
              </motion.span>

              <motion.h1
                className="text-4xl md:text-6xl font-bold leading-tight mb-5"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      type: "spring", 
                      stiffness: 60, 
                      damping: 20 
                    } 
                  }
                }}
              >
                <span className="text-[#40E0D0]">Trouvez</span> le gardien parfait pour votre maison et vos animaux
              </motion.h1>

              <motion.p
                className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { 
                    opacity: 1, 
                    y: 0,
                    transition: { 
                      delay: 0.2,
                      type: "spring", 
                      stiffness: 50, 
                      damping: 20 
                    } 
                  }
                }}
              >
                Partez l'esprit tranquille, confiez votre maison et vos animaux à un gardien de confiance près de chez vous.
              </motion.p>

              <motion.div
                className="flex flex-wrap gap-4"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { 
                    opacity: 1,
                    transition: { delay: 0.4 }
                  }
                }}
              >
                <motion.button
                  className="bg-[#40E0D0] hover:bg-[#3AC0B0] text-white px-8 py-3 rounded-full font-medium text-lg transition-all flex items-center space-x-2"
                  whileHover={{ 
                    scale: 1.05, 
                    boxShadow: '0px 10px 20px rgba(64, 224, 208, 0.4)' 
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Trouver un gardien</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
                <motion.button
                  className="border-2 border-white hover:border-[#40E0D0] hover:text-[#40E0D0] text-white px-8 py-3 rounded-full font-medium text-lg transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Devenir gardien
                </motion.button>
              </motion.div>

              <motion.div 
                className="flex items-center mt-10 space-x-4"
                variants={{
                  hidden: { opacity: 0 },
                  visible: { 
                    opacity: 1,
                    transition: { delay: 0.6 }
                  }
                }}
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img 
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-white object-cover"
                      src={`https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&q=80&random=${i}`}
                      alt="Utilisateur"
                    />
                  ))}
                </div>
                <div>
                  <div className="font-bold text-[#40E0D0]">4.8/5</div>
                  <div className="text-sm text-gray-300">Plus de 10 000 utilisateurs satisfaits</div>
                </div>
              </motion.div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div 
              className="relative bg-white p-6 rounded-2xl shadow-2xl w-full md:w-[450px] mx-auto"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 100, delay: 0.6 }}
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Je recherche...</h3>
                <p className="text-gray-600 mt-1">En quelques clics, trouvez le service parfait</p>
              </div>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <motion.div 
                    className="flex-1 cursor-pointer bg-gray-50 hover:bg-[#40E0D0] hover:text-white rounded-xl p-4 text-center transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-12 h-12 bg-[#E6F8F7] rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div className="font-medium">Un gardien de maison</div>
                  </motion.div>

                  <motion.div 
                    className="flex-1 cursor-pointer bg-gray-50 hover:bg-[#40E0D0] hover:text-white rounded-xl p-4 text-center transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-12 h-12 bg-[#E6F8F7] rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
                      </svg>
                    </div>
                    <div className="font-medium">Un pet-sitter</div>
                  </motion.div>
                </div>

                <div className="flex gap-3">
                  <motion.div 
                    className="flex-1 cursor-pointer bg-gray-50 hover:bg-[#40E0D0] hover:text-white rounded-xl p-4 text-center transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-12 h-12 bg-[#E6F8F7] rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                    <div className="font-medium">Une mission</div>
                  </motion.div>

                  <motion.div 
                    className="flex-1 cursor-pointer bg-gray-50 hover:bg-[#40E0D0] hover:text-white rounded-xl p-4 text-center transition-colors"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="w-12 h-12 bg-[#E6F8F7] rounded-full flex items-center justify-center mx-auto mb-2">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#40E0D0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                      </svg>
                    </div>
                    <div className="font-medium">Des conseils</div>
                  </motion.div>
                </div>

                <div className="mt-6">
                  <motion.button 
                    className="w-full bg-[#40E0D0] hover:bg-[#3AC0B0] text-white px-6 py-3 rounded-lg font-medium text-lg transition-all"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Rechercher maintenant
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center"
        animate={{ 
          y: [0, 10, 0],
        }}
        transition={{ 
          repeat: Infinity,
          duration: 2
        }}
      >
        <span className="text-white text-sm font-medium mb-2">Découvrir plus</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </div>
  );
};

export default Hero;
