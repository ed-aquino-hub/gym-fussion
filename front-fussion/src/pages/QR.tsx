import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Scan, Dumbbell, ClipboardList, Heart, Star, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";
import QRScanner from "@/components/QRScanner";
import MachineExerciseDetail from "@/components/MachineExerciseDetail";
import RoutineDetail from "@/components/RoutineDetail";

type ViewMode = 'main' | 'machine-detail' | 'routine-detail';

interface MachineData {
  name: string;
  category: string;
  exercises: any[];
}

interface RoutineData {
  id: string;
  name: string;
  description: string;
  duration: string;
  totalDays: number;
  requiredAge: number;
  dailyTasks: any[];
}

const QR = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [userMembership, setUserMembership] = useState<any>(null);
  const [qrCodes, setQrCodes] = useState<any[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('main');
  const [selectedMachine, setSelectedMachine] = useState<MachineData | null>(null);
  const [selectedRoutine, setSelectedRoutine] = useState<RoutineData | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    checkAccess();
  }, []);

  const checkAccess = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      toast.error("Debes iniciar sesión primero");
      navigate('/unete');
      return;
    }

    setUser(session.user);
    fetchMembershipAndQRs(session.user.id);
  };

  const fetchMembershipAndQRs = async (userId: string) => {
    // Check membership
    const { data: membershipData } = await supabase
      .from('user_memberships')
      .select('*, memberships(*)')
      .eq('user_id', userId)
      .eq('status', 'active')
      .maybeSingle();

    if (!membershipData) {
      toast.error("Necesitas una membresía activa para acceder a esta sección");
      navigate('/planes');
      return;
    }

    setUserMembership(membershipData);

    // Fetch QR codes
    const { data: qrData } = await supabase
      .from('qr_codes')
      .select('*')
      .order('created_at', { ascending: false });

    setQrCodes(qrData || []);

    // Fetch favorites
    const { data: favData } = await supabase
      .from('user_qr_favorites')
      .select('qr_id')
      .eq('user_id', userId);

    setFavorites(favData?.map(f => f.qr_id) || []);

    // Fetch user profile for age
    const { data: profileData } = await supabase
      .from('profiles')
      .select('age')
      .eq('id', userId)
      .maybeSingle();

    if (profileData) {
      setUser({ ...user, age: profileData.age });
    }
  };

  const handleScanQR = (data: string) => {
    setShowScanner(false);
    toast.success("¡QR escaneado exitosamente! +50 puntos GYM", { duration: 3000 });
  };

  const toggleFavorite = async (qrId: string) => {
    if (!user) return;

    if (favorites.includes(qrId)) {
      await supabase
        .from('user_qr_favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('qr_id', qrId);
      setFavorites(favorites.filter(f => f !== qrId));
      toast.success("Eliminado de favoritos");
    } else {
      await supabase
        .from('user_qr_favorites')
        .insert({ user_id: user.id, qr_id: qrId });
      setFavorites([...favorites, qrId]);
      toast.success("Añadido a favoritos ⭐");
    }
  };

  const machineCategories = [
    {
      name: "Máquinas de Brazos",
      category: "Brazos",
      exercises: [
        { name: "Curl de Bíceps", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Mantén los codos pegados al cuerpo", "Controla el movimiento en ambas direcciones", "No uses impulso, solo fuerza muscular"] },
        { name: "Press Francés", sets: 3, reps: "10-12", points: 30, videoUrl: "", tips: ["Mantén los codos fijos y apuntando al techo", "Baja lentamente hasta sentir el estiramiento", "Exhala al subir, inhala al bajar"] },
        { name: "Extensión de Tríceps", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Mantén la espalda recta", "Enfoca la tensión en el tríceps", "No balancees el cuerpo"] },
      ]
    },
    {
      name: "Máquinas de Piernas",
      category: "Piernas",
      exercises: [
        { name: "Press de Piernas", sets: 4, reps: "10-12", points: 30, videoUrl: "", tips: ["Coloca los pies al ancho de hombros", "No bloquees las rodillas completamente", "Baja hasta que tus muslos estén paralelos al suelo"] },
        { name: "Extensión de Cuádriceps", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Ajusta el respaldo correctamente", "Extiende completamente pero sin bloquear", "Controla el descenso"] },
        { name: "Curl Femoral", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Mantén las caderas pegadas al banco", "Contrae los femorales en la parte superior", "Movimiento controlado"] },
      ]
    },
    {
      name: "Máquinas de Espalda",
      category: "Espalda",
      exercises: [
        { name: "Remo en Máquina", sets: 4, reps: "10-12", points: 30, videoUrl: "", tips: ["Mantén el pecho elevado", "Aprieta los omóplatos al final", "No uses impulso del cuerpo"] },
        { name: "Jalón al Pecho", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Agarre amplio para dorsales", "Lleva la barra hasta el pecho", "Controla la subida"] },
        { name: "Pullover", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Mantén los codos ligeramente flexionados", "Siente el estiramiento en el dorsal", "Movimiento en arco controlado"] },
      ]
    },
    {
      name: "Máquinas de Pecho",
      category: "Pecho",
      exercises: [
        { name: "Press de Pecho", sets: 4, reps: "10-12", points: 30, videoUrl: "", tips: ["Mantén los omóplatos juntos", "Baja hasta sentir estiramiento", "Empuja con fuerza controlada"] },
        { name: "Aperturas en Máquina", sets: 3, reps: "12-15", points: 30, videoUrl: "", tips: ["Mantén una ligera flexión de codos", "Abre hasta sentir estiramiento pectoral", "Aprieta el pecho al cerrar"] },
        { name: "Press Inclinado", sets: 3, reps: "10-12", points: 30, videoUrl: "", tips: ["Enfoca el trabajo en pecho superior", "Mantén la espalda bien apoyada", "Controla todo el recorrido"] },
      ]
    }
  ];

  const routinesList = [
    {
      id: "alimentacion",
      name: "Rutina de Alimentación",
      description: "Plan nutricional completo para complementar tu entrenamiento",
      duration: "30 días",
      totalDays: 30,
      requiredAge: 16,
      dailyTasks: Array.from({ length: 30 }, (_, i) => ({
        day: i + 1,
        title: `Menú Día ${i + 1}`,
        description: "Plan de comidas balanceado con macros calculados",
        points: 200,
        videoUrl: ""
      }))
    },
    {
      id: "calistenia",
      name: "Rutina de Calistenia",
      description: "Entrenamiento con peso corporal para fuerza y control",
      duration: "6 meses",
      totalDays: 180,
      requiredAge: 18,
      dailyTasks: Array.from({ length: 180 }, (_, i) => ({
        day: i + 1,
        title: `Entrenamiento Día ${i + 1}`,
        description: "Ejercicios de calistenia progresivos",
        points: 200,
        videoUrl: ""
      }))
    },
    {
      id: "brazos-extremos",
      name: "Rutina de Brazos Extremos",
      description: "Entrenamiento intensivo para desarrollo máximo de brazos",
      duration: "6 meses",
      totalDays: 180,
      requiredAge: 20,
      dailyTasks: Array.from({ length: 180 }, (_, i) => ({
        day: i + 1,
        title: `Sesión Extrema ${i + 1}`,
        description: "Entrenamiento de alta intensidad para brazos",
        points: 200,
        videoUrl: ""
      }))
    }
  ];

  const handleViewMachineRoutine = (machine: typeof machineCategories[0]) => {
    const confirmMessage = `📱 Escanea la Máquina para Seguimiento Inteligente\n\n¡Hola atleta! 💪 Para brindarte la mejor experiencia y hacer seguimiento preciso de tu progreso, es fundamental escanear el código QR ubicado en cada máquina.\n\n✨ ¿Por qué es importante?\n\n• Las máquinas cuentan con sensores inteligentes\n• Registran automáticamente cada repetición y serie\n• Validamos tu esfuerzo y progreso en tiempo real\n• ¡Ganas puntos GYM por cada ejercicio completado! 🏆\n• Sin escanear el QR, no podremos contabilizar tu increíble avance 📊`;
    
    if (window.confirm(confirmMessage + "\n\n¿Entendido?")) {
      setSelectedMachine(machine);
      setViewMode('machine-detail');
    }
  };

  const handleViewRoutine = (routine: typeof routinesList[0]) => {
    if (user && user.age < routine.requiredAge) {
      setSelectedRoutine({
        ...routine,
        dailyTasks: routine.dailyTasks
      });
      setViewMode('routine-detail');
      return;
    }

    const confirmMessage = `📱 Escanea el QR de la Rutina para Activarla\n\n¡Hola guerrero! 💪 Para comenzar esta rutina y recibir tu plan personalizado, necesitas escanear el código QR ubicado en las áreas especiales del gimnasio.\n\n✨ ¿Por qué es importante?\n\n• Activa tu plan personalizado día a día\n• Registra automáticamente tu progreso\n• Desbloquea recompensas exclusivas por nivel\n• ¡Acumula puntos GYM por cada día completado! 🏆\n• El sistema detecta si no completas tu rutina diaria ⚠️`;
    
    if (window.confirm(confirmMessage + "\n\n¿Entendido? ¡Vamos a por ello!")) {
      setSelectedRoutine({
        ...routine,
        dailyTasks: routine.dailyTasks
      });
      setViewMode('routine-detail');
    }
  };

  const handleCompleteMachine = () => {
    toast.success("¡Rutina de máquina completada! Revisa tu perfil para ver tu progreso 🎉");
    setViewMode('main');
    setSelectedMachine(null);
  };

  const handleStartRoutine = async () => {
    if (!user || !selectedRoutine) return;

    await supabase
      .from('user_routines')
      .insert({
        user_id: user.id,
        qr_id: selectedRoutine.id,
        status: 'active',
        current_level: 1
      });

    toast.success("¡Rutina iniciada! Ahora aparecerá en tu perfil 🚀");
    setViewMode('main');
    setSelectedRoutine(null);
  };

  if (viewMode === 'machine-detail' && selectedMachine) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <MachineExerciseDetail
            machineName={selectedMachine.name}
            category={selectedMachine.category}
            exercises={selectedMachine.exercises}
            onComplete={handleCompleteMachine}
            onBack={() => {
              setViewMode('main');
              setSelectedMachine(null);
            }}
          />
        </div>
      </div>
    );
  }

  if (viewMode === 'routine-detail' && selectedRoutine) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12">
          <RoutineDetail
            routineName={selectedRoutine.name}
            description={selectedRoutine.description}
            duration={selectedRoutine.duration}
            totalDays={selectedRoutine.totalDays}
            requiredAge={selectedRoutine.requiredAge}
            userAge={user?.age || 0}
            dailyTasks={selectedRoutine.dailyTasks}
            onStartRoutine={handleStartRoutine}
            onBack={() => {
              setViewMode('main');
              setSelectedRoutine(null);
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {showScanner && (
        <QRScanner
          onScan={handleScanQR}
          onClose={() => setShowScanner(false)}
        />
      )}
      
      <div className="container mx-auto px-4 py-12">
        {/* Welcome Message */}
        <Card className="mb-8 bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 border-2 border-accent glow-gold">
          <CardContent className="py-8 text-center">
            <h2 className="text-3xl font-bold mb-2">🎉 ¡FELICIDADES, TU QR YA ESTÁ LISTO!</h2>
            <p className="text-xl text-muted-foreground">
              Ahora puedes acceder a todas las áreas del gimnasio
            </p>
          </CardContent>
        </Card>

        {/* Header */}
        <div className="text-center mb-8">
          <QrCode className="h-16 w-16 text-primary mx-auto mb-4 animate-dragon-float" />
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Sistema QR Fussion Gym
          </h1>
        </div>

        {/* User QR Code */}
        <Card className="mb-6 dragon-pattern border-2 border-primary/20 glow-red">
          <CardHeader>
            <CardTitle className="text-2xl">Tu Código QR de Acceso</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center space-y-4">
            <div className="w-64 h-64 bg-white rounded-lg flex items-center justify-center shadow-lg">
              <QrCode className="h-48 w-48 text-primary" />
            </div>
            
            <div className="text-center space-y-2">
              <Badge variant="secondary" className="text-lg px-6 py-2">
                Plan: {userMembership?.memberships?.name || 'Membresía'}
              </Badge>
              <Badge variant="outline" className="text-lg px-6 py-2 ml-2">
                QR Personal
              </Badge>
            </div>

            <Alert className="bg-gradient-to-r from-primary/10 to-accent/10">
              <AlertCircle className="h-5 w-5" />
              <AlertDescription className="text-base">
                <strong>¡Importante hermano/hermana!</strong> 💪 Este QR es tu pase al templo del hierro. 
                Escanéalo en el molinete al entrar y salir del gym. ¡Es tu identificación de guerrero/guerrera! 
                Mantén tu QR activo y listo para la acción. 🔥
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>

        {/* Scan QR and Points Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <Card className="border-2 border-accent/20 glow-gold">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Scan className="h-6 w-6" />
                Escanear QR
              </CardTitle>
              <CardDescription>
                Escanea QR de máquinas o rutinas
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                variant="secondary" 
                size="lg" 
                className="w-full text-lg font-bold py-6"
                onClick={() => setShowScanner(true)}
              >
                <Scan className="h-6 w-6 mr-2" />
                Abrir Escáner
              </Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-secondary/20 glow-red">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Star className="h-6 w-6 text-accent" />
                Puntos GYM
              </CardTitle>
              <CardDescription>
                Tu progreso y recompensas
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <div className="text-center">
                <p className="text-5xl font-bold text-accent mb-2">0</p>
                <p className="text-muted-foreground">Puntos acumulados</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Machine QRs Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <Dumbbell className="h-6 w-6 text-primary" />
              QR de Máquinas
            </CardTitle>
            <CardDescription className="text-base">
              Si no puedes escanear los QR, accede a las rutinas desde aquí
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gradient-to-r from-yellow-500/20 to-primary/20 p-4 rounded-lg border-2 border-yellow-500/50">
              <p className="text-center font-bold text-lg mb-1">🟨🟥 QR DE MÁQUINA</p>
              <p className="text-sm text-center">
                Identificados con cuadro amarillo/rojo en el gimnasio
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {machineCategories.map((machine, index) => (
                <Card key={index} className="bg-muted/20 hover:bg-muted/40 transition-all hover:scale-105 cursor-pointer border-2 border-yellow-500/30">
                  <CardHeader>
                    <CardTitle className="text-lg">{machine.name}</CardTitle>
                    <CardDescription>{machine.exercises.length} ejercicios disponibles</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="secondary"
                      className="w-full"
                      onClick={() => handleViewMachineRoutine(machine)}
                    >
                      Ver Rutinas
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Routine QRs Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-2xl flex items-center gap-2">
              <ClipboardList className="h-6 w-6 text-primary" />
              QR de Rutinas
            </CardTitle>
            <CardDescription className="text-base">
              Rutinas especiales para tu desarrollo completo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert className="bg-gradient-to-r from-blue-500/10 to-primary/10 border-blue-500/50">
              <AlertCircle className="h-5 w-5" />
              <AlertDescription>
                <strong>¡Hey campeón/campeona!</strong> 💪 Todos estos QR están ubicados en diferentes zonas del gym. 
                Si no sabes dónde encontrarlos, pregunta a cualquier encargado del equipo. 
                ¡Estamos aquí para ayudarte en tu viaje fitness! 🔥
              </AlertDescription>
            </Alert>

            <div className="bg-gradient-to-r from-blue-500/20 to-primary/20 p-4 rounded-lg border-2 border-blue-500/50 mb-4">
              <p className="text-center font-bold text-lg mb-1">🟦🟥 QR DE RUTINAS</p>
              <p className="text-sm text-center">
                Identificados con cuadro azul/rojo en áreas especiales
              </p>
            </div>

            <div className="space-y-4">
              {routinesList.map((routine) => (
                <Card key={routine.id} className="bg-muted/20 hover:bg-muted/40 transition-all border-2 border-blue-500/30">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{routine.name}</CardTitle>
                        <CardDescription className="text-base mb-3">
                          {routine.description}
                        </CardDescription>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">Edad mínima: {routine.requiredAge}+</Badge>
                          <Badge variant="secondary">Duración: {routine.duration}</Badge>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleFavorite(routine.id)}
                      >
                        <Heart
                          className={`h-5 w-5 ${favorites.includes(routine.id) ? 'fill-primary text-primary' : ''}`}
                        />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Button
                      variant="secondary"
                      className="w-full"
                      onClick={() => handleViewRoutine(routine)}
                    >
                      Ver Rutina Completa
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mt-8 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10">
          <CardHeader>
            <CardTitle>¿Cómo Funciona el Sistema de Puntos?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <Badge variant="secondary">+100</Badge>
              <p>Completa una rutina de máquina</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="secondary">+200</Badge>
              <p>Completa una rutina especial o de alimentación</p>
            </div>
            <div className="flex items-start gap-3">
              <Badge variant="destructive">-200</Badge>
              <p>Si no completas tu rutina del día (pierdes 1 nivel)</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QR;
