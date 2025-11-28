import { createContext, useState, useEffect, useContext } from 'react';
import apiClient from '@/services/api';
import { toast } from 'sonner';

interface User {
  id: number;
  nombre_completo: string;
  email: string;
  rol: 'Cliente' | 'Administrador';
  puntos: number;
  nivel: number;
}

interface SessionContextType {
  token: string | null;
  user: User | null;
  login: (token: string, user: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

export const SessionProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      // Si hay token en localStorage, intentamos cargar el usuario
      if (token && token.startsWith('eyJ')) { // Solo verificar si es un JWT válido
        try {
          const response = await apiClient.get('/auth/me');
          setUser(response.data);
        } catch (error) {
          console.error('Error cargando usuario:', error);
          // Token es inválido, hacer logout
          logout();
        }
      } else if (token && token.startsWith('temp-token-')) {
        // Para tokens temporales, no hacemos verificación
        // El usuario ya fue establecido en el login
        console.log('Token temporal, omitiendo verificación');
      } else {
        // No hay token válido
        setUser(null);
      }
      setIsLoading(false);
    };

    loadUser();
  }, [token]);

  const login = (newToken: string, userData: User) => {
    // Solo guardar en localStorage si es un JWT real
    if (newToken.startsWith('eyJ')) {
      localStorage.setItem('token', newToken);
    }
    setToken(newToken);
    setUser(userData); // ← ESTO ES IMPORTANTE: establecer el usuario inmediatamente
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setToken(null);
    toast.success('Sesión cerrada correctamente');
  };

  const isAuthenticated = !!user; // ← Cambiado: solo verificar si hay usuario

  return (
    <SessionContext.Provider value={{ 
      user, 
      token, 
      login, 
      logout, 
      isAuthenticated,
      isLoading 
    }}>
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error('useSession must be used within a SessionProvider');
  }
  return context;
};