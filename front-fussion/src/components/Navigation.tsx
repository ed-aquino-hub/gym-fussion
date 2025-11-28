import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Flame, Home, CreditCard, Scan, Users, UserPlus, User } from "lucide-react";
import { useSession } from "@/context/SessionContext";
import { useEffect, useState } from "react";

const Navigation = () => {
  const location = useLocation();
  const { user, isLoading } = useSession();
  const [hasMembership, setHasMembership] = useState(false);

  useEffect(() => {
    // A simple check. In a real app, you would get this from the user object.
    if (user) {
      setHasMembership(true); 
    } else {
      setHasMembership(false);
    }
  }, [user]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <Flame className="h-8 w-8 text-primary group-hover:animate-glow-pulse" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Fussion Gym
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/">
              <Button
                variant={isActive("/") ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <Home className="h-4 w-4" />
                Inicio
              </Button>
            </Link>

            <Link to="/planes">
              <Button
                variant={isActive("/planes") ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <CreditCard className="h-4 w-4" />
                Planes
              </Button>
            </Link>

            <Link to="/ofertas">
              <Button
                variant={isActive("/ofertas") ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <Flame className="h-4 w-4" />
                Ofertas
              </Button>
            </Link>

            {hasMembership && (
              <Link to="/qr">
                <Button
                  variant={isActive("/qr") ? "default" : "ghost"}
                  size="sm"
                  className="gap-2"
                >
                  <Scan className="h-4 w-4" />
                  QR
                </Button>
              </Link>
            )}

            <Link to="/nosotros">
              <Button
                variant={isActive("/nosotros") ? "default" : "ghost"}
                size="sm"
                className="gap-2"
              >
                <Users className="h-4 w-4" />
                Nosotros
              </Button>
            </Link>

            {!isLoading && !user ? (
              <Link to="/unete">
                <Button
                  variant="secondary"
                  size="sm"
                  className="gap-2 font-semibold"
                >
                  <UserPlus className="h-4 w-4" />
                  Únete
                </Button>
              </Link>
            ) : (
              <Link to="/perfil">
                <Button
                  variant={isActive("/perfil") ? "default" : "ghost"}
                  size="sm"
                  className="gap-2"
                >
                  <User className="h-4 w-4" />
                  Perfil
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
