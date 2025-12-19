import { useState, useEffect } from 'react';
import { Package, FolderOpen, DollarSign, TrendingUp, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { type Product, type Category } from '@/hooks/useProducts';

const Dashboard = () => {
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
            .order('created_at', { ascending: false }),
          supabase.from('categories').select('*'),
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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const totalProducts = products.length;
  const activeProducts = products.filter(p => p.status === 'active').length;
  const totalCategories = categories.length;
  const totalValue = products.reduce((sum, p) => sum + (Number(p.price) * p.stock), 0);
  const lowStock = products.filter(p => p.stock <= 5).length;

  const stats = [
    { icon: Package, label: 'Total de Produtos', value: totalProducts, color: 'bg-primary' },
    { icon: FolderOpen, label: 'Categorias', value: totalCategories, color: 'bg-accent' },
    { icon: DollarSign, label: 'Valor em Estoque', value: `R$ ${totalValue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`, color: 'bg-florisis-rose' },
    { icon: TrendingUp, label: 'Produtos Ativos', value: activeProducts, color: 'bg-florisis-pink' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do seu catálogo</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-card rounded-2xl p-6 florisis-shadow">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-xl ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Alerts */}
      {lowStock > 0 && (
        <div className="bg-accent/30 border border-accent rounded-2xl p-4">
          <p className="font-medium text-accent-foreground">
            ⚠️ {lowStock} {lowStock === 1 ? 'produto' : 'produtos'} com estoque baixo
          </p>
        </div>
      )}

      {/* Recent Products */}
      <div className="bg-card rounded-2xl florisis-shadow overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="font-semibold text-foreground">Produtos Recentes</h2>
        </div>
        {products.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Produto</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Categoria</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Preço</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Estoque</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-muted-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {products.slice(0, 5).map((product) => (
                  <tr key={product.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {product.image_url ? (
                          <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center">
                            <Package className="h-5 w-5 text-muted-foreground/50" />
                          </div>
                        )}
                        <span className="font-medium text-foreground">{product.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{product.category?.name || '-'}</td>
                    <td className="px-6 py-4 text-foreground">
                      R$ {Number(product.price).toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`${product.stock <= 5 ? 'text-destructive' : 'text-foreground'}`}>
                        {product.stock}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                        product.status === 'active'
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}>
                        {product.status === 'active' ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-8 text-center text-muted-foreground">
            <Package className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Nenhum produto cadastrado ainda.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
