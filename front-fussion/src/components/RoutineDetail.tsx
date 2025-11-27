import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, Target, Trophy, Play } from "lucide-react";
import { toast } from "sonner";

interface DailyTask {
  day: number;
  title: string;
  description: string;
  points: number;
  videoUrl?: string;
}

interface RoutineDetailProps {
  routineName: string;
  description: string;
  duration: string;
  totalDays: number;
  requiredAge: number;
  userAge: number;
  dailyTasks: DailyTask[];
  onStartRoutine: () => void;
  onBack: () => void;
}

const RoutineDetail = ({
  routineName,
  description,
  duration,
  totalDays,
  requiredAge,
  userAge,
  dailyTasks,
  onStartRoutine,
  onBack
}: RoutineDetailProps) => {
  const [showAgeError, setShowAgeError] = useState(userAge < requiredAge);

  if (showAgeError) {
    return (
      <div className="space-y-6">
        <Button variant="outline" onClick={onBack}>← Volver</Button>
        
        <Card className="border-2 border-destructive bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-2xl text-destructive">❌ Edad Insuficiente</CardTitle>
            <CardDescription className="text-lg">
              No puedes acceder a esta rutina todavía
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-background p-6 rounded-lg space-y-3">
              <p className="text-lg">
                <strong>Edad requerida:</strong> {requiredAge}+ años
              </p>
              <p className="text-lg">
                <strong>Tu edad:</strong> {userAge} años
              </p>
            </div>
            <p className="text-muted-foreground">
              Esta rutina está diseñada para personas con {requiredAge} años o más. 
              ¡Sigue entrenando y vuelve cuando alcances la edad requerida! 💪
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const totalPoints = dailyTasks.reduce((sum, task) => sum + task.points, 0);
  const maxLevel = Math.floor(totalDays / 2); // 30 días = nivel 15

  return (
    <div className="space-y-6">
      <Button variant="outline" onClick={onBack}>← Volver</Button>

      {/* Header Card */}
      <Card className="border-2 border-primary/20 dragon-pattern">
        <CardHeader>
          <CardTitle className="text-3xl">{routineName}</CardTitle>
          <CardDescription className="text-lg">{description}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
              <p className="font-bold">{duration}</p>
              <p className="text-sm text-muted-foreground">Duración</p>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <Target className="h-6 w-6 mx-auto mb-2 text-accent" />
              <p className="font-bold">{totalDays} días</p>
              <p className="text-sm text-muted-foreground">Plan completo</p>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <Trophy className="h-6 w-6 mx-auto mb-2 text-secondary" />
              <p className="font-bold">Nivel {maxLevel}</p>
              <p className="text-sm text-muted-foreground">Máximo</p>
            </div>
            <div className="text-center p-4 bg-background/50 rounded-lg">
              <Badge variant="secondary" className="text-lg">
                +{totalPoints} pts
              </Badge>
              <p className="text-sm text-muted-foreground mt-2">Total puntos</p>
            </div>
          </div>

          <Button
            variant="secondary"
            size="lg"
            className="w-full text-xl font-bold py-8"
            onClick={onStartRoutine}
          >
            🚀 Iniciar Rutina
          </Button>
        </CardContent>
      </Card>

      {/* Daily Tasks Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Plan Diario</CardTitle>
          <CardDescription>
            Vista previa de los primeros 7 días de tu rutina
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {dailyTasks.slice(0, 7).map((task) => (
            <Card key={task.day} className="bg-muted/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Día {task.day}: {task.title}</CardTitle>
                  <Badge variant="secondary">+{task.points} pts</Badge>
                </div>
                <CardDescription>{task.description}</CardDescription>
              </CardHeader>
              {task.videoUrl && (
                <CardContent>
                  <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center">
                    <Play className="h-12 w-12 text-muted-foreground" />
                  </div>
                </CardContent>
              )}
            </Card>
          ))}

          {dailyTasks.length > 7 && (
            <p className="text-center text-muted-foreground py-4">
              ... y {dailyTasks.length - 7} días más de entrenamiento intenso
            </p>
          )}
        </CardContent>
      </Card>

      {/* Rewards Info */}
      <Card className="bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10">
        <CardHeader>
          <CardTitle>🏆 Sistema de Recompensas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p>Cada 2 días completados = +1 nivel</p>
          <p>¡Premios exclusivos al alcanzar niveles específicos!</p>
          <p className="text-sm text-muted-foreground">
            ⚠️ Si no completas tu rutina del día, perderás 200 puntos GYM y bajarás 1 nivel
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RoutineDetail;
