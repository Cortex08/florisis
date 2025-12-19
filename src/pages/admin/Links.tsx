import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Copy, Check, Home, ShoppingBag, Info, Phone, Link as LinkIcon, Lock } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Links = () => {
  const { toast } = useToast();
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  // Get the base URL dynamically
  const baseUrl = window.location.origin;

  const publicLinks = [
    {
      id: 'inicio',
      title: 'Início',
      description: 'Página inicial com apresentação da empresa',
      path: '/inicio',
      icon: Home,
    },
    {
      id: 'catalogo',
      title: 'Catálogo',
      description: 'Lista completa de produtos para os clientes',
      path: '/catalogo',
      icon: ShoppingBag,
    },
    {
      id: 'sobre',
      title: 'Sobre',
      description: 'Informações sobre a empresa e história',
      path: '/sobre',
      icon: Info,
    },
    {
      id: 'contato',
      title: 'Contato',
      description: 'Formulário e informações de contato',
      path: '/contato',
      icon: Phone,
    },
  ];

  const copyToClipboard = async (path: string, id: string) => {
    const fullUrl = `${baseUrl}${path}`;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedLink(id);
      toast({
        title: 'Link copiado!',
        description: 'O link foi copiado para a área de transferência.',
      });
      setTimeout(() => setCopiedLink(null), 2000);
    } catch (err) {
      toast({
        title: 'Erro ao copiar',
        description: 'Não foi possível copiar o link.',
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Links do Site Público</h1>
        <p className="text-muted-foreground mt-1">
          Gerencie e compartilhe os links públicos com seus clientes
        </p>
      </div>

      {/* Info Card */}
      <Card className="bg-florisis-pink/20 border-florisis-pink/30">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-primary/20">
              <LinkIcon className="h-5 w-5 text-florisis-pink-dark" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Como usar estes links</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Copie e compartilhe estes links com seus clientes. Essas páginas são públicas e 
                podem ser acessadas por qualquer pessoa sem necessidade de login.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Links Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {publicLinks.map((link) => (
          <Card key={link.id} className="florisis-card hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary/20">
                  <link.icon className="h-5 w-5 text-florisis-pink-dark" />
                </div>
                <div>
                  <CardTitle className="text-lg">{link.title}</CardTitle>
                  <CardDescription>{link.description}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input
                  readOnly
                  value={`${baseUrl}${link.path}`}
                  className="bg-muted/50 text-sm"
                />
                <Button
                  variant="florisis"
                  size="icon"
                  onClick={() => copyToClipboard(link.path, link.id)}
                  className="shrink-0"
                >
                  {copiedLink === link.id ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Admin Link */}
      <Card className="florisis-card border-amber-200 bg-amber-50/30">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-100">
              <Lock className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <CardTitle className="text-lg">Painel Administrativo</CardTitle>
              <CardDescription>Acesso restrito - apenas para administradores</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Input
              readOnly
              value={`${baseUrl}/admin/login`}
              className="bg-muted/50 text-sm"
            />
            <Button
              variant="outline"
              size="icon"
              onClick={() => copyToClipboard('/admin/login', 'admin')}
              className="shrink-0 border-amber-200 hover:bg-amber-100"
            >
              {copiedLink === 'admin' ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Quick Copy All */}
      <Card className="florisis-card">
        <CardHeader>
          <CardTitle className="text-lg">Copiar Todos os Links</CardTitle>
          <CardDescription>
            Copie todos os links de uma vez para enviar aos seus clientes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            variant="florisis"
            onClick={async () => {
              const allLinks = publicLinks
                .map((link) => `${link.title}: ${baseUrl}${link.path}`)
                .join('\n');
              try {
                await navigator.clipboard.writeText(allLinks);
                toast({
                  title: 'Todos os links copiados!',
                  description: 'Os links foram copiados para a área de transferência.',
                });
              } catch (err) {
                toast({
                  title: 'Erro ao copiar',
                  description: 'Não foi possível copiar os links.',
                  variant: 'destructive',
                });
              }
            }}
          >
            <Copy className="h-4 w-4 mr-2" />
            Copiar Todos os Links
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Links;
