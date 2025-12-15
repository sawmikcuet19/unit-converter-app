// src/App.tsx
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ConverterPage from './pages/ConverterPage';
import { conversionCategories } from './data/conversionData';

function App() {
  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          {conversionCategories.map((category) => (
            <Route
              key={category.path}
              path={category.path}
              element={<ConverterPage category={category} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;