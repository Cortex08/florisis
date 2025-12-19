import { Link } from 'react-router-dom';
import { Product } from '@/types';
import { Button } from '@/components/ui/button';
import { Eye, ShoppingBag } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <article className="group bg-card rounded-3xl overflow-hidden florisis-shadow hover:florisis-shadow-lg transition-all duration-500 hover:-translate-y-2">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Quick Actions */}
        <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Link to={`/produto/${product.id}`} className="flex-1">
            <Button variant="florisis" size="sm" className="w-full">
              <Eye className="h-4 w-4 mr-2" />
              Ver Detalhes
            </Button>
          </Link>
        </div>

        {/* Stock Badge */}
        {product.stock <= 5 && product.stock > 0 && (
          <span className="absolute top-4 left-4 px-3 py-1 bg-accent text-accent-foreground text-xs font-medium rounded-full">
            Últimas unidades
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
          {product.category?.name || 'Decoração'}
        </span>
        <h3 className="mt-2 font-semibold text-foreground line-clamp-1 group-hover:text-florisis-pink-dark transition-colors">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {product.description}
        </p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          <span className="text-xs text-muted-foreground">
            {product.stock} em estoque
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
