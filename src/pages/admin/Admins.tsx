import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Shield, Trash2, Plus, UserCheck, Loader2, Mail } from 'lucide-react';
import { z } from 'zod';

interface AdminUser {
  id: string;
  user_id: string;
  email: string;
  created_at: string;
}

const emailSchema = z.string().email({ message: "E-mail inválido" });

const Admins = () => {
  const { toast } = useToast();
  const { user } = useAuth();
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newEmail, setNewEmail] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const fetchAdmins = async () => {
    try {
      const { data: roles, error } = await supabase
        .from('user_roles')
        .select('id, user_id, created_at')
        .eq('role', 'admin');

      if (error) throw error;

      // For each role, we need to display the user email
      // Since we can't query auth.users directly, we'll show the user_id
      // In a production app, you'd have a profiles table
      const adminList: AdminUser[] = (roles || []).map(role => ({
        id: role.id,
        user_id: role.user_id,
        email: role.user_id, // Will be replaced if we can get the email
        created_at: role.created_at,
      }));

      setAdmins(adminList);
    } catch (error) {
      console.error('Error fetching admins:', error);
      toast({
        title: "Erro ao carregar admins",
        description: "Não foi possível carregar a lista de administradores.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const validation = emailSchema.safeParse(newEmail.trim());
    if (!validation.success) {
      toast({
        title: "E-mail inválido",
        description: "Por favor, insira um e-mail válido.",
        variant: "destructive",
      });
      return;
    }

    setIsAdding(true);

    try {
      // First, we need to find the user by email
      // Since we can't query auth.users, we'll create a server-side function
      // For now, we'll inform the user that they need to sign up first
      
      toast({
        title: "Atenção",
        description: "O usuário precisa criar uma conta primeiro. Após criar a conta, informe o ID do usuário para adicionar como admin.",
        variant: "default",
      });
      
      setNewEmail('');
    } catch (error: any) {
      toast({
        title: "Erro ao adicionar admin",
        description: error.message || "Não foi possível adicionar o administrador.",
        variant: "destructive",
      });
    } finally {
      setIsAdding(false);
    }
  };

  const handleAddAdminById = async (userId: string) => {
    if (!userId.trim()) return;

    setIsAdding(true);

    try {
      // Check if already admin
      const { data: existing } = await supabase
        .from('user_roles')
        .select('id')
        .eq('user_id', userId)
        .eq('role', 'admin')
        .maybeSingle();

      if (existing) {
        toast({
          title: "Usuário já é admin",
          description: "Este usuário já possui privilégios de administrador.",
          variant: "default",
        });
        return;
      }

      const { error } = await supabase
        .from('user_roles')
        .insert({ user_id: userId, role: 'admin' });

      if (error) throw error;

      toast({
        title: "Admin adicionado!",
        description: "O usuário agora é um administrador.",
      });

      fetchAdmins();
      setNewEmail('');
    } catch (error: any) {
      toast({
        title: "Erro ao adicionar admin",
        description: error.message || "Não foi possível adicionar o administrador.",
        variant: "destructive",
      });
    } finally {
      setIsAdding(false);
    }
  };

  const handleRemoveAdmin = async (roleId: string, userId: string) => {
    // Prevent removing yourself
    if (userId === user?.id) {
      toast({
        title: "Ação não permitida",
        description: "Você não pode remover a si mesmo como administrador.",
        variant: "destructive",
      });
      return;
    }

    setDeletingId(roleId);

    try {
      const { error } = await supabase
        .from('user_roles')
        .delete()
        .eq('id', roleId);

      if (error) throw error;

      toast({
        title: "Admin removido",
        description: "O usuário não é mais administrador.",
      });

      setAdmins(admins.filter(a => a.id !== roleId));
    } catch (error: any) {
      toast({
        title: "Erro ao remover admin",
        description: error.message || "Não foi possível remover o administrador.",
        variant: "destructive",
      });
    } finally {
      setDeletingId(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Shield className="h-6 w-6" />
          Gerenciar Administradores
        </h1>
        <p className="text-muted-foreground">Adicione ou remova administradores do sistema</p>
      </div>

      {/* Add Admin Form */}
      <div className="bg-card rounded-2xl p-6 florisis-shadow">
        <h2 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Plus className="h-5 w-5" />
          Adicionar Novo Admin
        </h2>
        <div className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Para adicionar um novo admin, o usuário precisa primeiro criar uma conta no sistema.
            Após criar a conta, insira o ID do usuário abaixo.
          </p>
          <div className="flex gap-3">
            <div className="flex-1">
              <Label htmlFor="userId" className="sr-only">ID do Usuário</Label>
              <Input
                id="userId"
                placeholder="ID do usuário (UUID)"
                value={newEmail}
                onChange={(e) => setNewEmail(e.target.value)}
                className="h-11"
              />
            </div>
            <Button
              onClick={() => handleAddAdminById(newEmail)}
              disabled={isAdding || !newEmail.trim()}
              className="h-11"
            >
              {isAdding ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <UserCheck className="h-4 w-4 mr-2" />
                  Adicionar
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Admins List */}
      <div className="bg-card rounded-2xl florisis-shadow overflow-hidden">
        <div className="p-6 border-b border-border">
          <h2 className="font-semibold text-foreground">Administradores Atuais</h2>
        </div>
        
        {admins.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            <Shield className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Nenhum administrador encontrado</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {admins.map((admin) => (
              <div
                key={admin.id}
                className="p-4 flex items-center justify-between hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      {admin.user_id === user?.id ? (
                        <span className="flex items-center gap-2">
                          {user.email}
                          <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">
                            Você
                          </span>
                        </span>
                      ) : (
                        <span className="font-mono text-xs">{admin.user_id}</span>
                      )}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Desde {new Date(admin.created_at).toLocaleDateString('pt-BR')}
                    </p>
                  </div>
                </div>
                
                {admin.user_id !== user?.id && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemoveAdmin(admin.id, admin.user_id)}
                    disabled={deletingId === admin.id}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    {deletingId === admin.id ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Trash2 className="h-4 w-4" />
                    )}
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Security Note */}
      <div className="bg-accent/30 border border-accent rounded-2xl p-4">
        <p className="text-sm text-accent-foreground">
          <strong>Nota de Segurança:</strong> Apenas adicione usuários de confiança como administradores. 
          Administradores têm acesso total ao painel de gerenciamento do catálogo.
        </p>
      </div>
    </div>
  );
};

export default Admins;
