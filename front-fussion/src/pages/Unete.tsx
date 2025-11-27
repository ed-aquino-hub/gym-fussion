import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Flame, UserPlus, LogIn } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Validation schema for registration
const registrationSchema = z.object({
  username: z.string()
    .trim()
    .min(3, "El nombre de usuario debe tener al menos 3 caracteres")
    .max(50, "El nombre de usuario no puede exceder 50 caracteres")
    .regex(/^[a-zA-Z0-9_]+$/, "Solo letras, números y guiones bajos permitidos"),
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
  phone: z.string()
    .trim()
    .length(9, "El teléfono debe tener exactamente 9 dígitos")
    .regex(/^\d{9}$/, "El teléfono debe contener solo números"),
  age: z.string()
    .refine((val) => {
      const age = parseInt(val);
      return !isNaN(age) && age >= 10 && age <= 100;
    }, "La edad debe estar entre 10 y 100 años"),
  medicalConditions: z.string()
    .max(1000, "La descripción de condiciones médicas no puede exceder 1000 caracteres")
    .optional()
});

const Unete = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    dni: "",
    email: "",
    password: "",
    phone: "",
    age: "",
    medicalConditions: ""
  });

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Validate all inputs using zod schema
      const validationResult = registrationSchema.safeParse(formData);
      
      if (!validationResult.success) {
        const firstError = validationResult.error.errors[0];
        toast.error(firstError.message);
        setIsLoading(false);
        return;
      }

      const validatedData = validationResult.data;

      // Register user in Supabase Auth with validated data
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: validatedData.email,
        password: validatedData.password,
        options: {
          data: {
            username: validatedData.username,
            dni: validatedData.dni,
            phone: validatedData.phone,
            age: parseInt(validatedData.age)
          },
          emailRedirectTo: `${window.location.origin}/`
        }
      });

      if (authError) {
        if (authError.message.includes('already registered')) {
          toast.error("Este correo ya está registrado. Intenta iniciar sesión.");
        } else {
          toast.error(authError.message);
        }
        setIsLoading(false);
        return;
      }

      if (authData.user) {
        // Esperar un momento para que el trigger de la base de datos cree el perfil
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Update profile with additional validated information
        const { error: profileError } = await supabase
          .from('profiles')
          .update({
            medical_conditions: validatedData.medicalConditions || null
          })
          .eq('id', authData.user.id);

        if (profileError) {
          console.error("Error updating profile:", profileError);
        }

        toast.success(`¡HOLA ${validatedData.username.toUpperCase()}! ESTÁS PREPARADO PARA SER DE LA FAMILIA. ADQUIERE TU PLAN PARA TENER LA OPCIÓN DE QR 💪🔥`, {
          duration: 5000,
        });
        
        // El usuario ya está autenticado automáticamente después del signUp
        setTimeout(() => {
          navigate('/planes');
        }, 2000);
      }
    } catch (error: any) {
      console.error("Error en registro:", error);
      toast.error("Error al registrarse. Por favor intenta nuevamente.");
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

      const { data, error } = await supabase.auth.signInWithPassword({
        email: formData.email,
        password: formData.password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          toast.error("Correo o contraseña incorrectos. Verifica tus datos.");
        } else {
          toast.error(error.message);
        }
        setIsLoading(false);
        return;
      }

      if (data.user) {
        // Obtener el perfil para el saludo personalizado
        const { data: profileData } = await supabase
          .from('profiles')
          .select('username')
          .eq('id', data.user.id)
          .maybeSingle();

        const username = profileData?.username || 'Guerrero';
        toast.success(`¡Bienvenido de nuevo, ${username.toUpperCase()}! 💪🔥`);
        navigate('/perfil');
      }
    } catch (error: any) {
      console.error("Error en inicio de sesión:", error);
      toast.error("Error al iniciar sesión. Por favor intenta nuevamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Flame className="h-16 w-16 text-primary mx-auto mb-4 animate-dragon-float" />
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Únete a Fussion Gym
            </h1>
            <p className="text-muted-foreground text-lg">
              Comienza tu transformación hoy
            </p>
          </div>

          {/* Auth Tabs */}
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

                {/* Sign Up Form */}
                <TabsContent value="signup">
                  <CardTitle className="text-2xl mb-2">Crear Cuenta</CardTitle>
                  <CardDescription className="mb-6">
                    Completa el formulario para unirte a nuestra comunidad
                  </CardDescription>
                  
                  <form onSubmit={handleSignUp} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="username">Nombre de Usuario *</Label>
                        <Input
                          id="username"
                          value={formData.username}
                          onChange={(e) => setFormData({...formData, username: e.target.value})}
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
                        <Label htmlFor="phone">Número Telefónico *</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="999999999"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="age">Edad *</Label>
                        <Input
                          id="age"
                          type="number"
                          value={formData.age}
                          onChange={(e) => setFormData({...formData, age: e.target.value})}
                          placeholder="18"
                          min="10"
                          max="100"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="medical">¿Tienes alguna enfermedad o condición médica?</Label>
                      <Textarea
                        id="medical"
                        value={formData.medicalConditions}
                        onChange={(e) => setFormData({...formData, medicalConditions: e.target.value})}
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

                {/* Sign In Form */}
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
