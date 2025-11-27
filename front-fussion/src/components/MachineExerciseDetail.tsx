import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Play, MessageCircle, Check } from "lucide-react";
import { toast } from "sonner";

interface Exercise {
  name: string;
  sets: number;
  reps: string;
  points: number;
  videoUrl: string;
  tips: string[];
}

interface MachineExerciseDetailProps {
  machineName: string;
  category: string;
  exercises: Exercise[];
  onComplete: () => void;
  onBack: () => void;
}

const MachineExerciseDetail = ({ 
  machineName, 
  category, 
  exercises,
  onComplete,
  onBack 
}: MachineExerciseDetailProps) => {
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [showChatbot, setShowChatbot] = useState<number | null>(null);

  const handleCompleteExercise = (index: number) => {
    if (!completedExercises.includes(index)) {
      setCompletedExercises([...completedExercises, index]);
      toast.success(`¡+${exercises[index].points} puntos GYM! 💪`);
    }
  };

  const totalPoints = exercises.reduce((sum, ex) => sum + ex.points, 0);
  const earnedPoints = completedExercises.reduce((sum, idx) => sum + exercises[idx].points, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={onBack}>← Volver</Button>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {earnedPoints} / {totalPoints} puntos
        </Badge>
      </div>

      <Card className="border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="text-3xl">{machineName}</CardTitle>
          <CardDescription className="text-lg">{category}</CardDescription>
        </CardHeader>
      </Card>

      <div className="space-y-4">
        {exercises.map((exercise, index) => (
          <Card key={index} className={`border-2 ${completedExercises.includes(index) ? 'border-accent bg-accent/5' : 'border-muted'}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{exercise.name}</CardTitle>
                  <CardDescription>
                    {exercise.sets} series × {exercise.reps} repeticiones
                  </CardDescription>
                </div>
                <Badge variant="secondary">+{exercise.points} pts</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Video Player */}
              <div className="w-full aspect-video bg-muted rounded-lg flex items-center justify-center">
                <Play className="h-16 w-16 text-muted-foreground" />
              </div>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowChatbot(showChatbot === index ? null : index)}
                  className="flex-1"
                >
                  <AlertCircle className="h-4 w-4 mr-2" />
                  ¿No entendiste?
                </Button>

                {completedExercises.includes(index) ? (
                  <Button variant="secondary" size="sm" className="flex-1" disabled>
                    <Check className="h-4 w-4 mr-2" />
                    Completado
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleCompleteExercise(index)}
                    className="flex-1"
                  >
                    Marcar como Completado
                  </Button>
                )}
              </div>

              {/* Chatbot */}
              {showChatbot === index && (
                <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Asistente de {machineName}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <p className="font-semibold">💪 Consejos para este ejercicio:</p>
                      {exercise.tips.map((tip, tipIndex) => (
                        <p key={tipIndex} className="text-sm">• {tip}</p>
                      ))}
                    </div>
                    
                    <div className="bg-background/50 p-3 rounded-lg">
                      <p className="text-sm font-semibold mb-2">📸 Posición correcta:</p>
                      <div className="w-full h-32 bg-muted rounded flex items-center justify-center">
                        <span className="text-xs text-muted-foreground">Imagen de referencia</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {completedExercises.length === exercises.length && (
        <Button
          variant="secondary"
          size="lg"
          className="w-full text-xl font-bold py-8"
          onClick={onComplete}
        >
          🎉 ¡Completar Rutina y Reclamar {totalPoints} Puntos!
        </Button>
      )}
    </div>
  );
};

export default MachineExerciseDetail;
