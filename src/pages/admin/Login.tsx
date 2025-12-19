import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { Flower2, Mail, Lock, ArrowLeft } from 'lucide-react';
import { z } from 'zod';

const authSchema = z.object({
  email: z.string().trim().email({ message: "E-mail inválido" }).max(255),
  password: z.string().min(6, { message: "Senha deve ter no mínimo 6 caracteres" }).max(72),
});

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, isAdmin, isLoading, signIn, signUp } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  // Redirect if already logged in as admin
  if (!isLoading && user && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = authSchema.safeParse({ email: email.trim(), password });
    if (!validation.success) {
      const errorMessage = validation.error.errors[0]?.message || "Dados inválidos";
      toast({
        title: "Erro de validação",
        description: errorMessage,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    if (isSignUp) {
      const { error } = await signUp(email, password);
      if (error) {
        toast({
          title: "Erro no cadastro",
          description: error.message.includes('already registered') 
            ? "Este e-mail já está cadastrado." 
            : error.message,
          variant: "destructive",
        });
        setIsSubmitting(false);
        return;
      }
      toast({ title: "Conta criada!", description: "Agora faça login com suas credenciais." });
      setIsSignUp(false);
      setIsSubmitting(false);
      return;
    }

    const { error } = await signIn(email, password);

    if (error) {
      let message = "E-mail ou senha incorretos.";
      if (error.message.includes('Invalid login')) {
        message = "E-mail ou senha incorretos.";
      } else if (error.message.includes('Email not confirmed')) {
        message = "Confirme seu e-mail antes de entrar.";
      }
      
      toast({
        title: "Erro no login",
        description: message,
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    toast({ title: "Login realizado!", description: "Bem-vindo ao painel admin." });
    navigate('/admin');
    setIsSubmitting(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen florisis-gradient-soft flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen florisis-gradient-soft flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card rounded-3xl p-8 florisis-shadow-lg animate-fade-in">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex p-4 rounded-2xl bg-primary mb-4">
              <Flower2 className="h-10 w-10 text-primary-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Florísis Admin</h1>
            <p className="text-muted-foreground mt-1">
              {isSignUp ? 'Crie sua conta admin' : 'Entre para gerenciar o catálogo'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                E-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="seu@email.com"
                  className="pl-12 h-12 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Senha
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••"
                  className="pl-12 h-12 rounded-xl"
                />
              </div>
            </div>

            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (isSignUp ? 'Criando...' : 'Entrando...') : (isSignUp ? 'Criar conta' : 'Entrar')}
            </Button>
          </form>

          {/* Toggle Sign Up / Login */}
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-primary hover:underline"
            >
              {isSignUp ? 'Já tem conta? Faça login' : 'Não tem conta? Cadastre-se'}
            </button>
          </div>

          {/* Back Link */}
          <div className="mt-4 text-center">
            <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-florisis-pink-dark transition-colors">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Voltar ao site
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
