// src/components/CategoryNav.tsx
import { Link, useLocation } from 'react-router-dom';
import { conversionCategories } from '../data/conversionData';

const CategoryNav = () => {
  const location = useLocation();

  return (
    <nav className="w-64 bg-card border-r border-custom p-6 hidden lg:block">
      <h2 className="text-lg font-semibold mb-4 text-primary">Categories</h2>
      <ul className="space-y-1">
        {conversionCategories.map((category) => (
          <li key={category.path}>
            <Link
              to={`/${category.path}`}
              className={`block px-4 py-2.5 rounded-lg transition-all duration-200 font-medium ${
                location.pathname === `/${category.path}`
                  ? 'accent text-white shadow-md'
                  : 'text-secondary hover:bg-custom hover:text-primary'
              }`}
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default CategoryNav;