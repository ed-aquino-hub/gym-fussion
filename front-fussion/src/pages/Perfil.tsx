import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Trophy, Heart, ShoppingBag, TrendingUp, Award, LogOut, User } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const Perfil = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [userMembership, setUserMembership] = useState<any>(null);
  const [activeRoutines, setActiveRoutines] = useState<any[]>([]);
  const [enrolledClasses, setEnrolledClasses] = useState<any[]>([]);
  const [shopItems, setShopItems] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      toast.error("Debes iniciar sesión primero");
      navigate('/unete');
      return;
    }

    fetchProfileData(session.user.id);
  };

  const fetchProfileData = async (userId: string) => {
    try {
      // Fetch profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      setProfile(profileData);

      // Fetch membership
      const { data: membershipData } = await supabase
        .from('user_memberships')
        .select('*, memberships(*)')
        .eq('user_id', userId)
        .eq('status', 'active')
        .maybeSingle();

      setUserMembership(membershipData);

      // Fetch active routines
      const { data: routinesData } = await supabase
        .from('user_routines')
        .select('*, qr_codes(*)')
        .eq('user_id', userId)
        .eq('status', 'active')
        .order('started_at', { ascending: false });

      setActiveRoutines(routinesData || []);

      // Fetch enrolled classes
      const { data: classesData } = await supabase
        .from('class_enrollments')
        .select('*, group_classes(*)')
        .eq('user_id', userId)
        .eq('status', 'active');

      setEnrolledClasses(classesData || []);

      // Fetch shop items - get top items from different categories
      const { data: shopData } = await supabase
        .from('shop_items')
        .select('*')
        .order('points_cost', { ascending: true })
        .limit(6);

      setShopItems(shopData || []);

    } catch (error) {
      console.error("Error fetching profile data:", error);
      toast.error("Error al cargar datos del perfil");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    toast.success("Sesión cerrada");
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-xl text-muted-foreground">Cargando perfil...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-12 text-center">
          <p className="text-xl text-muted-foreground">Error al cargar perfil</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-12">
        {/* Profile Header */}
        <Card className="mb-8 dragon-pattern border-2 border-primary/20">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <Avatar className="h-32 w-32 border-4 border-primary">
                <AvatarImage src={profile.profile_picture_url} />
                <AvatarFallback className="text-4xl bg-gradient-to-br from-primary to-accent text-white">
                  {profile.username.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 text-center md:text-left">
                <h1 className="text-4xl font-bold mb-2">{profile.username}</h1>
                <p className="text-muted-foreground mb-4">{profile.email}</p>
                
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  <Badge variant="secondary" className="text-lg px-4 py-2">
                    <Trophy className="h-4 w-4 mr-2" />
                    Nivel {profile.level}
                  </Badge>
                  <Badge variant="outline" className="text-lg px-4 py-2 border-accent text-accent">
                    <Award className="h-4 w-4 mr-2" />
                    {profile.gym_points} Puntos GYM
                  </Badge>
                  {userMembership && (
                    <Badge className="text-lg px-4 py-2 bg-gradient-to-r from-primary to-accent">
                      {userMembership.memberships.name}
                    </Badge>
                  )}
                </div>
              </div>

              <Button variant="outline" onClick={handleSignOut} className="gap-2">
                <LogOut className="h-4 w-4" />
                Cerrar Sesión
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Active Routines */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                Rutinas Activas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeRoutines.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No tienes rutinas activas. ¡Escanea un QR para comenzar!
                </p>
              ) : (
                activeRoutines.map((routine) => (
                  <div key={routine.id} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{routine.qr_codes.name}</span>
                      <Badge variant="secondary">
                        {routine.current_level}/{routine.total_levels}
                      </Badge>
                    </div>
                    <Progress value={routine.completion_percentage} className="h-2" />
                    <p className="text-sm text-muted-foreground">
                      {routine.completion_percentage.toFixed(0)}% completado - ¡Vamos, tú puedes!
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Enrolled Classes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Clases Inscritas
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {enrolledClasses.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No estás inscrito en ninguna clase grupal
                </p>
              ) : (
                enrolledClasses.map((enrollment) => (
                  <div key={enrollment.id} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                    <div>
                      <p className="font-semibold">{enrollment.group_classes.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Instructor: {enrollment.group_classes.instructor_name}
                      </p>
                    </div>
                    <Badge>Activa</Badge>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* GYM Shop */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                GYM Shop
              </CardTitle>
              <Badge variant="secondary" className="text-lg">
                {profile.gym_points} Puntos disponibles
              </Badge>
            </div>
            <CardDescription>
              Canjea tus puntos por productos exclusivos
            </CardDescription>
          </CardHeader>
          <CardContent>
            {shopItems.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                No hay productos disponibles en este momento
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {shopItems.map((item) => (
                  <Card key={item.id} className="hover:border-primary transition-all hover:scale-105 border-2">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg line-clamp-2">{item.name}</CardTitle>
                      <CardDescription className="text-sm line-clamp-2">
                        {item.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="secondary" className="text-base px-3 py-1">
                          {item.points_cost.toLocaleString()} pts
                        </Badge>
                        {item.is_limited_time && (
                          <Badge variant="destructive" className="text-xs">
                            ¡Limitado!
                          </Badge>
                        )}
                      </div>
                      
                      {item.stock_quantity >= 0 && (
                        <p className="text-xs text-muted-foreground">
                          Stock: {item.stock_quantity}
                        </p>
                      )}

                      <Button 
                        variant={profile.gym_points >= item.points_cost ? "secondary" : "outline"}
                        size="sm" 
                        className="w-full font-bold"
                        disabled={profile.gym_points < item.points_cost || (item.stock_quantity === 0)}
                      >
                        {profile.gym_points < item.points_cost 
                          ? `Te faltan ${(item.points_cost - profile.gym_points).toLocaleString()} pts`
                          : item.stock_quantity === 0 
                            ? 'Agotado'
                            : 'Canjear'
                        }
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
            <Button variant="outline" className="w-full mt-6" onClick={() => navigate('/shop')}>
              Ver Todos los Productos
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Perfil;
