import React from 'react';
import { motion } from 'framer-motion';

interface VideoCardProps {
  title: string;
  category: string;
  duration: string;
  thumbnail: string;
  index: number;
}

const VideoCard: React.FC<VideoCardProps> = ({
  title,
  category,
  duration,
  thumbnail,
  index,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer group"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center"
          >
            <svg
              className="w-8 h-8 text-[#66BB6A] ml-1"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </motion.div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
          {duration}
        </div>
      </div>
      <div className="p-4">
        <span className="text-xs text-[#66BB6A] font-semibold uppercase">{category}</span>
        <h3 className="text-lg font-bold text-gray-800 mt-2 group-hover:text-[#66BB6A] transition-colors">
          {title}
        </h3>
      </div>
    </motion.div>
  );
};

export default VideoCard;
