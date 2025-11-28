import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import apiClient from "@/services/api";
import { toast } from "sonner";
import { useSession } from "@/context/SessionContext";
import { Flame, UserPlus, LogIn } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Validation schema for registration
const registrationSchema = z.object({
  nombre_completo: z.string()
    .trim()
    .min(3, "El nombre de usuario debe tener al menos 3 caracteres")
    .max(50, "El nombre de usuario no puede exceder 50 caracteres"),
  dni: z.string()
    .trim()
    .length(8, "El DNI debe tener exactamente 8 dígitos")
    .regex(/^\d{8}$/, "El DNI debe contener solo números"),
  email: z.string()
    .trim()
    .email("Correo electrónico inválido")
    .max(255, "El correo no puede exceder 255 caracteres"),
  password: z.string()
    .min(6, "La contraseña debe tener al menos 6 caracteres")
    .max(100, "La contraseña no puede exceder 100 caracteres"),
  telefono: z.string()
    .trim()
    .length(9, "El teléfono debe tener exactamente 9 dígitos")
    .regex(/^\d{9}$/, "El teléfono debe contener solo números"),
  edad: z.string()
    .refine((val) => {
      const age = parseInt(val);
      return !isNaN(age) && age >= 10 && age <= 100;
    }, "La edad debe estar entre 10 y 100 años"),
  condiciones_medicas: z.string()
    .max(1000, "La descripción de condiciones médicas no puede exceder 1000 caracteres")
    .optional()
});

interface ApiError {
  response?: {
    data?: {
      message?: string;
    };
    status?: number;
  };
  message?: string;
}

const Unete = () => {
  const navigate = useNavigate();
  const { login } = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    nombre_completo: "",
    dni: "",
    email: "",
    password: "",
    telefono: "",
    edad: "",
    condiciones_medicas: ""
  });

const handleSignUp = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    const validationResult = registrationSchema.safeParse(formData);
    
    if (!validationResult.success) {
      const firstError = validationResult.error.errors[0];
      toast.error(firstError.message);
      setIsLoading(false);
      return;
    }

    const validatedData = validationResult.data;

    const response = await apiClient.post('/auth/register', {
      ...validatedData,
      edad: parseInt(validatedData.edad),
    });

    console.log('✅ Respuesta completa del registro:', response.data);

    if (response.data) {
      toast.success(`¡HOLA ${validatedData.nombre_completo.toUpperCase()}! ESTÁS PREPARADO PARA SER DE LA FAMILIA. ADQUIERE TU PLAN PARA TENER LA OPCIÓN DE QR 💪🔥`, {
        duration: 5000,
      });

      // ✅ ADAPTADO: Si el registro retorna usuario, hacer login automático
      if (response.data.user) {
        const temporaryToken = 'temp-token-' + Date.now();
        login(temporaryToken, response.data.user);
        
        if (response.data.user.rol === 'Administrador') {
          setTimeout(() => navigate('/dashboard'), 2000);
        } else {
          setTimeout(() => navigate('/perfil'), 2000);
        }
      } else {
        // Si no hay auto-login, recarga para cambiar a pestaña de login
        setTimeout(() => {
          window.location.reload();
        }, 2000);
      }
    }
  } catch (error: unknown) {
    console.error("Error en registro:", error);
    const apiError = error as ApiError;
    if (apiError.response?.data?.message) {
      toast.error(apiError.response.data.message);
    } else {
      toast.error("Error al registrarse. Por favor intenta nuevamente.");
    }
  } finally {
    setIsLoading(false);
  }
};

const handleSignIn = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    if (!formData.email || !formData.password) {
      toast.error("Por favor ingresa tu correo y contraseña");
      setIsLoading(false);
      return;
    }

    console.log('🔐 Intentando login con:', { email: formData.email });
    
    const response = await apiClient.post('/auth/login', {
      email: formData.email,
      password: formData.password,
    });

    console.log('✅ Respuesta completa del login:', response);
    console.log('🔑 Token recibido:', response.data?.token);
    console.log('👤 Usuario recibido:', response.data?.user);
    console.log('📦 Datos completos:', response.data); // ← Ver qué viene realmente

    // ✅ ADAPTADO: Verificar si hay usuario en la respuesta, aunque no haya token
    if (response.data && response.data.user) {
      console.log('🚀 Login exitoso (sin token), redirigiendo...');
      
      // Si no hay token, usar un token temporal o solo guardar el usuario
      const temporaryToken = 'temp-token-' + Date.now(); // Token temporal
      login(temporaryToken, response.data.user);
      
      const user = response.data.user; 
      const username = user?.nombre_completo || 'Guerrero';
      toast.success(`¡Bienvenido de nuevo, ${username.toUpperCase()}! 💪🔥`);
      
      console.log('🎯 Rol del usuario:', user.rol);
      
      if (user.rol === 'Administrador') {
        console.log('➡️ Redirigiendo a dashboard');
        navigate('/dashboard');
      } else {
        console.log('➡️ Redirigiendo a perfil');
        navigate('/perfil');
      }
    } else {
      console.log('❌ No se recibió usuario en la respuesta');
      toast.error("Error: No se recibieron datos del usuario.");
    }
  } catch (error: unknown) {
    console.error("❌ Error completo en inicio de sesión:", error);
    const apiError = error as ApiError;
    console.log('📊 Detalles del error:', {
      status: apiError.response?.status,
      data: apiError.response?.data,
      message: apiError.message
    });
    
    if (apiError.response && apiError.response.status === 401) {
      toast.error("Correo o contraseña incorrectos. Verifica tus datos.");
    } else {
      toast.error("Error al iniciar sesión. Por favor intenta nuevamente.");
    }
  } finally {
    setIsLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <Flame className="h-16 w-16 text-primary mx-auto mb-4 animate-dragon-float" />
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Únete a Fussion Gym
            </h1>
            <p className="text-muted-foreground text-lg">
              Comienza tu transformación hoy
            </p>
          </div>

          <Card className="dragon-pattern border-2 border-primary/20">
            <CardHeader>
              <Tabs defaultValue="signup" className="w-full">
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="signup" className="gap-2">
                    <UserPlus className="h-4 w-4" />
                    Registrarse
                  </TabsTrigger>
                  <TabsTrigger value="signin" className="gap-2">
                    <LogIn className="h-4 w-4" />
                    Iniciar Sesión
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="signup">
                  <CardTitle className="text-2xl mb-2">Crear Cuenta</CardTitle>
                  <CardDescription className="mb-6">
                    Completa el formulario para unirte a nuestra comunidad
                  </CardDescription>
                  
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="nombre_completo">Nombre de Usuario *</Label>
                        <Input
                          id="nombre_completo"
                          value={formData.nombre_completo}
                          onChange={(e) => setFormData({...formData, nombre_completo: e.target.value})}
                          placeholder="usuario123"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dni">DNI *</Label>
                        <Input
                          id="dni"
                          value={formData.dni}
                          onChange={(e) => setFormData({...formData, dni: e.target.value})}
                          placeholder="12345678"
                          maxLength={8}
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Correo Electrónico *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Contraseña *</Label>
                      <Input
                        id="password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        placeholder="Mínimo 6 caracteres"
                        minLength={6}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="telefono">Número Telefónico *</Label>
                        <Input
                          id="telefono"
                          value={formData.telefono}
                          onChange={(e) => setFormData({...formData, telefono: e.target.value})}
                          placeholder="999999999"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="edad">Edad *</Label>
                        <Input
                          id="edad"
                          type="number"
                          value={formData.edad}
                          onChange={(e) => setFormData({...formData, edad: e.target.value})}
                          placeholder="18"
                          min="10"
                          max="100"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="condiciones_medicas">¿Tienes alguna enfermedad o condición médica?</Label>
                      <Textarea
                        id="condiciones_medicas"
                        value={formData.condiciones_medicas}
                        onChange={(e) => setFormData({...formData, condiciones_medicas: e.target.value})}
                        placeholder="Opcional: Describe cualquier condición médica relevante"
                        rows={3}
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="secondary" 
                      className="w-full text-lg font-bold"
                      disabled={isLoading}
                    >
                      {isLoading ? "Registrando..." : "Registrarme"}
                    </Button>
                  </form>
                </TabsContent>

                <TabsContent value="signin">
                  <CardTitle className="text-2xl mb-2">Iniciar Sesión</CardTitle>
                  <CardDescription className="mb-6">
                    Ingresa tus credenciales para acceder
                  </CardDescription>

                  <form onSubmit={handleSignIn} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="signin-email">Correo Electrónico</Label>
                      <Input
                        id="signin-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        placeholder="tu@email.com"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="signin-password">Contraseña</Label>
                      <Input
                        id="signin-password"
                        type="password"
                        value={formData.password}
                        onChange={(e) => setFormData({...formData, password: e.target.value})}
                        placeholder="Tu contraseña"
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="secondary" 
                      className="w-full text-lg font-bold"
                      disabled={isLoading}
                    >
                      {isLoading ? "Iniciando..." : "Iniciar Sesión"}
                    </Button>
                  </form>
                </TabsContent>
              </Tabs>
            </CardHeader>
          </Card>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Al registrarte, aceptas recibir notificaciones sobre tu membresía por WhatsApp y correo electrónico
          </p>
        </div>
      </div>
    </div>
  );
};

export default Unete;