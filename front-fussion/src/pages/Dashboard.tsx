import { useSession } from "@/context/SessionContext";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Users, Calendar, Award, Activity, BarChart3, Search, Plus, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";
import apiClient from "@/services/api";

// Interfaces para tipado
interface Cliente {
  id: number;
  nombre_completo: string;
  email: string;
  telefono: string;
  puntos: number;
  nivel: number;
  membresia_activa: boolean;
  createdAt: string;
}

interface Asistencia {
  id: number;
  usuario: {
    id: number;
    nombre_completo: string;
    email: string;
  };
  fecha: string;
  tipo: 'entrada' | 'salida';
}

interface Estadisticas {
  totalClientes: number;
  clientesActivos: number;
  asistenciasHoy: number;
  puntosTotales: number;
  premiosCanjeados: number;
}

const Dashboard = () => {
  const { user } = useSession();
  const navigate = useNavigate();
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [asistencias, setAsistencias] = useState<Asistencia[]>([]);
  const [estadisticas, setEstadisticas] = useState<Estadisticas>({
    totalClientes: 0,
    clientesActivos: 0,
    asistenciasHoy: 0,
    puntosTotales: 0,
    premiosCanjeados: 0
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Cargar datos reales desde la API
  useEffect(() => {
    if (!user || user.rol !== 'Administrador') return;

    const cargarDatos = async () => {
      try {
        setLoading(true);
        
        // Cargar clientes
        const clientesResponse = await apiClient.get('/clientes');
        setClientes(clientesResponse.data);

        // Cargar asistencias del día actual
        const hoy = new Date().toISOString().split('T')[0];
        const asistenciasResponse = await apiClient.get(`/asistencias?fecha=${hoy}`);
        setAsistencias(asistenciasResponse.data);

        // Calcular estadísticas
        const puntosTotales = clientesResponse.data.reduce((sum: number, cliente: Cliente) => sum + cliente.puntos, 0);
        const clientesActivos = clientesResponse.data.filter((cliente: Cliente) => cliente.membresia_activa).length;
        
        setEstadisticas({
          totalClientes: clientesResponse.data.length,
          clientesActivos,
          asistenciasHoy: asistenciasResponse.data.length,
          puntosTotales,
          premiosCanjeados: 0 // Puedes agregar un endpoint para esto
        });

      } catch (error) {
        console.error('Error cargando datos:', error);
        toast.error('Error al cargar los datos');
      } finally {
        setLoading(false);
      }
    };

    cargarDatos();
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate('/unete');
      return;
    }

    if (user.rol !== 'Administrador') {
      navigate('/perfil');
      return;
    }
  }, [user, navigate]);

  const handleEliminarCliente = async (clienteId: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este cliente?')) {
      try {
        await apiClient.delete(`/clientes/${clienteId}`);
        setClientes(clientes.filter(cliente => cliente.id !== clienteId));
        toast.success('Cliente eliminado correctamente');
      } catch (error) {
        console.error('Error eliminando cliente:', error);
        toast.error('Error al eliminar el cliente');
      }
    }
  };

  const handleRegistrarAsistenciaManual = async () => {
    try {
      // Aquí podrías abrir un modal para seleccionar cliente y tipo
      const response = await apiClient.post('/asistencias/manual', {
        usuarioId: 1, // Esto vendría de un formulario
        tipo: 'entrada'
      });
      toast.success('Asistencia registrada manualmente');
      // Recargar asistencias
      const hoy = new Date().toISOString().split('T')[0];
      const asistenciasResponse = await apiClient.get(`/asistencias?fecha=${hoy}`);
      setAsistencias(asistenciasResponse.data);
    } catch (error) {
      console.error('Error registrando asistencia:', error);
      toast.error('Error al registrar asistencia');
    }
  };

  const clientesFiltrados = clientes.filter(cliente =>
    cliente.nombre_completo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (!user || user.rol !== 'Administrador') {
    return null;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="mt-4 text-muted-foreground">Cargando datos...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Panel de Administración</h1>
            <p className="text-muted-foreground">
              Gestiona tu gimnasio FUSSION GYM - Datos en tiempo real
            </p>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview" className="gap-2">
                <BarChart3 className="h-4 w-4" />
                Resumen
              </TabsTrigger>
              <TabsTrigger value="asistencias" className="gap-2">
                <Calendar className="h-4 w-4" />
                Asistencias
              </TabsTrigger>
              <TabsTrigger value="clientes" className="gap-2">
                <Users className="h-4 w-4" />
                Clientes
              </TabsTrigger>
            </TabsList>

            {/* Resumen General con datos reales */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Clientes Totales</CardTitle>
                    <Users className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{estadisticas.totalClientes}</div>
                    <p className="text-xs text-muted-foreground">
                      {estadisticas.clientesActivos} con membresía activa
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Asistencias Hoy</CardTitle>
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{estadisticas.asistenciasHoy}</div>
                    <p className="text-xs text-muted-foreground">
                      {new Date().toLocaleDateString('es-ES')}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Puntos Totales</CardTitle>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{estadisticas.puntosTotales}</div>
                    <p className="text-xs text-muted-foreground">
                      Acumulados por todos los clientes
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">Premios Canjeados</CardTitle>
                    <Activity className="h-4 w-4 text-muted-foreground" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{estadisticas.premiosCanjeados}</div>
                    <p className="text-xs text-muted-foreground">
                      Esta semana
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Estadísticas Rápidas con datos reales */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Clientes por Nivel</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {[1, 2, 3, 4, 5].map(nivel => (
                        <div key={nivel} className="flex justify-between items-center">
                          <span>Nivel {nivel}</span>
                          <Badge variant="secondary">
                            {clientes.filter(c => c.nivel === nivel).length} clientes
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Asistencias Recientes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {asistencias.slice(0, 5).map(asistencia => (
                        <div key={asistencia.id} className="flex justify-between items-center text-sm">
                          <div>
                            <p className="font-medium">{asistencia.usuario.nombre_completo}</p>
                            <p className="text-muted-foreground">
                              {new Date(asistencia.fecha).toLocaleString('es-ES')}
                            </p>
                          </div>
                          <Badge variant={asistencia.tipo === 'entrada' ? 'default' : 'secondary'}>
                            {asistencia.tipo}
                          </Badge>
                        </div>
                      ))}
                      {asistencias.length === 0 && (
                        <p className="text-muted-foreground text-center py-4">
                          No hay asistencias hoy
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Gestión de Asistencias con datos reales */}
            <TabsContent value="asistencias">
              <Card>
                <CardHeader>
                  <CardTitle>Gestión de Asistencias</CardTitle>
                  <CardDescription>
                    Registros de asistencia en tiempo real - {new Date().toLocaleDateString('es-ES')}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-semibold">
                        Registros del Día ({asistencias.length})
                      </h3>
                      <Button onClick={handleRegistrarAsistenciaManual}>
                        <Plus className="h-4 w-4 mr-2" />
                        Registrar Asistencia Manual
                      </Button>
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Cliente</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Fecha y Hora</TableHead>
                          <TableHead>Tipo</TableHead>
                          <TableHead>Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {asistencias.map(asistencia => (
                          <TableRow key={asistencia.id}>
                            <TableCell className="font-medium">
                              {asistencia.usuario.nombre_completo}
                            </TableCell>
                            <TableCell>{asistencia.usuario.email}</TableCell>
                            <TableCell>
                              {new Date(asistencia.fecha).toLocaleString('es-ES')}
                            </TableCell>
                            <TableCell>
                              <Badge variant={asistencia.tipo === 'entrada' ? 'default' : 'secondary'}>
                                {asistencia.tipo}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <Button variant="outline" size="sm">
                                <Eye className="h-4 w-4 mr-1" />
                                Ver Detalles
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>

                    {asistencias.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        No hay registros de asistencia para hoy
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Gestión de Clientes con datos reales */}
            <TabsContent value="clientes">
              <Card>
                <CardHeader>
                  <CardTitle>Gestión de Clientes</CardTitle>
                  <CardDescription>
                    {clientes.length} clientes registrados en el sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-2">
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <Input
                          placeholder="Buscar clientes por nombre o email..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="w-64"
                        />
                      </div>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Nuevo Cliente
                      </Button>
                    </div>

                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Nombre</TableHead>
                          <TableHead>Email</TableHead>
                          <TableHead>Teléfono</TableHead>
                          <TableHead>Puntos</TableHead>
                          <TableHead>Nivel</TableHead>
                          <TableHead>Miembro desde</TableHead>
                          <TableHead>Acciones</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {clientesFiltrados.map(cliente => (
                          <TableRow key={cliente.id}>
                            <TableCell className="font-medium">
                              {cliente.nombre_completo}
                            </TableCell>
                            <TableCell>{cliente.email}</TableCell>
                            <TableCell>{cliente.telefono}</TableCell>
                            <TableCell>
                              <Badge variant="secondary">{cliente.puntos}</Badge>
                            </TableCell>
                            <TableCell>
                              <Badge>Nivel {cliente.nivel}</Badge>
                            </TableCell>
                            <TableCell>
                              {new Date(cliente.createdAt).toLocaleDateString('es-ES')}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="outline" size="sm">
                                  <Eye className="h-4 w-4 mr-1" />
                                  Ver
                                </Button>
                                <Button 
                                  variant="destructive" 
                                  size="sm"
                                  onClick={() => handleEliminarCliente(cliente.id)}
                                >
                                  <Trash2 className="h-4 w-4 mr-1" />
                                  Eliminar
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>

                    {clientesFiltrados.length === 0 && (
                      <div className="text-center py-8 text-muted-foreground">
                        {searchTerm ? 'No se encontraron clientes con ese criterio' : 'No hay clientes registrados'}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;