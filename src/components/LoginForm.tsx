import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import logoPvl from '@/assets/logo-pvl.png';

interface LoginFormProps {
  onLogin: (success: boolean) => void;
}

const LoginForm = ({ onLogin }: LoginFormProps) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Simular um pequeno delay para melhor UX
    await new Promise(resolve => setTimeout(resolve, 800));

    if (email === "dash@parisvegas.com" && password === "parisvegas") {
      onLogin(true);
    } else {
      setError("Credenciais inválidas");
      onLogin(false);
    }
    
    setIsLoading(false);
  };

  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-card to-off-white p-4 sm:p-6 lg:p-8">
  <div className="w-full max-w-md animate-fade-in">
    {/* Logo/Brand Area */}
    <div className="text-center mb-6 sm:mb-8">
     <div className="flex justify-center items-center mb-6">
  <div className="w-36 sm:w-48 md:w-56">
    <img
      src={logoPvl}
      alt="Paris Vegas Limousines Logo"
      className="w-full h-auto object-contain"
    />
  </div>
</div>



          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2 font-luxury">
            
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Dashboard Executivo
          </p>
        </div>

        <Card className="border-0 shadow-2xl bg-card/80 backdrop-blur-sm">
          <CardHeader className="space-y-1 text-center px-4 sm:px-6 pt-6 sm:pt-8">
            <CardTitle className="text-xl sm:text-2xl font-semibold text-foreground">
              Acesso Restrito
            </CardTitle>
            <CardDescription className="text-sm sm:text-base text-muted-foreground">
              Entre com suas credenciais para acessar o dashboard
            </CardDescription>
          </CardHeader>
          <CardContent className="px-4 sm:px-6 pb-6 sm:pb-8">
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium text-foreground">
                  E-mail
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 sm:h-12 border-border/50 bg-input focus:border-gold-dark focus:ring-gold-dark/20 transition-all duration-300 text-sm sm:text-base"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  Senha
                </Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 sm:h-12 border-border/50 bg-input focus:border-gold-dark focus:ring-gold-dark/20 transition-all duration-300 text-sm sm:text-base"
                />
              </div>

              {error && (
                <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm animate-fade-in">
                  {error}
                </div>
              )}

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 sm:h-12 bg-gradient-to-r from-gold-dark to-gold-light hover:from-gold-light hover:to-gold-dark text-white font-semibold text-sm sm:text-base shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:transform-none"
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Entrando...</span>
                  </div>
                ) : (
                  "Entrar"
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="text-center mt-4 sm:mt-6 text-xs text-muted-foreground px-4">
          © 2024 Paris Vegas Limousines. Todos os direitos reservados.
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
