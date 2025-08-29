import React, { useState } from 'react';
import { motion } from 'framer-motion';

const HowItWorks: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'owners' | 'sitters'>('owners');

  const steps = {
    owners: [
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        ),
        title: "Recherchez un gardien",
        description: "Trouvez un gardien de confiance près de chez vous en fonction de vos besoins spécifiques et de vos dates."
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        ),
        title: "Échangez avec le gardien",
        description: "Discutez directement avec le gardien via notre messagerie sécurisée pour définir les détails de la garde."
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        title: "Réservez en toute sécurité",
        description: "Effectuez votre réservation et le paiement en ligne en toute sécurité avec notre système de protection."
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        title: "Partez l'esprit tranquille",
        description: "Profitez de votre absence en sachant que votre maison et vos animaux sont entre de bonnes mains."
      }
    ],
    sitters: [
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        ),
        title: "Créez votre profil",
        description: "Inscrivez-vous et créez un profil attrayant mettant en valeur vos compétences et votre expérience avec les animaux."
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        ),
        title: "Définissez vos disponibilités",
        description: "Indiquez vos disponibilités et vos tarifs pour que les propriétaires puissent vous trouver facilement."
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
        ),
        title: "Recevez des demandes",
        description: "Recevez des demandes de propriétaires et discutez avec eux pour organiser la garde."
      },
      {
        icon: (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ),
        title: "Gagnez de l'argent",
        description: "Gardez des maisons et des animaux, recevez des avis positifs et développez votre activité de gardiennage."
      }
    ]
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  } as const;

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100
      }
    }
  } as const;

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <span className="bg-[#E6F8F7] text-[#40E0D0] text-sm font-medium py-1 px-3 rounded-full">Simple et efficace</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-6">Comment ça fonctionne ?</h2>
          <p className="text-gray-600 max-w-xl mx-auto text-lg">
            Notre plateforme vous permet de trouver facilement un gardien de confiance pour votre maison et vos animaux, ou de proposer vos services en tant que gardien.
          </p>
        </motion.div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-gray-200 p-1 rounded-full">
            <motion.button
              className={`py-2 px-6 rounded-full ${
                activeTab === 'owners' ? 'bg-white shadow-md text-[#40E0D0]' : 'text-gray-600'
              }`}
              onClick={() => setActiveTab('owners')}
              whileHover={{ scale: activeTab !== 'owners' ? 1.05 : 1 }}
              whileTap={{ scale: 0.95 }}
            >
              Pour les propriétaires
            </motion.button>
            <motion.button
              className={`py-2 px-6 rounded-full ${
                activeTab === 'sitters' ? 'bg-white shadow-md text-[#40E0D0]' : 'text-gray-600'
              }`}
              onClick={() => setActiveTab('sitters')}
              whileHover={{ scale: activeTab !== 'sitters' ? 1.05 : 1 }}
              whileTap={{ scale: 0.95 }}
            >
              Pour les gardiens
            </motion.button>
          </div>
        </div>

        <motion.div
          key={activeTab}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps[activeTab].map((step, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ y: -5 }}
            >
              <div className="bg-[#E6F8F7] rounded-full w-16 h-16 flex items-center justify-center mb-6 text-[#40E0D0]">
                {step.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              <div className="mt-6 flex justify-between items-center">
                <span className="flex items-center justify-center bg-gray-100 text-gray-800 w-8 h-8 rounded-full font-bold">
                  {index + 1}
                </span>
                {index < steps[activeTab].length - 1 && (
                  <div className="hidden lg:block w-16 h-0.5 bg-gray-200 relative left-14">
                    <div className="absolute right-0 -top-1.5">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center mt-14"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-[#40E0D0] hover:bg-[#3AC0B0] text-white px-8 py-3 rounded-full font-medium text-lg transition-all inline-flex items-center"
            whileHover={{ 
              scale: 1.05, 
              boxShadow: '0px 5px 15px rgba(64, 224, 208, 0.4)' 
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Commencer maintenant</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
