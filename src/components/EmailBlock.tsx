import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EmailBlockData {
  id: string;
  title: string;
  category: string;
  tags: string[];
  preview: string;
  html: string;
  date: string;
  image: string;
}

interface EmailBlockProps {
  block: EmailBlockData;
  isSelected: boolean;
  onSelect: () => void;
}

const EmailBlock: React.FC<EmailBlockProps> = ({ block, isSelected, onSelect }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(block.html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`bg-slate-800/50 backdrop-blur-md rounded-xl overflow-hidden border transition-all cursor-pointer ${
        isSelected 
          ? 'border-cyan-500 shadow-2xl shadow-cyan-500/30' 
          : 'border-slate-700/50 hover:border-slate-600'
      }`}
      onClick={onSelect}
      layout
    >
      <div className="relative h-48 overflow-hidden">
        <motion.img
          src={block.image}
          alt={block.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
        <div className="absolute top-3 right-3">
          <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-purple-600 text-white text-xs font-semibold rounded-full">
            {block.category}
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2">{block.title}</h3>
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{block.preview}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {block.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-slate-700/50 text-gray-300 text-xs rounded-full"
            >
              #{tag}
            </span>
          ))}
          {block.tags.length > 3 && (
            <span className="px-2 py-1 bg-slate-700/50 text-gray-300 text-xs rounded-full">
              +{block.tags.length - 3}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
          <span>{formatDate(block.date)}</span>
        </div>

        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCopy}
            className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-cyan-500/50 transition-all"
          >
            {copied ? '✓ Copié' : 'Copier HTML'}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-slate-700/50 text-gray-300 rounded-lg hover:bg-slate-700 transition-all"
          >
            👁️
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {isSelected && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-5 border-t border-slate-700 bg-slate-900/50">
              <h4 className="text-white font-semibold mb-2">Détails</h4>
              <div className="space-y-2 text-sm">
                <div>
                  <span className="text-gray-400">Catégorie:</span>
                  <span className="text-white ml-2">{block.category}</span>
                </div>
                <div>
                  <span className="text-gray-400">Date:</span>
                  <span className="text-white ml-2">{formatDate(block.date)}</span>
                </div>
                <div>
                  <span className="text-gray-400">Tags:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {block.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-slate-700/50 text-gray-300 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default EmailBlock;
