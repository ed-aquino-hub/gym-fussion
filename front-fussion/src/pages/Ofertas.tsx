import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Gift } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const Ofertas = () => {
  const navigate = useNavigate();
  const [locations, setLocations] = useState<any[]>([]);
  const [promotions, setPromotions] = useState<any[]>([]);

  useEffect(() => {
    fetchOffersData();
  }, []);

  const fetchOffersData = async () => {
    const { data: locData } = await supabase
      .from('gym_locations')
      .select('*');
    
    const { data: promoData } = await supabase
      .from('promotions')
      .select('*, gym_locations(*)');
    
    if (locData) setLocations(locData);
    if (promoData) setPromotions(promoData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="relative h-96 rounded-2xl overflow-hidden mb-16 shadow-2xl">
          <div 
            className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/90"
          >
            <div className="absolute inset-0 dragon-pattern opacity-20" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <Gift className="h-20 w-20 text-secondary mb-6 animate-dragon-float" />
            <h1 className="text-5xl md:text-6xl font-bold mb-4 text-white">
              Ofertas Especiales
            </h1>
            <p className="text-xl text-white/90 max-w-2xl">
              Aprovecha nuestras promociones exclusivas en membresías
            </p>
          </div>
        </div>

        {/* Promotions Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <Calendar className="h-8 w-8 text-primary" />
            <h2 className="text-3xl font-bold">Sucursales con Promoción</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Satipo Location */}
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-primary/20 glow-red">
              <div className="h-64 bg-gradient-to-br from-primary/20 to-accent/20 dragon-pattern flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-20 w-20 text-primary mx-auto mb-4" />
                  <h3 className="text-3xl font-bold">Fussion Gym Satipo</h3>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl">2x1 en Membresía Anual Básica</CardTitle>
                <CardDescription className="text-base">
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="h-4 w-4" />
                    <span>Av. Principal 123, Satipo</span>
                  </div>
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <Badge variant="secondary" className="text-sm px-4 py-2">
                  Promoción Válida hasta Fin de Mes
                </Badge>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-lg">Beneficios:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Acceso completo a todas las máquinas</li>
                    <li>Rutinas personalizadas incluidas</li>
                    <li>Sistema de puntos GYM</li>
                    <li>Chat personalizado WhatsApp</li>
                  </ul>
                </div>

                <Button 
                  variant="secondary" 
                  className="w-full font-semibold text-lg"
                  onClick={() => navigate('/planes')}
                >
                  Ver Más Detalles
                </Button>
              </CardContent>
            </Card>

            {/* Huancayo Location */}
            <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 border-2 border-accent/20 glow-gold">
              <div className="h-64 bg-gradient-to-br from-accent/20 to-secondary/20 dragon-pattern flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-20 w-20 text-accent mx-auto mb-4" />
                  <h3 className="text-3xl font-bold">Fussion Gym Huancayo</h3>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-2xl">1 Mes Premium a S/15</CardTitle>
                <CardDescription className="text-base">
                  <div className="flex items-center gap-2 mt-2">
                    <MapPin className="h-4 w-4" />
                    <span>Av. Huancavelica con Lobato, Huancayo</span>
                  </div>
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <Badge variant="secondary" className="text-sm px-4 py-2">
                  Solo aplica 1 vez por DNI
                </Badge>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-lg">Incluye:</h4>
                  <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                    <li>Acceso ilimitado 24/7</li>
                    <li>Todas las clases grupales</li>
                    <li>Videos exclusivos de rutinas</li>
                    <li>Descuentos en GYM Shop</li>
                  </ul>
                </div>

                <div className="bg-accent/10 p-4 rounded-lg">
                  <h4 className="font-semibold mb-2">Desbloqueo de Clases Grupales:</h4>
                  <p className="text-sm text-muted-foreground">
                    Baile • Boxeo • Meditación • Alimentación • Ejercicios • Calistenia
                  </p>
                </div>

                <Button 
                  variant="secondary" 
                  className="w-full font-semibold text-lg"
                  onClick={() => navigate('/planes')}
                >
                  Ver Más Detalles
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-12">
          <h3 className="text-3xl font-bold mb-4">¿Listo para Aprovechar Estas Ofertas?</h3>
          <p className="text-lg text-muted-foreground mb-6">
            Únete ahora y comienza tu transformación con precios especiales
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-xl px-12 py-7 font-bold"
            onClick={() => navigate('/unete')}
          >
            Registrarme Ahora
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Ofertas;
