import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { Navbar } from "@/components/layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, User as UserIcon, Settings, CreditCard, Plus, CheckCircle } from "lucide-react";

export default function DashboardPage() {
  const { user, isLoading } = useAuth();
  const [location, setLocation] = useLocation();

  useEffect(() => {
    if (!isLoading && !user) {
      setLocation("/auth");
    }
  }, [user, isLoading, setLocation]);

  if (isLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20 font-sans">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold">Hola, {user.name.split(" ")[0]}! 👋</h1>
            <p className="text-muted-foreground">Aquí tienes el resumen de tu cuenta.</p>
          </div>
          <Link href="/reservar">
            <Button className="shadow-lg shadow-primary/20" data-testid="button-nueva-reserva">
              <Plus className="mr-2 h-4 w-4" /> Nueva Reserva
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Content Area */}
          <div className="md:col-span-2 space-y-6">
            
            {/* Active Booking Card */}
            <Card className="border-none shadow-md overflow-hidden relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary" />
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Próximo Servicio</CardTitle>
                    <CardDescription>Limpieza Profunda - Apartamento</CardDescription>
                  </div>
                  <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    Confirmado
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="mr-2 h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">Mañana, 10 Dic</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-2 h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">09:00 AM - 01:00 PM</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground sm:col-span-2">
                    <MapPin className="mr-2 h-4 w-4 text-primary" />
                    <span className="font-medium text-foreground">123 Main Street, Apt 4B</span>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground sm:col-span-2 pt-2 border-t mt-2">
                    <UserIcon className="mr-2 h-4 w-4 text-primary" />
                    <span>Profesional asignado: </span>
                    <span className="font-medium text-foreground ml-1">María González</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Recent History */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Historial Reciente</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { date: "25 Nov, 2024", type: "Limpieza Estándar", price: 55 },
                    { date: "11 Nov, 2024", type: "Limpieza Profunda", price: 120 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-background border hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                          <CheckCircle className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-medium">{item.type}</p>
                          <p className="text-sm text-muted-foreground">{item.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-foreground">${item.price}.00 USD</p>
                        <p className="text-xs text-green-600 font-medium">Completado</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar Area */}
          <div className="space-y-6">
            <Card className="border-none shadow-sm bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle>Saldo Disponible</CardTitle>
                <CardDescription className="text-primary-foreground/80">Crédito en tu cuenta</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-4">$0.00 USD</div>
                <Link href="/pagos">
                  <Button variant="secondary" className="w-full text-primary font-bold" data-testid="button-agregar-pago">
                    <CreditCard className="mr-2 h-4 w-4" /> Agregar Método de Pago
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Perfil</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Email</span>
                  <span className="text-sm font-medium truncate max-w-[150px]">{user.email}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Rol</span>
                  <span className="text-xs font-bold uppercase bg-muted px-2 py-1 rounded">{user.role}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b">
                  <span className="text-sm text-muted-foreground">Miembro desde</span>
                  <span className="text-sm font-medium">{new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
                <Link href="/perfil">
                  <Button variant="outline" className="w-full mt-4" data-testid="button-editar-perfil">
                    <Settings className="mr-2 h-4 w-4" /> Editar Perfil
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-none shadow-sm">
              <CardHeader>
                <CardTitle>Acciones Rápidas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Link href="/reservar">
                  <Button variant="outline" className="w-full justify-start">
                    <Plus className="mr-2 h-4 w-4" /> Nueva Reserva
                  </Button>
                </Link>
                <Link href="/soporte">
                  <Button variant="outline" className="w-full justify-start" data-testid="button-soporte-dashboard">
                    <Settings className="mr-2 h-4 w-4" /> Contactar Soporte
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
