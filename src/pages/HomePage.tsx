// src/pages/HomePage.tsx
import { Link } from 'react-router-dom';
import { conversionCategories } from '../data/conversionData';
import { motion } from 'framer-motion';
import { Ruler, Weight, Thermometer, Droplets, Maximize2, Gauge, Clock } from 'lucide-react';

// Map the category path to an icon
const iconMap: { [key: string]: React.ReactNode } = {
  length: <Ruler className="w-8 h-8" />,
  weight: <Weight className="w-8 h-8" />,
  temperature: <Thermometer className="w-8 h-8" />,
  volume: <Droplets className="w-8 h-8" />,
  area: <Maximize2 className="w-8 h-8" />, // NEW
  speed: <Gauge className="w-8 h-8" />, // NEW
  time: <Clock className="w-8 h-8" />, // NEW
};

const HomePage = () => {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
          Welcome to Unit Converter Pro
        </h2>
        <p className="text-lg text-secondary max-w-2xl mx-auto">
          Convert between units with ease, precision, and a beautiful interface.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {conversionCategories.map((category, index) => (
          <motion.div
            key={category.path}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            whileHover={{ scale: 1.03, y: -5 }}
            className="group"
          >
            <Link
              to={`/${category.path}`}
              className="block p-8 bg-card border border-custom rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white group-hover:scale-110 transition-transform duration-300">
                  {iconMap[category.path]}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-primary">{category.name}</h3>
                  <p className="text-secondary text-sm mt-1">
                    {category.units.slice(0, 3).map(u => u.symbol).join(', ')} & more
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;