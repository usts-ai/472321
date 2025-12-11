import React from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import CourseCard from '../components/CourseCard';
import VideoCard from '../components/VideoCard';

const MobileApp: React.FC = () => {
  const courses = [
    {
      title: 'Initiation à l\'escalade',
      instructor: 'Marie Dubois',
      date: '15 Mars',
      time: '10:00',
      level: 'Débutant',
      image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    },
    {
      title: 'Techniques avancées',
      instructor: 'Jean Martin',
      date: '18 Mars',
      time: '14:00',
      level: 'Avancé',
      image: 'https://images.unsplash.com/photo-1516567727245-cb3a6f5c6396?w=800&q=80',
    },
    {
      title: 'Escalade en falaise',
      instructor: 'Sophie Laurent',
      date: '22 Mars',
      time: '09:00',
      level: 'Intermédiaire',
      image: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    },
    {
      title: 'Perfectionnement',
      instructor: 'Pierre Moreau',
      date: '25 Mars',
      time: '16:00',
      level: 'Expert',
      image: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&q=80',
    },
  ];

  const videos = [
    {
      title: 'Échauffement complet avant escalade',
      category: 'Échauffement',
      duration: '12:30',
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    },
    {
      title: 'Techniques de base de l\'escalade',
      category: 'Tutoriel',
      duration: '18:45',
      thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&q=80',
    },
    {
      title: 'Sécurité et matériel',
      category: 'Sécurité',
      duration: '15:20',
      thumbnail: 'https://images.unsplash.com/photo-1504609773096-104ff2c73ba4?w=800&q=80',
    },
    {
      title: 'Exercices de renforcement',
      category: 'Fitness',
      duration: '20:10',
      thumbnail: 'https://images.unsplash.com/photo-1516567727245-cb3a6f5c6396?w=800&q=80',
    },
    {
      title: 'Gestion de la peur en hauteur',
      category: 'Psychologie',
      duration: '14:55',
      thumbnail: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?w=800&q=80',
    },
    {
      title: 'Lecture de voie et stratégie',
      category: 'Technique',
      duration: '16:40',
      thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />

      <section id="cours" className="py-20 bg-gradient-to-b from-white to-[#F5F5F5]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Cours disponibles
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Réservez votre cours et progressez à votre rythme avec nos formateurs experts
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Voir tous les cours
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section id="videos" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Bibliothèque de vidéos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Accédez à des tutoriels, guides d'échauffement et contenus pédagogiques à tout moment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((video, index) => (
              <VideoCard key={index} {...video} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-[#66BB6A] to-[#FFD700] text-white font-bold rounded-full text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Explorer la bibliothèque
            </motion.button>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-[#87CEFA] to-[#66BB6A]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Prêt à commencer votre aventure ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Rejoignez des milliers d'étudiants qui développent leurs compétences avec Vertical'Art
            </p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0,0,0,0.3)' }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-[#66BB6A] font-bold rounded-full text-lg shadow-xl hover:bg-[#FFD700] transition-colors"
              >
                Créer un compte
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full text-lg hover:bg-white hover:text-[#66BB6A] transition-all"
              >
                En savoir plus
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MobileApp;
