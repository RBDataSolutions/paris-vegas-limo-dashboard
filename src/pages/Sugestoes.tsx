import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageSquare, Send, AlertTriangle, Lightbulb, Settings } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

// Configuração do Webhook - Modifique aqui para alterar o endpoint
const WEBHOOK_URL = "https://n8n-principal-rbdatasolutions.1ojmn0.easypanel.host/webhook/feedbacks-parisvegas?ds=PVL";

const Sugestoes = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [categoria, setCategoria] = useState("");
  const [prioridade, setPrioridade] = useState("");
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categorias = [
    { value: "melhoria", label: "Melhoria", icon: Lightbulb, color: "bg-blue-500" },
    { value: "erro", label: "Erro/Bug", icon: AlertTriangle, color: "bg-red-500" },
    { value: "funcionalidade", label: "Nova Funcionalidade", icon: Settings, color: "bg-green-500" }
  ];

  const prioridades = [
    { value: "baixa", label: "Baixa", color: "bg-gray-500" },
    { value: "media", label: "Média", color: "bg-yellow-500" },
    { value: "alta", label: "Alta", color: "bg-orange-500" },
    { value: "critica", label: "Crítica", color: "bg-red-500" }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Preparar dados do formulário
      const formData = {
        categoria,
        prioridade,
        titulo,
        descricao,
        email,
        timestamp: new Date().toISOString(),
        fonte: "Dashboard Paris Vegas Limo - Sugestões"
      };

      // Enviar para o webhook
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast({
          title: "Sugestão enviada com sucesso!",
          description: "Sua contribuição foi registrada e será analisada pela nossa equipe.",
        });

        // Limpar formulário
        setCategoria("");
        setPrioridade("");
        setTitulo("");
        setDescricao("");
        setEmail("");
      } else {
        throw new Error("Erro na resposta do servidor");
      }
    } catch (error) {
      console.error("Erro ao enviar sugestão:", error);
      toast({
        title: "Erro ao enviar sugestão",
        description: "Tente novamente em alguns instantes. Se o problema persistir, entre em contato conosco.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getCategoriaIcon = (categoriaValue: string) => {
    const categoria = categorias.find(c => c.value === categoriaValue);
    const Icon = categoria?.icon || MessageSquare;
    return <Icon className="w-4 h-4" />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-off-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center space-x-4">
            <Button
              onClick={() => navigate('/')}
              variant="outline"
              size="sm"
              className="border-border/50 hover:bg-gold-light/10 hover:border-gold-dark transition-all duration-300"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar
            </Button>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-gold-dark to-gold-light rounded-lg flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground font-luxury">
                  Sugestões e Melhorias
                </h1>
                <p className="text-sm text-muted-foreground">Paris Vegas Limousines</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Formulário */}
          <div className="lg:col-span-2">
            <Card className="shadow-xl border-border/20">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5 text-gold-dark" />
                  <span>Enviar Sugestão</span>
                </CardTitle>
                <CardDescription>
                  Sua opinião é importante para melhorarmos continuamente nosso dashboard
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="categoria">Categoria</Label>
                      <Select value={categoria} onValueChange={setCategoria}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {categorias.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              <div className="flex items-center space-x-2">
                                <cat.icon className="w-4 h-4" />
                                <span>{cat.label}</span>
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="prioridade">Prioridade</Label>
                      <Select value={prioridade} onValueChange={setPrioridade}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione a prioridade" />
                        </SelectTrigger>
                        <SelectContent>
                          {prioridades.map((prior) => (
                            <SelectItem key={prior.value} value={prior.value}>
                              {prior.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Seu E-mail (opcional)</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="transition-all duration-300"
                    />
                    <p className="text-xs text-muted-foreground">
                      Para entrarmos em contato se necessário
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="titulo">Título</Label>
                    <Input
                      id="titulo"
                      placeholder="Resumo da sua sugestão"
                      value={titulo}
                      onChange={(e) => setTitulo(e.target.value)}
                      required
                      className="transition-all duration-300"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="descricao">Descrição Detalhada</Label>
                    <Textarea
                      id="descricao"
                      placeholder="Descreva sua sugestão, melhoria ou erro encontrado..."
                      value={descricao}
                      onChange={(e) => setDescricao(e.target.value)}
                      required
                      rows={6}
                      className="resize-none transition-all duration-300"
                    />
                    <p className="text-xs text-muted-foreground">
                      Seja específico para nos ajudar a entender melhor
                    </p>
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting || !categoria || !prioridade || !titulo || !descricao}
                    className="w-full bg-gradient-to-r from-gold-dark to-gold-light hover:from-gold-light hover:to-gold-dark text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Enviando...</span>
                      </div>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Enviar Sugestão
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Informativa */}
          <div className="space-y-6">
            <Card className="shadow-xl border-border/20">
              <CardHeader>
                <CardTitle className="text-base">Tipos de Sugestão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {categorias.map((cat) => (
                  <div key={cat.value} className="flex items-start space-x-3">
                    <div className={`w-6 h-6 ${cat.color} rounded-md flex items-center justify-center flex-shrink-0`}>
                      <cat.icon className="w-3 h-3 text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{cat.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {cat.value === 'melhoria' && 'Ideias para melhorar funcionalidades existentes'}
                        {cat.value === 'erro' && 'Reportar problemas ou comportamentos inesperados'}
                        {cat.value === 'funcionalidade' && 'Sugestões de novas features'}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-xl border-border/20">
              <CardHeader>
                <CardTitle className="text-base">Dicas</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>• Seja específico na descrição</p>
                <p>• Inclua passos para reproduzir erros</p>
                <p>• Descreva o resultado esperado</p>
                <p>• Mencione o navegador utilizado</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Sugestoes;