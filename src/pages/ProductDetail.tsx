import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, ShoppingBag, Heart, Share2, Package, Truck, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { type Product, type Category } from '@/hooks/useProducts';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;

      try {
        const { data, error } = await supabase
          .from('products')
          .select(`*, category:categories(*)`)
          .eq('id', id)
          .maybeSingle();

        if (error) throw error;
        setProduct(data);

        // Fetch related products
        if (data?.category_id) {
          const { data: related } = await supabase
            .from('products')
            .select(`*, category:categories(*)`)
            .eq('category_id', data.category_id)
            .eq('status', 'active')
            .neq('id', id)
            .limit(3);

          setRelatedProducts(related || []);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="py-20 flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-20 text-center animate-fade-in">
        <div className="container mx-auto px-4">
          <h1 className="text-2xl font-bold text-foreground">Produto não encontrado</h1>
          <p className="mt-2 text-muted-foreground">O produto que você procura não existe ou foi removido.</p>
          <Link to="/catalogo">
            <Button variant="florisis" className="mt-6">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao Catálogo
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(price);
  };

  return (
    <div className="py-12 animate-fade-in">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-florisis-pink-dark transition-colors">Início</Link>
          <span>/</span>
          <Link to="/catalogo" className="hover:text-florisis-pink-dark transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-card florisis-shadow-lg">
              {product.image_url ? (
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <Package className="h-20 w-20 text-muted-foreground/50" />
                </div>
              )}
            </div>
            {product.stock <= 5 && product.stock > 0 && (
              <Badge className="absolute top-6 left-6 bg-accent text-accent-foreground">
                Últimas unidades
              </Badge>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {product.category && (
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">
                {product.category.name}
              </span>
            )}
            
            <h1 className="mt-2 text-3xl md:text-4xl font-bold text-foreground">
              {product.name}
            </h1>

            <div className="mt-6 flex items-baseline gap-4">
              <span className="text-4xl font-bold text-foreground">
                {formatPrice(Number(product.price))}
              </span>
            </div>

            <p className="mt-6 text-muted-foreground leading-relaxed">
              {product.description || 'Sem descrição disponível.'}
            </p>

            {/* Stock Info */}
            <div className="mt-6 flex items-center gap-2">
              <Package className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {product.stock > 0 ? `${product.stock} unidades em estoque` : 'Produto indisponível'}
              </span>
            </div>

            {/* Shipping */}
            <div className="mt-3 flex items-center gap-2">
              <Truck className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Consulte prazo e frete
              </span>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a 
                href="https://wa.me/5511989407960" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button variant="hero" size="lg" className="w-full">
                  <ShoppingBag className="h-5 w-5 mr-2" />
                  Solicitar Orçamento
                </Button>
              </a>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {[
                { title: 'Entrega Segura', desc: 'Embalagem especial' },
                { title: 'Personalização', desc: 'Sob consulta' },
                { title: 'Garantia', desc: '30 dias' },
                { title: 'Suporte', desc: 'Atendimento dedicado' },
              ].map((feature, index) => (
                <div key={index} className="p-4 bg-card rounded-2xl">
                  <h4 className="font-medium text-foreground text-sm">{feature.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-bold text-foreground mb-8">Produtos Relacionados</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((relProduct) => (
                <Link
                  key={relProduct.id}
                  to={`/produto/${relProduct.id}`}
                  className="group block bg-card rounded-3xl overflow-hidden florisis-shadow hover:florisis-shadow-lg transition-all duration-300"
                >
                  <div className="aspect-square overflow-hidden">
                    {relProduct.image_url ? (
                      <img
                        src={relProduct.image_url}
                        alt={relProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-muted">
                        <Package className="h-12 w-12 text-muted-foreground/50" />
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-medium text-foreground group-hover:text-florisis-pink-dark transition-colors">
                      {relProduct.name}
                    </h3>
                    <p className="mt-1 font-bold text-foreground">
                      {formatPrice(Number(relProduct.price))}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
