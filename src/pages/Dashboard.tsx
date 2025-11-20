import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SearchBar from '../components/SearchBar';
import StatsCard from '../components/StatsCard';
import EmailGrid from '../components/EmailGrid';

interface EmailBlock {
  id: string;
  title: string;
  category: string;
  tags: string[];
  preview: string;
  html: string;
  date: string;
  image: string;
}

const mockEmailBlocks: EmailBlock[] = [
  {
    id: '1',
    title: 'Newsletter Promo Été 2024',
    category: 'Promotion',
    tags: ['promotion', 'été', 'solde', 'marketing'],
    preview: 'Découvrez nos offres spéciales pour l\'été avec des réductions jusqu\'à 50%',
    html: '<div>Newsletter HTML</div>',
    date: '2024-06-15',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop'
  },
  {
    id: '2',
    title: 'Invitation Événement Client',
    category: 'Événement',
    tags: ['événement', 'invitation', 'client', 'réseautage'],
    preview: 'Rejoignez-nous pour notre soirée de networking exclusive',
    html: '<div>Invitation HTML</div>',
    date: '2024-06-10',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop'
  },
  {
    id: '3',
    title: 'Newsletter Produits Nouveaux',
    category: 'Produit',
    tags: ['produit', 'nouveauté', 'lancement', 'innovation'],
    preview: 'Découvrez notre nouvelle gamme de produits innovants',
    html: '<div>Produit HTML</div>',
    date: '2024-06-08',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop'
  },
  {
    id: '4',
    title: 'Rappel Abonnement',
    category: 'Service',
    tags: ['abonnement', 'rappel', 'fidélité', 'service'],
    preview: 'Votre abonnement arrive à expiration, renouvelez maintenant',
    html: '<div>Abonnement HTML</div>',
    date: '2024-06-05',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop'
  },
  {
    id: '5',
    title: 'Newsletter Éducative',
    category: 'Éducation',
    tags: ['éducation', 'conseil', 'tutoriel', 'apprentissage'],
    preview: 'Apprenez les meilleures pratiques du marketing digital',
    html: '<div>Éducation HTML</div>',
    date: '2024-06-01',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop'
  },
  {
    id: '6',
    title: 'Campagne Black Friday',
    category: 'Promotion',
    tags: ['promotion', 'black-friday', 'réduction', 'vente'],
    preview: 'Profitez de nos offres exceptionnelles pour le Black Friday',
    html: '<div>Black Friday HTML</div>',
    date: '2024-05-28',
    image: 'https://images.unsplash.com/photo-1607082349566-187342175e2f?w=800&h=600&fit=crop'
  },
  {
    id: '7',
    title: 'Newsletter Mensuelle',
    category: 'Newsletter',
    tags: ['newsletter', 'mensuel', 'actualités', 'récapitulatif'],
    preview: 'Retrouvez toutes les actualités du mois en un coup d\'œil',
    html: '<div>Mensuel HTML</div>',
    date: '2024-05-25',
    image: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop'
  },
  {
    id: '8',
    title: 'Offre Spéciale Partenaires',
    category: 'Partenariat',
    tags: ['partenariat', 'offre', 'collaboration', 'réseau'],
    preview: 'Découvrez nos avantages exclusifs pour nos partenaires',
    html: '<div>Partenariat HTML</div>',
    date: '2024-05-20',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop'
  }
];

const Dashboard: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const categories = ['Tous', 'Promotion', 'Événement', 'Produit', 'Service', 'Éducation', 'Newsletter', 'Partenariat'];
  const allTags = Array.from(new Set(mockEmailBlocks.flatMap(block => block.tags)));

  const filteredBlocks = useMemo(() => {
    return mockEmailBlocks.filter(block => {
      const matchesSearch = block.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           block.preview.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'Tous' || block.category === selectedCategory;
      const matchesTags = selectedTags.length === 0 || selectedTags.some(tag => block.tags.includes(tag));
      return matchesSearch && matchesCategory && matchesTags;
    });
  }, [searchQuery, selectedCategory, selectedTags]);

  const stats = {
    total: mockEmailBlocks.length,
    today: 3,
    categories: categories.length - 1,
    tags: allTags.length
  };

  const toggleTag = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />
      
      <main className="container mx-auto px-4 pt-24 pb-8 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Email Library
          </h1>
          <p className="text-gray-300 text-lg md:text-xl">
            Bibliothèque centralisée de blocs d'emails marketing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
          <StatsCard title="Total Blocs" value={stats.total} icon="📧" delay={0.1} />
          <StatsCard title="Aujourd'hui" value={stats.today} icon="✨" delay={0.2} />
          <StatsCard title="Catégories" value={stats.categories} icon="📁" delay={0.3} />
          <StatsCard title="Tags" value={stats.tags} icon="🏷️" delay={0.4} />
        </div>

        <SearchBar
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          allTags={allTags}
          selectedTags={selectedTags}
          toggleTag={toggleTag}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-bold text-white">
              Blocs d'emails ({filteredBlocks.length})
            </h2>
          </div>
        </motion.div>

        <EmailGrid blocks={filteredBlocks} />
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
