// src/data/conversionData.ts

export type ConversionUnit = {
  name: string;
  symbol: string;
  toBase: (value: number) => number;
  fromBase: (value: number) => number;
};

export type ConversionCategory = {
  name: string;
  path: string;
  units: ConversionUnit[];
};

// --- Conversion Data ---

// Length category (base unit: meter)
const lengthUnits: ConversionUnit[] = [
  { name: "Meter", symbol: "m", toBase: (v) => v, fromBase: (v) => v },
  { name: "Kilometer", symbol: "km", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { name: "Centimeter", symbol: "cm", toBase: (v) => v / 100, fromBase: (v) => v * 100 },
  { name: "Millimeter", symbol: "mm", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: "Micrometer", symbol: "µm", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { name: "Nanometer", symbol: "nm", toBase: (v) => v / 1e9, fromBase: (v) => v * 1e9 },
  { name: "Mile", symbol: "mi", toBase: (v) => v * 1609.344, fromBase: (v) => v / 1609.344 },
  { name: "Yard", symbol: "yd", toBase: (v) => v * 0.9144, fromBase: (v) => v / 0.9144 },
  { name: "Foot", symbol: "ft", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  { name: "Inch", symbol: "in", toBase: (v) => v * 0.0254, fromBase: (v) => v / 0.0254 },
  { name: "Nautical Mile", symbol: "nmi", toBase: (v) => v * 1852, fromBase: (v) => v / 1852 },
];

// Weight/Mass category (base unit: kilogram)
const weightUnits: ConversionUnit[] = [
  { name: "Kilogram", symbol: "kg", toBase: (v) => v, fromBase: (v) => v },
  { name: "Gram", symbol: "g", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: "Milligram", symbol: "mg", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { name: "Metric Ton", symbol: "t", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
  { name: "Pound", symbol: "lb", toBase: (v) => v * 0.45359237, fromBase: (v) => v / 0.45359237 },
  { name: "Ounce", symbol: "oz", toBase: (v) => v * 0.02834952, fromBase: (v) => v / 0.02834952 },
  { name: "Carat", symbol: "ct", toBase: (v) => v * 0.0002, fromBase: (v) => v / 0.0002 },
];

// Temperature category (base unit: Celsius)
const temperatureUnits: ConversionUnit[] = [
  { name: "Celsius", symbol: "°C", toBase: (v) => v, fromBase: (v) => v },
  { name: "Fahrenheit", symbol: "°F", toBase: (v) => (v - 32) * 5 / 9, fromBase: (v) => (v * 9 / 5) + 32 },
  { name: "Kelvin", symbol: "K", toBase: (v) => v - 273.15, fromBase: (v) => v + 273.15 },
  { name: "Rankine", symbol: "°R", toBase: (v) => (v - 491.67) * 5 / 9, fromBase: (v) => (v * 9 / 5) + 491.67 },
];

// Volume category (base unit: liter)
const volumeUnits: ConversionUnit[] = [
  { name: "Liter", symbol: "L", toBase: (v) => v, fromBase: (v) => v },
  { name: "Milliliter", symbol: "mL", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: "US Gallon", symbol: "gal (US)", toBase: (v) => v * 3.785411784, fromBase: (v) => v / 3.785411784 },
  { name: "UK Gallon", symbol: "gal (UK)", toBase: (v) => v * 4.54609, fromBase: (v) => v / 4.54609 },
  { name: "US Quart", symbol: "qt (US)", toBase: (v) => v * 0.946353, fromBase: (v) => v / 0.946353 },
  { name: "US Pint", symbol: "pt (US)", toBase: (v) => v * 0.473176, fromBase: (v) => v / 0.473176 },
  { name: "US Cup", symbol: "cup (US)", toBase: (v) => v * 0.236588, fromBase: (v) => v / 0.236588 },
  { name: "US Fluid Ounce", symbol: "fl oz (US)", toBase: (v) => v * 0.0295735, fromBase: (v) => v / 0.0295735 },
  { name: "Tablespoon", symbol: "tbsp", toBase: (v) => v * 0.0147868, fromBase: (v) => v / 0.0147868 },
  { name: "Teaspoon", symbol: "tsp", toBase: (v) => v * 0.00492892, fromBase: (v) => v / 0.00492892 },
  { name: "Cubic Meter", symbol: "m³", toBase: (v) => v * 1000, fromBase: (v) => v / 1000 },
];

// Area category (base unit: square meter)
const areaUnits: ConversionUnit[] = [
  { name: "Square Meter", symbol: "m²", toBase: (v) => v, fromBase: (v) => v },
  { name: "Square Kilometer", symbol: "km²", toBase: (v) => v * 1e6, fromBase: (v) => v / 1e6 },
  { name: "Square Centimeter", symbol: "cm²", toBase: (v) => v / 10000, fromBase: (v) => v * 10000 },
  { name: "Square Millimeter", symbol: "mm²", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { name: "Hectare", symbol: "ha", toBase: (v) => v * 10000, fromBase: (v) => v / 10000 },
  { name: "Square Mile", symbol: "mi²", toBase: (v) => v * 2.58999e6, fromBase: (v) => v / 2.58999e6 },
  { name: "Acre", symbol: "ac", toBase: (v) => v * 4046.86, fromBase: (v) => v / 4046.86 },
  { name: "Square Yard", symbol: "yd²", toBase: (v) => v * 0.836127, fromBase: (v) => v / 0.836127 },
  { name: "Square Foot", symbol: "ft²", toBase: (v) => v * 0.092903, fromBase: (v) => v / 0.092903 },
  { name: "Square Inch", symbol: "in²", toBase: (v) => v * 0.00064516, fromBase: (v) => v / 0.00064516 },
];

// Speed category (base unit: meter/second)
const speedUnits: ConversionUnit[] = [
  { name: "Meter/second", symbol: "m/s", toBase: (v) => v, fromBase: (v) => v },
  { name: "Kilometer/hour", symbol: "km/h", toBase: (v) => v / 3.6, fromBase: (v) => v * 3.6 },
  { name: "Mile/hour", symbol: "mph", toBase: (v) => v * 0.44704, fromBase: (v) => v / 0.44704 },
  { name: "Foot/second", symbol: "ft/s", toBase: (v) => v * 0.3048, fromBase: (v) => v / 0.3048 },
  { name: "Knot", symbol: "kn", toBase: (v) => v * 0.514444, fromBase: (v) => v / 0.514444 },
  { name: "Mach", symbol: "Ma", toBase: (v) => v * 343, fromBase: (v) => v / 343 }, // Using standard speed of sound
];

// Time category (base unit: second)
const timeUnits: ConversionUnit[] = [
  { name: "Second", symbol: "s", toBase: (v) => v, fromBase: (v) => v },
  { name: "Millisecond", symbol: "ms", toBase: (v) => v / 1000, fromBase: (v) => v * 1000 },
  { name: "Microsecond", symbol: "µs", toBase: (v) => v / 1e6, fromBase: (v) => v * 1e6 },
  { name: "Nanosecond", symbol: "ns", toBase: (v) => v / 1e9, fromBase: (v) => v * 1e9 },
  { name: "Minute", symbol: "min", toBase: (v) => v * 60, fromBase: (v) => v / 60 },
  { name: "Hour", symbol: "h", toBase: (v) => v * 3600, fromBase: (v) => v / 3600 },
  { name: "Day", symbol: "d", toBase: (v) => v * 86400, fromBase: (v) => v / 86400 },
  { name: "Week", symbol: "wk", toBase: (v) => v * 604800, fromBase: (v) => v / 604800 },
  { name: "Month", symbol: "mo", toBase: (v) => v * 2629746, fromBase: (v) => v / 2629746 }, // Average month
  { name: "Year", symbol: "yr", toBase: (v) => v * 31556952, fromBase: (v) => v / 31556952 }, // Julian year
];

// Export all categories
export const conversionCategories: ConversionCategory[] = [
  { name: "Length", path: "length", units: lengthUnits },
  { name: "Weight", path: "weight", units: weightUnits },
  { name: "Temperature", path: "temperature", units: temperatureUnits },
  { name: "Volume", path: "volume", units: volumeUnits },
  { name: "Area", path: "area", units: areaUnits }, // NEW
  { name: "Speed", path: "speed", units: speedUnits }, // NEW
  { name: "Time", path: "time", units: timeUnits }, // NEW
];