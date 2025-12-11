import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout";
import heroImage from "@assets/generated_images/bright_clean_modern_living_room_for_cleaning_service_hero.png";
import { ArrowRight, Star, Shield, Clock, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative w-full h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Living room"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-xl space-y-6 animate-in slide-in-from-left-10 duration-700">
            <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80 uppercase tracking-wide">
              Nuevo: Reserva Instantánea
            </div>
            <h1 className="text-5xl md:text-6xl font-heading font-bold tracking-tight text-foreground leading-[1.1]">
              Tu hogar impecable,<br />
              <span className="text-primary">sin esfuerzo.</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Conectamos hogares con profesionales de limpieza verificados. 
              Reserva en minutos, paga de forma segura y disfruta de tu tiempo libre.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/auth?tab=register">
                <Button size="lg" className="h-12 px-8 text-lg shadow-lg shadow-primary/20 transition-transform hover:scale-105" data-testid="button-reservar-hero">
                  Reservar Ahora <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/auth?tab=register">
                <Button size="lg" variant="outline" className="h-12 px-8 text-lg bg-background/50 backdrop-blur border-2 hover:bg-background/80" data-testid="button-profesional-hero">
                  Soy Profesional
                </Button>
              </Link>
            </div>
            <div className="pt-8 flex items-center gap-4 text-sm font-medium text-muted-foreground">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-gray-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-foreground font-bold">4.9/5</span>
                <span>de 2,000+ reseñas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">¿Por qué elegir LimpioYa?</h2>
            <p className="text-muted-foreground text-lg">
              No somos solo una app de limpieza. Somos tu socio para mantener un hogar saludable y feliz.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Shield className="w-10 h-10 text-primary" />}
              title="Seguridad Garantizada"
              description="Todos nuestros profesionales pasan por un riguroso proceso de verificación de antecedentes y referencias."
            />
            <FeatureCard 
              icon={<Star className="w-10 h-10 text-primary" />}
              title="Calidad 5 Estrellas"
              description="Si no quedas satisfecho, volveremos a limpiar sin costo adicional. Tu felicidad es nuestra prioridad."
            />
            <FeatureCard 
              icon={<Clock className="w-10 h-10 text-primary" />}
              title="Ahorra Tiempo"
              description="Gestiona tus reservas, pagos y facturas desde una sola plataforma intuitiva y rápida."
            />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
               <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-square bg-muted">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <span className="text-4xl">📱</span>
                 </div>
               </div>
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <h2 className="text-3xl font-heading font-bold">Así de fácil funciona</h2>
              
              <div className="space-y-6">
                <Step 
                  number="1"
                  title="Configura tu servicio"
                  description="Indica el tamaño de tu hogar, frecuencia y servicios extra que necesites."
                />
                <Step 
                  number="2"
                  title="Elige tu horario"
                  description="Selecciona la fecha y hora que mejor se adapte a tu agenda."
                />
                <Step 
                  number="3"
                  title="Relájate"
                  description="Un profesional certificado llegará a tu puerta. ¡Disfruta tu tiempo libre!"
                />
              </div>

              <div className="pt-4">
                <Link href="/auth?tab=register">
                  <Button size="lg" data-testid="button-empezar-ahora">Empezar Ahora</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-foreground text-background py-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-heading font-bold text-xl mb-4 text-white">LimpioYa</h3>
              <p className="text-muted-foreground text-sm">
                La plataforma líder en servicios de limpieza residencial y comercial.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Empresa</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-white cursor-pointer transition-colors">Sobre Nosotros</li>
                <li className="hover:text-white cursor-pointer transition-colors">Carreras</li>
                <li className="hover:text-white cursor-pointer transition-colors">Blog</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Soporte</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="hover:text-white cursor-pointer transition-colors">Ayuda</li>
                <li className="hover:text-white cursor-pointer transition-colors">Términos</li>
                <li className="hover:text-white cursor-pointer transition-colors">Privacidad</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">Síguenos</h4>
              <div className="flex gap-4">
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-muted-foreground/20 rounded-full hover:bg-primary transition-colors flex items-center justify-center">
                  <span className="sr-only">Facebook</span>
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-muted-foreground/20 rounded-full hover:bg-primary transition-colors flex items-center justify-center">
                  <span className="sr-only">Twitter</span>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-muted-foreground/20 rounded-full hover:bg-primary transition-colors flex items-center justify-center">
                  <span className="sr-only">Instagram</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-sm text-muted-foreground">
            © 2024 LimpioYa. Todos los derechos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <Card className="border-none shadow-md hover:shadow-xl transition-shadow duration-300">
      <CardContent className="pt-6 text-center space-y-4">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-2">
          {icon}
        </div>
        <h3 className="font-heading font-semibold text-xl">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
      </CardContent>
    </Card>
  );
}

function Step({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
        {number}
      </div>
      <div>
        <h4 className="font-bold text-lg">{title}</h4>
        <p className="text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}
