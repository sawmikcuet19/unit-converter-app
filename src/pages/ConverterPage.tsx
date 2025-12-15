// src/pages/ConverterPage.tsx
import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';
import type { ConversionCategory } from '../data/conversionData';

const ConverterPage = ({ category }: { category: ConversionCategory }) => {
  const [inputValue, setInputValue] = useState<string>('1');
  const [fromUnitIndex, setFromUnitIndex] = useState<number>(0);
  const [toUnitIndex, setToUnitIndex] = useState<number>(1);

  const result = useMemo(() => {
    const val = parseFloat(inputValue);
    if (isNaN(val)) return { value: '', formula: '' };

    const fromUnit = category.units[fromUnitIndex];
    const toUnit = category.units[toUnitIndex];

    const valueInBase = fromUnit.toBase(val);
    const finalValue = toUnit.fromBase(valueInBase);

    const formattedValue = finalValue % 1 === 0 ? finalValue.toString() : finalValue.toFixed(6).replace(/\.?0+$/, "");
    const formula = `${val} ${fromUnit.symbol} = ${formattedValue} ${toUnit.symbol}`;

    return { value: formattedValue, formula };
  }, [inputValue, fromUnitIndex, toUnitIndex, category.units]);

  const swapUnits = () => {
    setFromUnitIndex(toUnitIndex);
    setToUnitIndex(fromUnitIndex);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <motion.h2 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="text-4xl font-bold text-center mb-2 text-primary"
      >
        {category.name} Converter
      </motion.h2>
      <p className="text-center text-secondary mb-8">Convert between {category.units.length} different units</p>
      
      <div className="bg-card border border-custom rounded-3xl shadow-xl p-8 md:p-10">
        <div className="space-y-6">
          {/* From Unit Section */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-3">From</label>
            <input
              type="number"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="w-full px-5 py-4 text-2xl font-semibold bg-custom border border-custom rounded-2xl focus:ring-4 focus:ring-indigo-500/20 focus:border-accent transition-all duration-300 outline-none"
            />
            <select
              value={fromUnitIndex}
              onChange={(e) => setFromUnitIndex(Number(e.target.value))}
              className="w-full mt-3 px-5 py-3 text-lg bg-custom border border-custom rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-accent transition-all duration-300 outline-none font-medium"
            >
              {category.units.map((unit, index) => (
                <option key={index} value={index}>
                  {unit.name} ({unit.symbol})
                </option>
              ))}
            </select>
          </div>

          {/* Swap Button */}
          <div className="flex justify-center">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={swapUnits}
              className="p-3 rounded-full accent text-white shadow-lg hover:shadow-xl accent-hover transition-all duration-300"
              aria-label="Swap units"
            >
              <motion.div
                animate={{ rotate: 0 }}
                whileHover={{ rotate: 180 }}
                transition={{ duration: 0.5 }}
              >
                <ArrowLeftRight className="h-6 w-6" />
              </motion.div>
            </motion.button>
          </div>

          {/* To Unit Section */}
          <div>
            <label className="block text-sm font-semibold text-primary mb-3">To</label>
            <AnimatePresence mode="wait">
              <motion.div
                key={result.value}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="text"
                  value={result.value}
                  readOnly
                  className="w-full px-5 py-4 text-2xl font-bold text-accent bg-custom border border-custom rounded-2xl"
                />
              </motion.div>
            </AnimatePresence>
            <select
              value={toUnitIndex}
              onChange={(e) => setToUnitIndex(Number(e.target.value))}
              className="w-full mt-3 px-5 py-3 text-lg bg-custom border border-custom rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-accent transition-all duration-300 outline-none font-medium"
            >
              {category.units.map((unit, index) => (
                <option key={index} value={index}>
                  {unit.name} ({unit.symbol})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Formula Display */}
        {result.formula && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 p-4 bg-custom rounded-xl border border-custom"
          >
            <p className="text-center text-secondary font-mono text-sm">{result.formula}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ConverterPage;