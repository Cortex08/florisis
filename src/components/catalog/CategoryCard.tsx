import { Link } from 'react-router-dom';
import { Category } from '@/types';
import { ArrowRight } from 'lucide-react';

interface CategoryCardProps {
  category: Category;
  productCount?: number;
}

const CategoryCard = ({ category, productCount = 0 }: CategoryCardProps) => {
  return (
    <Link
      to={`/catalogo?categoria=${category.id}`}
      className="group block p-6 bg-card rounded-3xl florisis-shadow hover:florisis-shadow-lg transition-all duration-500 hover:-translate-y-1"
    >
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground group-hover:text-florisis-pink-dark transition-colors">
            {category.name}
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {productCount} {productCount === 1 ? 'produto' : 'produtos'}
          </p>
        </div>
        <div className="p-3 rounded-2xl bg-primary group-hover:bg-florisis-pink-dark transition-colors">
          <ArrowRight className="h-5 w-5 text-primary-foreground group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
