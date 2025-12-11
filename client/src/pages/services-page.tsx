import { Link } from "wouter";
import { Navbar } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, Home, Building2, Brush, SprayCanIcon, Sofa, Wind } from "lucide-react";

const services = [
  {
    id: "standard",
    icon: <Home className="w-8 h-8" />,
    title: "Limpieza Estándar",
    description: "Limpieza general para mantener tu hogar fresco y ordenado semanalmente.",
    price: "$55",
    includes: [
      "Barrido y trapeado de pisos",
      "Limpieza de baños",
      "Limpieza de cocina",
      "Sacudir muebles",
      "Tender camas",
    ],
    duration: "2-3 horas",
    popular: false,
  },
  {
    id: "deep",
    icon: <Sparkles className="w-8 h-8" />,
    title: "Limpieza Profunda",
    description: "Limpieza exhaustiva que llega a cada rincón. Ideal para cambios de temporada.",
    price: "$120",
    includes: [
      "Todo lo de Limpieza Estándar",
      "Limpieza de electrodomésticos por dentro",
      "Limpieza de ventanas interiores",
      "Detrás y debajo de muebles",
      "Limpieza de clósets",
      "Desinfección completa",
    ],
    duration: "4-6 horas",
    popular: true,
  },
  {
    id: "move",
    icon: <Building2 className="w-8 h-8" />,
    title: "Mudanza (Entrada/Salida)",
    description: "Prepara tu nuevo hogar o deja el anterior impecable para los siguientes inquilinos.",
    price: "$180",
    includes: [
      "Limpieza profunda completa",
      "Limpieza de gabinetes vacíos",
      "Limpieza de electrodomésticos",
      "Paredes y zócalos",
      "Ventanas interiores y exteriores",
    ],
    duration: "5-8 horas",
    popular: false,
  },
];

const extraServices = [
  { icon: <Sofa className="w-5 h-5" />, name: "Limpieza de muebles tapizados", price: "+$25" },
  { icon: <Wind className="w-5 h-5" />, name: "Limpieza de alfombras", price: "+$20" },
  { icon: <SprayCanIcon className="w-5 h-5" />, name: "Desinfección con vapor", price: "+$35" },
  { icon: <Brush className="w-5 h-5" />, name: "Limpieza de persianas", price: "+$15" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Nuestros Servicios</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ofrecemos diferentes tipos de limpieza para adaptarnos a tus necesidades. 
            Todos nuestros servicios incluyen productos ecológicos y profesionales verificados.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Card key={service.id} className={`relative overflow-hidden ${service.popular ? "border-primary shadow-lg" : "border-border"}`}>
                {service.popular && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-primary text-primary-foreground">Más Popular</Badge>
                  </div>
                )}
                <CardHeader>
                  <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <span className="text-2xl font-bold">{service.price}</span>
                    <span className="text-muted-foreground text-sm ml-1">USD</span>
                  </div>
                  <div className="text-sm text-muted-foreground mb-4">
                    Duración aprox: <span className="font-medium text-foreground">{service.duration}</span>
                  </div>
                  <ul className="space-y-2">
                    {service.includes.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/reservar" className="w-full">
                    <Button className="w-full" variant={service.popular ? "default" : "outline"} data-testid={`button-service-${service.id}`}>
                      Reservar Ahora
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Extra Services */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold mb-4">Servicios Adicionales</h2>
            <p className="text-muted-foreground">Personaliza tu limpieza con estos extras</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {extraServices.map((extra, idx) => (
              <div key={idx} className="flex items-center gap-3 p-4 bg-background rounded-lg border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                  {extra.icon}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{extra.name}</p>
                  <p className="text-xs text-muted-foreground">{extra.price} USD</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-bold mb-4">¿Listo para un hogar más limpio?</h2>
          <p className="text-muted-foreground mb-8">Reserva tu primera limpieza hoy y obtén 10% de descuento.</p>
          <Link href="/reservar">
            <Button size="lg" className="px-8" data-testid="button-comenzar-servicios">Comenzar Ahora</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
