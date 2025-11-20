import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EmailBlock from './EmailBlock';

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

interface EmailGridProps {
  blocks: EmailBlockData[];
}

const EmailGrid: React.FC<EmailGridProps> = ({ blocks }) => {
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);

  if (blocks.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-16"
      >
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-gray-400 text-xl">Aucun bloc trouvé</p>
        <p className="text-gray-500 text-sm mt-2">Essayez de modifier vos critères de recherche</p>
      </motion.div>
    );
  }

  return (
    <div id="blocs">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {blocks.map((block, index) => (
            <motion.div
              key={block.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              layout
            >
              <EmailBlock
                block={block}
                isSelected={selectedBlock === block.id}
                onSelect={() => setSelectedBlock(selectedBlock === block.id ? null : block.id)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EmailGrid;
