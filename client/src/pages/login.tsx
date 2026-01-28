import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/authContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock validation com autenticação por role
    setTimeout(() => {
      const result = login(email);
      
      if (result.success) {
        setLocation(result.redirectPath);
      } else {
        toast({
          variant: "destructive",
          title: "Acesso Negado",
          description: "E-mail não autorizado. Use um e-mail válido (vendas@heinz.com, gestao@heinz.com, ou backoffice@fcom.com.br).",
        });
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary rounded-full blur-[100px] opacity-20" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-secondary rounded-full blur-[80px] opacity-20" />
      </div>

      <Card className="w-full max-w-md mx-4 z-10 shadow-2xl border-white/50 bg-white/80 backdrop-blur-sm">
        <CardHeader className="space-y-1 text-center pb-8 pt-8">
          <div className="flex justify-center mb-6">
            <div className="h-16 w-16 bg-primary rounded-2xl flex items-center justify-center transform rotate-6 shadow-lg shadow-red-200">
               <span className="text-white font-bold text-3xl">H</span>
            </div>
          </div>
          <CardTitle className="text-2xl font-bold font-heading text-slate-900">
            Heinz Mission Control
          </CardTitle>
          <CardDescription className="text-slate-500 text-base">
            Entre para acessar suas missões e prêmios.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">E-mail Corporativo</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="nome@heinz.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white"
                data-testid="input-email"
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Senha</Label>
                <a href="#" className="text-xs text-primary hover:underline font-medium">
                  Esqueceu a senha?
                </a>
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white"
                data-testid="input-password"
              />
            </div>
            
            {/* Helper text para usuários de teste */}
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-xs text-slate-500 font-medium mb-2">Usuários de teste:</p>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>• <code className="text-primary">vendas@heinz.com</code> → Home, Prêmios, Ranking</li>
                <li>• <code className="text-primary">gestao@heinz.com</code> → Dashboard</li>
                <li>• <code className="text-primary">backoffice@fcom.com.br</code> → Backoffice</li>
              </ul>
            </div>
            
            <div className="pt-4">
              <Button 
                type="submit" 
                className="w-full h-12 text-base font-bold shadow-lg shadow-red-200 hover:shadow-xl transition-all" 
                disabled={isLoading}
                data-testid="button-submit"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Entrando...
                  </>
                ) : (
                  "Acessar Mission Control"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center border-t bg-slate-50/50 py-4">
          <p className="text-xs text-slate-400 text-center">
            &copy; 2026 Heinz Brasil. Todos os direitos reservados. <br/>
            Plataforma desenvolvida por FCom.
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

