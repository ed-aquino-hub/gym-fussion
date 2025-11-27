import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Flame, Target, Users, Trophy } from "lucide-react";
import heroGym from "@/assets/hero-gym.jpg";
import dragonLogo from "@/assets/dragon-logo.png";

const Home = () => {
  const features = [
    {
      icon: Flame,
      title: "Entrenamientos Intensos",
      description: "Equipamiento de última generación y rutinas personalizadas para maximizar tus resultados"
    },
    {
      icon: Target,
      title: "Objetivos Claros",
      description: "Sistema de puntos GYM y seguimiento de progreso para mantenerte motivado"
    },
    {
      icon: Users,
      title: "Clases Grupales",
      description: "Baile, boxeo, meditación y más con los mejores instructores"
    },
    {
      icon: Trophy,
      title: "Recompensas",
      description: "Canjea tus puntos GYM por productos exclusivos y membresías"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroGym})`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <div className="mb-8 animate-dragon-float">
              <img 
                src={dragonLogo} 
                alt="Dragon" 
                className="w-32 h-32 object-contain opacity-80"
              />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-slide-in">
              Fussion Gym
            </h1>
            
            <p className="text-2xl md:text-3xl text-foreground mb-8 animate-slide-in" style={{ animationDelay: '200ms' }}>
              Donde la tradición china se encuentra con el fitness moderno
            </p>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl animate-slide-in" style={{ animationDelay: '400ms' }}>
              Transforma tu cuerpo y mente con nuestro sistema único de entrenamiento. 
              Gana puntos GYM, desbloquea recompensas y alcanza tu máximo potencial.
            </p>
            
            <div className="flex flex-wrap gap-4 animate-slide-in" style={{ animationDelay: '600ms' }}>
              <Link to="/planes">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 font-bold glow-gold">
                  Ver Planes
                </Button>
              </Link>
              <Link to="/unete">
                <Button size="lg" variant="outline" className="text-lg px-8 py-6">
                  Únete Ahora
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 dragon-pattern">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              ¿Por Qué Fussion Gym?
            </h2>
            <p className="text-xl text-muted-foreground">
              Más que un gimnasio, una experiencia completa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card 
                  key={feature.title}
                  className="bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:scale-105 hover:shadow-xl"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardContent className="pt-6 text-center">
                    <div className="mb-4 flex justify-center">
                      <div className="p-4 bg-primary/10 rounded-full">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Comienza Tu Transformación Hoy
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Únete a cientos de miembros que ya están alcanzando sus objetivos de fitness con Fussion Gym
          </p>
          <Link to="/unete">
            <Button size="lg" variant="secondary" className="text-xl px-12 py-7 font-bold glow-gold">
              Registrarme Gratis
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
