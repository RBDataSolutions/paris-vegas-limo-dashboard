import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, Calculator, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import logoPvl from '@/assets/logo-pvl.png';

interface DashboardProps {
  onLogout?: () => void;
}

const Dashboard = ({ onLogout }: DashboardProps) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-card to-off-white">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 sm:space-x-4 min-w-0 flex-1">
              <div className="flex items-center space-x-2 sm:space-x-3 min-w-0">
              <div className="w-40 sm:w-56 flex items-center justify-center flex-shrink-0">
  <img
  src={logoPvl}
  alt="LOGO Paris Vegas"
  className="w-full h-auto object-contain"
/>
</div>
                <div className="min-w-0">
                  <h1 className="text-base sm:text-xl font-bold text-foreground font-luxury truncate">
                    Paris Vegas Limousines
                  </h1>
                  <p className="text-xs sm:text-sm text-muted-foreground hidden xs:block">Dashboard Executivo</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
              <Button
                onClick={() => navigate('/simulador')}
                variant="outline"
                size="sm"
                className="border-border/50 hover:bg-gold-light/10 hover:border-gold-dark transition-all duration-300 text-xs sm:text-sm px-2 sm:px-3"
              >
                <Calculator className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Simulador</span>
              </Button>
              
              <Button
                onClick={() => navigate('/sugestoes')}
                variant="outline"
                size="sm"
                className="border-border/50 hover:bg-gold-light/10 hover:border-gold-dark transition-all duration-300 text-xs sm:text-sm px-2 sm:px-3"
              >
                <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 sm:mr-1" />
                <span className="hidden sm:inline">Sugestões</span>
              </Button>
              
              {onLogout && (
                <Button
                  onClick={onLogout}
                  variant="outline"
                  size="sm"
                  className="border-border/50 hover:bg-destructive/10 hover:border-destructive transition-all duration-300 text-xs sm:text-sm px-2 sm:px-3"
                >
                  <span className="hidden sm:inline">Sair</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-8">
        {/* Welcome Section */}
        <div className="mb-4 sm:mb-8 animate-fade-in">
          <div className="bg-gradient-to-r from-gold-light/20 to-gold-dark/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 border border-gold-light/30">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-gold-dark to-gold-light rounded-lg sm:rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold text-foreground font-luxury">
                  Bem-vindo ao Dashboard
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  Acompanhe as métricas e relatórios da Paris Vegas Limousines
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Power BI Dashboard */}
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl border border-border/20 overflow-hidden animate-fade-in">
          <div className="bg-gradient-to-r from-gold-light/10 to-gold-dark/10 px-4 sm:px-6 py-3 sm:py-4 border-b border-border/20">
            <h3 className="text-base sm:text-lg font-semibold text-foreground font-luxury">
              Dashboard Power BI
            </h3>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Análise completa de performance e métricas de negócio
            </p>
          </div>
          
          <div className="p-2 sm:p-4 lg:p-6">
            <div className="relative bg-gray-50 rounded-lg sm:rounded-xl overflow-hidden">
              <iframe
                className="w-full border-0"
                src="https://app.powerbi.com/view?r=eyJrIjoiMzhhMmQyMjUtOWUxYi00ZGEwLTkzODYtOTMyZjhlOWQ5ZTRiIiwidCI6IjU2MDJkYmVhLWU0MWQtNDNjNi1iYTRiLWQzMjFlMTA1ZjkzMiJ9&embedImagePlaceholder=true"
                title="Dashboard Paris Vegas Limo"
                style={{ 
                  height: 'clamp(400px, 70vh, 800px)',
                  minHeight: '400px'
                }}
                allowFullScreen={true}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-4 sm:mt-8 text-center text-xs sm:text-sm text-muted-foreground px-4">
          <p>© 2024 Paris Vegas Limousines. Dashboard desenvolvido com tecnologia avançada.</p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
