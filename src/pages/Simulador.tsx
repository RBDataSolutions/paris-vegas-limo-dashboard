import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Calculator, Car } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Simulador = () => {
  const navigate = useNavigate();
  const [tipoServico, setTipoServico] = useState("");
  const [origem, setOrigem] = useState("");
  const [destino, setDestino] = useState("");
  const [dataHora, setDataHora] = useState("");
  const [passageiros, setPassageiros] = useState("");
  const [resultado, setResultado] = useState<any>(null);

  const calcularOrcamento = () => {
    // Lógica simplificada de cálculo
    const precoBase = {
      "transfer-aeroporto": 150,
      "city-tour": 300,
      "evento-empresarial": 400,
      "casamento": 500
    };

    const multiplicadorPassageiros = Math.max(1, parseInt(passageiros) / 4);
    const valorBase = precoBase[tipoServico as keyof typeof precoBase] || 200;
    const valorTotal = valorBase * multiplicadorPassageiros;

    setResultado({
      valorBase,
      multiplicadorPassageiros,
      valorTotal,
      servico: tipoServico
    });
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
                <Calculator className="w-4 h-4 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground font-luxury">
                  Simulador de Vendas
                </h1>
                <p className="text-sm text-muted-foreground">Paris Vegas Limousines</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Formulário */}
          <Card className="shadow-xl border-border/20">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Car className="w-5 h-5 text-gold-dark" />
                <span>Dados do Serviço</span>
              </CardTitle>
              <CardDescription>
                Preencha os dados para calcular o orçamento
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="tipo-servico">Tipo de Serviço</Label>
                <Select value={tipoServico} onValueChange={setTipoServico}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo de serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="transfer-aeroporto">Transfer Aeroporto</SelectItem>
                    <SelectItem value="city-tour">City Tour</SelectItem>
                    <SelectItem value="evento-empresarial">Evento Empresarial</SelectItem>
                    <SelectItem value="casamento">Casamento</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="origem">Origem</Label>
                  <Input
                    id="origem"
                    placeholder="Endereço de origem"
                    value={origem}
                    onChange={(e) => setOrigem(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destino">Destino</Label>
                  <Input
                    id="destino"
                    placeholder="Endereço de destino"
                    value={destino}
                    onChange={(e) => setDestino(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="data-hora">Data e Hora</Label>
                  <Input
                    id="data-hora"
                    type="datetime-local"
                    value={dataHora}
                    onChange={(e) => setDataHora(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="passageiros">Número de Passageiros</Label>
                  <Input
                    id="passageiros"
                    type="number"
                    placeholder="Ex: 4"
                    value={passageiros}
                    onChange={(e) => setPassageiros(e.target.value)}
                  />
                </div>
              </div>

              <Button
                onClick={calcularOrcamento}
                className="w-full bg-gradient-to-r from-gold-dark to-gold-light hover:from-gold-light hover:to-gold-dark text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                disabled={!tipoServico || !origem || !destino || !passageiros}
              >
                <Calculator className="w-4 h-4 mr-2" />
                Calcular Orçamento
              </Button>
            </CardContent>
          </Card>

          {/* Resultado */}
          <Card className="shadow-xl border-border/20">
            <CardHeader>
              <CardTitle>Resultado da Simulação</CardTitle>
              <CardDescription>
                Orçamento estimado para o serviço
              </CardDescription>
            </CardHeader>
            <CardContent>
              {resultado ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-gold-light/20 to-gold-dark/20 rounded-lg p-4 border border-gold-light/30">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Serviço Base:</span>
                        <span className="font-semibold">R$ {resultado.valorBase},00</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-muted-foreground">Multiplicador:</span>
                        <span className="font-semibold">{resultado.multiplicadorPassageiros}x</span>
                      </div>
                      <div className="border-t border-gold-light/30 pt-3">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-foreground">Valor Total:</span>
                          <span className="text-2xl font-bold text-gold-dark">
                            R$ {resultado.valorTotal.toLocaleString('pt-BR')},00
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground bg-muted/50 p-3 rounded-lg">
                    * Este é um orçamento estimado. Valores finais podem variar conforme distância, 
                    horário, condições especiais e disponibilidade da frota.
                  </div>
                </div>
              ) : (
                <div className="text-center text-muted-foreground py-8">
                  <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Preencha os dados ao lado para calcular o orçamento</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Simulador;