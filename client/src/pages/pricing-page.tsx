import { Link } from "wouter";
import { Navbar } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, HelpCircle } from "lucide-react";

const plans = [
  {
    id: "once",
    name: "Servicio Único",
    description: "Perfecto para limpiezas ocasionales o probar nuestro servicio.",
    price: "$75",
    priceNote: "por servicio",
    features: [
      "Limpieza estándar completa",
      "Productos incluidos",
      "Profesional verificado",
      "Garantía de satisfacción",
    ],
    cta: "Reservar Ahora",
    popular: false,
  },
  {
    id: "weekly",
    name: "Plan Semanal",
    description: "La mejor opción para mantener tu hogar siempre impecable.",
    price: "$55",
    priceNote: "por semana",
    savings: "Ahorra 27%",
    features: [
      "Limpieza semanal programada",
      "Mismo profesional cada vez",
      "Productos premium incluidos",
      "Reprogramación flexible",
      "Prioridad en atención",
      "10% desc. en extras",
    ],
    cta: "Elegir Plan",
    popular: true,
  },
  {
    id: "biweekly",
    name: "Plan Quincenal",
    description: "Balance perfecto entre limpieza regular y economía.",
    price: "$65",
    priceNote: "cada 2 semanas",
    savings: "Ahorra 13%",
    features: [
      "Limpieza cada 2 semanas",
      "Mismo profesional cada vez",
      "Productos incluidos",
      "Reprogramación flexible",
      "5% desc. en extras",
    ],
    cta: "Elegir Plan",
    popular: false,
  },
];

const faqs = [
  {
    q: "¿Qué incluye el precio?",
    a: "Todos nuestros precios incluyen mano de obra, productos de limpieza ecológicos y equipo. No hay costos ocultos.",
  },
  {
    q: "¿Puedo cancelar mi plan en cualquier momento?",
    a: "Sí, puedes cancelar o pausar tu plan con 24 horas de anticipación sin penalización.",
  },
  {
    q: "¿Qué pasa si no estoy satisfecho?",
    a: "Ofrecemos garantía de satisfacción. Si no quedas contento, volvemos a limpiar sin costo adicional.",
  },
  {
    q: "¿Los precios varían según el tamaño de mi hogar?",
    a: "Sí, los precios base son para hogares de hasta 80m². Para espacios más grandes, el precio se ajusta proporcionalmente.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Precios Transparentes</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Sin sorpresas ni costos ocultos. Elige el plan que mejor se adapte a tu estilo de vida.
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <Card key={plan.id} className={`relative overflow-hidden ${plan.popular ? "border-primary shadow-xl scale-105" : "border-border"}`}>
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-primary text-primary-foreground text-center py-1 text-xs font-bold uppercase tracking-wider">
                    Más Popular
                  </div>
                )}
                <CardHeader className={plan.popular ? "pt-10" : ""}>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-bold">{plan.price}</span>
                      <span className="text-muted-foreground text-sm">USD</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.priceNote}</p>
                    {plan.savings && (
                      <Badge variant="secondary" className="mt-2 bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300">
                        {plan.savings}
                      </Badge>
                    )}
                  </div>
                  
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm">
                        <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/reservar" className="w-full">
                    <Button className="w-full" variant={plan.popular ? "default" : "outline"} data-testid={`button-plan-${plan.id}`}>
                      {plan.cta}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Size Calculator Note */}
      <section className="py-8">
        <div className="container mx-auto px-4">
          <div className="bg-muted/50 rounded-xl p-6 max-w-3xl mx-auto flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">¿Tienes un espacio más grande?</h3>
              <p className="text-sm text-muted-foreground">
                Los precios mostrados son para hogares de hasta 80m². Para espacios más grandes, 
                el precio se calcula de forma proporcional. Regístrate para obtener una cotización personalizada.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-center mb-12">Preguntas Frecuentes</h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {faqs.map((faq, idx) => (
              <div key={idx} className="bg-background rounded-lg p-6 border">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-heading font-bold mb-4">¿Tienes más preguntas?</h2>
          <p className="text-muted-foreground mb-8">Nuestro equipo está listo para ayudarte a elegir el plan perfecto.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/reservar">
              <Button size="lg" className="px-8" data-testid="button-comenzar-precios">Comenzar Ahora</Button>
            </Link>
            <Link href="/soporte">
              <Button size="lg" variant="outline" className="px-8" data-testid="button-contactar-soporte">Contactar Soporte</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
