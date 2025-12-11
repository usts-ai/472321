import React from 'react';
import { motion } from 'framer-motion';

interface CourseCardProps {
  title: string;
  instructor: string;
  date: string;
  time: string;
  level: string;
  image: string;
  index: number;
}

const CourseCard: React.FC<CourseCardProps> = ({
  title,
  instructor,
  date,
  time,
  level,
  image,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4">
          <span className="bg-[#66BB6A] text-white px-3 py-1 rounded-full text-xs font-semibold">
            {level}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-[#66BB6A] transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 flex items-center">
          <span className="mr-2">👤</span>
          {instructor}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span className="flex items-center">
            <span className="mr-1">📅</span>
            {date}
          </span>
          <span className="flex items-center">
            <span className="mr-1">🕐</span>
            {time}
          </span>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-[#87CEFA] to-[#66BB6A] text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all"
        >
          Réserver maintenant
        </motion.button>
      </div>
    </motion.div>
  );
};

export default CourseCard;
