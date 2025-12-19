import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Heart, Star, Sparkles, ArrowRight, MessageCircle, Package, Loader2 } from 'lucide-react';
import ProductCard from '@/components/catalog/ProductCard';
import { supabase } from '@/integrations/supabase/client';
import { type Product, type Category } from '@/hooks/useProducts';
import heroBg from '@/assets/hero-bg.jpg';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [productCounts, setProductCounts] = useState<Record<string, number>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          supabase
            .from('products')
            .select(`*, category:categories(*)`)
            .eq('status', 'active')
            .order('featured', { ascending: false })
            .order('created_at', { ascending: false })
            .limit(6),
          supabase.from('categories').select('*').order('name'),
        ]);

        if (productsRes.error) throw productsRes.error;
        if (categoriesRes.error) throw categoriesRes.error;

        setFeaturedProducts(productsRes.data || []);
        setCategories(categoriesRes.data || []);

        // Fetch product counts
        const { data: allProducts } = await supabase
          .from('products')
          .select('category_id')
          .eq('status', 'active');

        if (allProducts) {
          const counts: Record<string, number> = {};
          allProducts.forEach((p) => {
            if (p.category_id) {
              counts[p.category_id] = (counts[p.category_id] || 0) + 1;
            }
          });
          setProductCounts(counts);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/60 to-white/80" />
        
        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center py-20">
          {/* Decorative Line */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-12 h-px bg-florisis-pink-dark/50" />
            <div className="w-2 h-2 rounded-full bg-florisis-pink-dark/50" />
            <div className="w-12 h-px bg-florisis-pink-dark/50" />
          </div>
          
          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-tight text-foreground mb-2">
            <span className="font-serif italic">Florísis</span>
          </h1>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif italic text-florisis-pink-dark mb-8">
            Decorações
          </h2>
          
          {/* Tagline */}
          <p className="text-lg md:text-xl text-muted-foreground italic mb-8 font-light">
            Transformando sonhos em cenários inesquecíveis
          </p>
          
          {/* Service Categories */}
          <div className="flex items-center justify-center gap-4 md:gap-8 mb-12 flex-wrap">
            <span className="text-sm md:text-base text-foreground/80 font-medium">Casamentos</span>
            <span className="text-florisis-pink-dark">•</span>
            <span className="text-sm md:text-base text-foreground/80 font-medium">Minicasamento</span>
            <span className="text-florisis-pink-dark">•</span>
            <span className="text-sm md:text-base text-foreground/80 font-medium">Debutantes</span>
          </div>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="https://wa.me/5511989407960" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="hero" size="lg" className="px-8">
                <MessageCircle className="h-5 w-5 mr-2" />
                Fale Conosco no WhatsApp
              </Button>
            </a>
            <Link to="/catalogo">
              <Button variant="outline" size="lg" className="px-8 bg-white/80 hover:bg-white">
                Conheça Nossos Serviços
              </Button>
            </Link>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <div className="flex gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-florisis-pink-dark/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-florisis-pink-dark/60" />
              <div className="w-1.5 h-1.5 rounded-full bg-florisis-pink-dark/40" />
            </div>
            <div className="w-px h-8 bg-gradient-to-b from-florisis-pink-dark/50 to-transparent animate-pulse" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Heart, title: 'Feito com Amor', desc: 'Cada detalhe pensado para encantar' },
              { icon: Star, title: 'Qualidade Premium', desc: 'Materiais selecionados com cuidado' },
              { icon: Sparkles, title: 'Design Exclusivo', desc: 'Criações únicas e personalizadas' },
            ].map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center p-6 rounded-3xl bg-background florisis-shadow animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="p-4 rounded-2xl bg-primary mb-4">
                  <feature.icon className="h-6 w-6 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Nossas Categorias
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Encontre a decoração perfeita para cada ocasião especial
            </p>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : categories.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  to={`/catalogo?categoria=${category.id}`}
                  className="group relative overflow-hidden rounded-3xl bg-card florisis-shadow hover:florisis-shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    {category.image_url ? (
                      <img
                        src={category.image_url}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-florisis-pink-light to-florisis-cream flex items-center justify-center">
                        <Package className="h-16 w-16 text-primary/30" />
                      </div>
                    )}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-semibold text-white">{category.name}</h3>
                    <p className="text-sm text-white/80 mt-1">
                      {productCounts[category.id] || 0} produtos
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhuma categoria cadastrada ainda.</p>
            </div>
          )}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Destaques
              </h2>
              <p className="mt-2 text-muted-foreground">
                Os produtos mais amados pelos nossos clientes
              </p>
            </div>
            <Link to="/catalogo" className="mt-4 md:mt-0">
              <Button variant="outline">
                Ver Todos
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </Link>
          </div>
          
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.slice(0, 3).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={{ 
                    id: product.id,
                    name: product.name,
                    description: product.description || '',
                    price: Number(product.price),
                    imageUrl: product.image_url || '/placeholder.svg',
                    stock: product.stock,
                    status: product.status as 'active' | 'inactive',
                    categoryId: product.category_id || '',
                    createdAt: new Date(product.created_at),
                    category: product.category ? {
                      id: product.category.id,
                      name: product.category.name,
                      createdAt: new Date(product.category.created_at),
                    } : undefined
                  }} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Nenhum produto cadastrado ainda.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-3xl florisis-gradient p-12 md:p-20 text-center">
            <div className="absolute top-0 right-0 w-40 h-40 bg-background/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-background/10 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">
                Pronta para transformar seu evento?
              </h2>
              <p className="mt-4 text-primary-foreground/80 max-w-xl mx-auto">
                Entre em contato conosco e vamos criar juntos a decoração dos seus sonhos
              </p>
              <Link to="/contato" className="inline-block mt-8">
                <Button variant="secondary" size="lg" className="florisis-shadow">
                  Fale Conosco
                  <ArrowRight className="h-5 w-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
