import Navigation from "@/components/Navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Instagram, Youtube, Phone } from "lucide-react";

const Nosotros = () => {
  const socialLinks = [
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://instagram.com/fussiongym",
      color: "from-purple-500 to-pink-500"
    },
    {
      name: "YouTube",
      icon: Youtube,
      url: "https://youtube.com/@fussiongym",
      color: "from-red-500 to-red-600"
    },
    {
      name: "WhatsApp",
      icon: Phone,
      url: "https://wa.me/51904314919",
      color: "from-green-500 to-green-600"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 dragon-pattern py-12 rounded-2xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Sobre Nosotros
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fussion Gym es más que un gimnasio. Somos una comunidad dedicada a transformar vidas a través del fitness, 
            inspirados en la disciplina y fuerza de la tradición china.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
            <CardContent className="pt-8">
              <h2 className="text-3xl font-bold mb-4 text-primary">Nuestra Misión</h2>
              <p className="text-lg text-foreground leading-relaxed">
                Proporcionar un espacio de entrenamiento de clase mundial donde la tradición se encuentra 
                con la innovación. Nuestro objetivo es ayudar a cada miembro a alcanzar su máximo potencial 
                físico y mental a través de programas personalizados y tecnología de punta.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-accent/10 to-secondary/10 border-accent/20">
            <CardContent className="pt-8">
              <h2 className="text-3xl font-bold mb-4 text-accent">Nuestra Visión</h2>
              <p className="text-lg text-foreground leading-relaxed">
                Ser el gimnasio líder en innovación fitness, reconocido por nuestra única fusión de cultura china 
                y entrenamiento moderno. Buscamos crear una comunidad donde cada logro personal se celebre y cada 
                meta sea alcanzable.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Video Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Conoce Nuestras Instalaciones
          </h2>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-video bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <div className="text-center p-8">
              <Youtube className="h-24 w-24 text-primary mx-auto mb-4 animate-dragon-float" />
              <p className="text-xl text-muted-foreground">
                Visita nuestro canal de YouTube para ver tours virtuales de nuestras instalaciones
              </p>
            </div>
          </div>
        </div>

        {/* Social Media Section */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-8">Síguenos en Redes Sociales</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Card 
                  key={social.name}
                  className="overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer"
                  onClick={() => window.open(social.url, '_blank')}
                >
                  <CardContent className="pt-8 text-center">
                    <div className={`inline-block p-6 rounded-full bg-gradient-to-br ${social.color} mb-4`}>
                      <Icon className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{social.name}</h3>
                    <Button variant="outline" className="mt-4">
                      Visitar
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Contact Section */}
        <div className="text-center bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 rounded-2xl p-12">
          <h3 className="text-3xl font-bold mb-4">¿Tienes Preguntas?</h3>
          <p className="text-lg text-muted-foreground mb-6">
            Contáctanos por WhatsApp y te responderemos de inmediato
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-xl px-12 py-7 font-bold gap-3"
            onClick={() => window.open('https://wa.me/51904314919', '_blank')}
          >
            <Phone className="h-6 w-6" />
            Contactar por WhatsApp
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Nosotros;
