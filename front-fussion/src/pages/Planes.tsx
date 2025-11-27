import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, Crown, Star, Zap, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import boxingClass from "@/assets/boxing-class.jpg";
import danceClass from "@/assets/dance-class.jpg";
import meditationClass from "@/assets/meditation-class.jpg";

const Planes = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [userMembership, setUserMembership] = useState<any>(null);
  const [groupClasses, setGroupClasses] = useState<any[]>([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchUserMembership(session.user.id);
      }
    });

    fetchGroupClasses();
  }, []);

  const fetchUserMembership = async (userId: string) => {
    const { data } = await supabase
      .from('user_memberships')
      .select('*, memberships(*)')
      .eq('user_id', userId)
      .eq('status', 'active')
      .maybeSingle();
    
    setUserMembership(data);
  };

  const fetchGroupClasses = async () => {
    const { data } = await supabase
      .from('group_classes')
      .select('*')
      .order('created_at', { ascending: true });
    
    if (data) {
      setGroupClasses(data);
    }
  };

  const plans = [
    {
      name: "Básico",
      type: "basico",
      price: 80,
      icon: Zap,
      gradient: "from-primary/20 to-primary/5",
      features: [
        "Acceso a todas las máquinas del gimnasio",
        "Rutinas de entrenamiento en perfil",
        "Chat personalizado WhatsApp",
        "Notificaciones de renovación 4 días antes",
        "Sistema de puntos GYM"
      ],
      details: "Perfecto para comenzar tu viaje fitness con acceso completo a nuestro equipamiento de última generación."
    },
    {
      name: "Premium",
      type: "premium",
      price: 150,
      icon: Star,
      gradient: "from-accent/20 to-accent/5",
      popular: true,
      features: [
        "Todo lo incluido en Básico",
        "Acceso ilimitado 24/7",
        "Clases grupales (Baile, Boxeo, Meditación, Alimentación, Ejercicios)",
        "Videos exclusivos de rutinas",
        "Descuentos en GYM Shop"
      ],
      details: "Desbloquea el poder de las clases grupales y lleva tu entrenamiento al siguiente nivel."
    },
    {
      name: "VIP",
      type: "vip",
      price: 300,
      icon: Crown,
      gradient: "from-secondary/20 to-secondary/5",
      features: [
        "Todo lo incluido en Premium",
        "Entrenador personal asignado",
        "Rutina de alimentación personalizada",
        "Entrenador disponible a domicilio",
        "Números directos de entrenadores",
        "Prioridad en inscripciones"
      ],
      details: "La experiencia definitiva con atención personalizada y resultados garantizados."
    }
  ];

  const handleSubscribe = (planType: string) => {
    if (!user) {
      toast.error("Debes iniciar sesión primero");
      navigate("/unete");
      return;
    }
    toast.info("Redirigiendo a página de pago...");
    // Aquí iría la integración de pago
  };

  const canAccessClasses = userMembership?.memberships?.type === 'premium' || userMembership?.memberships?.type === 'vip';

  const classImages: { [key: string]: string } = {
    'boxeo': boxingClass,
    'baile': danceClass,
    'meditacion': meditationClass,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 dragon-pattern py-12 rounded-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-slide-in">
            Elige Tu Plan
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Selecciona el plan perfecto para alcanzar tus objetivos de fitness
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <Card 
                key={plan.type}
                className={`relative overflow-hidden border-2 transition-all duration-300 hover:scale-105 hover:shadow-xl bg-gradient-to-br ${plan.gradient} ${plan.popular ? 'border-accent' : 'border-border'}`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {plan.popular && (
                  <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                    Más Popular
                  </Badge>
                )}
                
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <Icon className="h-8 w-8 text-primary" />
                    <CardTitle className="text-3xl">{plan.name}</CardTitle>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-primary">S/ {plan.price}</span>
                    <span className="text-muted-foreground">/mes</span>
                  </div>
                  <CardDescription className="mt-2">{plan.details}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </CardContent>

                <CardFooter>
                  <Button 
                    onClick={() => handleSubscribe(plan.type)}
                    variant="secondary"
                    className="w-full font-semibold text-lg"
                  >
                    Suscribirme
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* Group Classes Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Clases Grupales
            </h2>
            <p className="text-muted-foreground">
              {canAccessClasses 
                ? "Inscríbete en nuestras clases exclusivas" 
                : "Disponible para miembros Premium y VIP"}
            </p>
          </div>

          {!canAccessClasses && (
            <div className="bg-card border-2 border-accent rounded-lg p-8 text-center mb-8 glow-gold">
              <Lock className="h-16 w-16 text-accent mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">Desbloquea las Clases Grupales</h3>
              <p className="text-muted-foreground mb-4">
                Adquiere un plan Premium o superior para acceder a todas nuestras clases grupales
              </p>
              <Button variant="secondary" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                Ver Planes
              </Button>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {groupClasses.slice(0, 3).map((classItem) => (
              <Card key={classItem.id} className="overflow-hidden hover:shadow-lg transition-all">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={classImages[classItem.type] || boxingClass}
                    alt={classItem.name}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                  />
                </div>
                <CardHeader>
                  <CardTitle>{classItem.name}</CardTitle>
                  <CardDescription>Instructor: {classItem.instructor_name}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Cupos disponibles:</span>
                    <Badge variant="secondary">
                      {classItem.max_capacity - classItem.current_enrollments}/{classItem.max_capacity}
                    </Badge>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    disabled={!canAccessClasses}
                    onClick={() => navigate(`/clase/${classItem.id}`)}
                  >
                    {canAccessClasses ? "Ver Detalles" : "Requiere Premium"}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Planes;
