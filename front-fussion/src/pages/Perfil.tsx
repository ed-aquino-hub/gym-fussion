import { useState, useEffect } from "react";
import { useSession } from "@/context/SessionContext";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, QrCode, Calendar, Award } from "lucide-react";
import { toast } from "sonner";

const Perfil = () => {
  const { user, logout } = useSession();
  const navigate = useNavigate();
  const [qrUrl, setQrUrl] = useState("");

  useEffect(() => {
    if (!user) {
      navigate('/unete');
      return;
    }

    // Generar QR con el ID del usuario para que el admin pueda escanearlo
    if (user.id) {
      const qrData = JSON.stringify({
        userId: user.id,
        tipo: 'asistencia'
      });
      // Puedes usar una librería como qrcode.react o generar la URL de un servicio
      setQrUrl(`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`);
    }
  }, [user, navigate]);

  const handleLogout = () => {
    logout();
    toast.success("Sesión cerrada correctamente");
    navigate('/');
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header del Perfil */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
              {user.nombre_completo.charAt(0)}
            </div>
            <h1 className="text-3xl font-bold mb-2">{user.nombre_completo}</h1>
            <p className="text-muted-foreground">{user.email}</p>
            <Badge variant="secondary" className="mt-2">
              {user.rol}
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Sección izquierda: Stats y QR */}
            <div className="space-y-6">
              {/* Stats Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-5 w-5" />
                    Tu Progreso
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Nivel</span>
                    <Badge variant="default" className="text-lg">
                      {user.nivel}
                    </Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Puntos GYM</span>
                    <Badge variant="secondary" className="text-lg">
                      {user.puntos}
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              {/* QR Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <QrCode className="h-5 w-5" />
                    TU Código QR
                  </CardTitle>
                  <CardDescription>
                    Muestra este código al administrador para registrar tu asistencia
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col items-center">
                  {qrUrl && (
                    <img 
                      src={qrUrl} 
                      alt="Código QR de asistencia" 
                      className="w-48 h-48 border rounded-lg"
                    />
                  )}
                  <p className="text-sm text-muted-foreground mt-4 text-center">
                    Escanea este QR al ingresar al gimnasio
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Sección derecha: Rutinas y Acciones */}
            <div className="space-y-6">
              {/* Rutinas Activas */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Rutinas Activas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">
                      No tienes rutinas activas. ¡Escanea un QR para comenzar!
                    </p>
                    <Button variant="outline">
                      Ver Ejercicios Disponibles
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Acciones Rápidas */}
              <Card>
                <CardHeader>
                  <CardTitle>Acciones Rápidas</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Award className="h-4 w-4 mr-2" />
                    Canjear Premios
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="h-4 w-4 mr-2" />
                    Historial de Asistencias
                  </Button>
                  <Button 
                    variant="destructive" 
                    className="w-full justify-start"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Cerrar Sesión
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;