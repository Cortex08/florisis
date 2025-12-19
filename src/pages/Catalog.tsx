import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Search, Filter, X, Loader2 } from 'lucide-react';
import ProductCard from '@/components/catalog/ProductCard';
import { supabase } from '@/integrations/supabase/client';
import { type Product, type Category } from '@/hooks/useProducts';

const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('categoria') || 'all');
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productsRes, categoriesRes] = await Promise.all([
          supabase
            .from('products')
            .select(`*, category:categories(*)`)
            .eq('status', 'active')
            .order('created_at', { ascending: false }),
          supabase.from('categories').select('*').order('name'),
        ]);

        if (productsRes.error) throw productsRes.error;
        if (categoriesRes.error) throw categoriesRes.error;

        setProducts(productsRes.data || []);
        setCategories(categoriesRes.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const maxPrice = products.length > 0 ? Math.max(...products.map(p => Number(p.price))) : 1000;

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase()) ||
        (product.description?.toLowerCase().includes(search.toLowerCase()) ?? false);
      const matchesCategory = selectedCategory === 'all' || product.category_id === selectedCategory;
      const matchesPrice = Number(product.price) >= priceRange[0] && Number(product.price) <= priceRange[1];
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [search, selectedCategory, priceRange, products]);

  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('all');
    setPriceRange([0, maxPrice]);
    setSearchParams({});
  };

  const hasActiveFilters = search || selectedCategory !== 'all' || priceRange[0] > 0 || priceRange[1] < maxPrice;

  if (isLoading) {
    return (
      <div className="py-12 flex items-center justify-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-12 animate-fade-in">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Nosso Catálogo
          </h1>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            Explore nossa coleção completa de decorações e encontre o item perfeito para seu evento
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Buscar produtos..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-12 h-12 rounded-2xl"
              />
            </div>

            {/* Category Select */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-64 h-12 rounded-2xl">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as Categorias</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden h-12 rounded-2xl"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filtros
            </Button>
          </div>

          {/* Price Filter */}
          {products.length > 0 && (
            <div className={`bg-card p-6 rounded-2xl florisis-shadow ${showFilters ? 'block' : 'hidden md:block'}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium text-foreground">Faixa de Preço</h3>
                {hasActiveFilters && (
                  <Button variant="ghost" size="sm" onClick={clearFilters}>
                    <X className="h-4 w-4 mr-1" />
                    Limpar Filtros
                  </Button>
                )}
              </div>
              <div className="space-y-4">
                <Slider
                  value={priceRange}
                  onValueChange={setPriceRange}
                  max={maxPrice}
                  step={10}
                  className="py-4"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>R$ {priceRange[0].toFixed(2)}</span>
                  <span>R$ {priceRange[1].toFixed(2)}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Results Count */}
        <p className="text-sm text-muted-foreground mb-6">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'produto encontrado' : 'produtos encontrados'}
        </p>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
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
          <div className="text-center py-20">
            <div className="inline-flex p-4 rounded-full bg-primary/20 mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground">Nenhum produto encontrado</h3>
            <p className="mt-2 text-muted-foreground">
              {products.length === 0 
                ? 'Ainda não há produtos cadastrados no catálogo' 
                : 'Tente ajustar os filtros ou busque por outros termos'}
            </p>
            {hasActiveFilters && (
              <Button variant="outline" onClick={clearFilters} className="mt-4">
                Limpar Filtros
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
