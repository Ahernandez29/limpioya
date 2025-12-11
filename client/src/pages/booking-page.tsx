import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CalendarIcon, Home, Sparkles, Building2, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

const serviceTypes = [
  { id: "standard", name: "Limpieza Estándar", price: 55, icon: <Home className="w-5 h-5" /> },
  { id: "deep", name: "Limpieza Profunda", price: 120, icon: <Sparkles className="w-5 h-5" /> },
  { id: "move", name: "Mudanza", price: 180, icon: <Building2 className="w-5 h-5" /> },
];

const extras = [
  { id: "furniture", name: "Limpieza de muebles tapizados", price: 25 },
  { id: "carpets", name: "Limpieza de alfombras", price: 20 },
  { id: "steam", name: "Desinfección con vapor", price: 35 },
  { id: "blinds", name: "Limpieza de persianas", price: 15 },
];

const timeSlots = [
  "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", 
  "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
];

export default function BookingPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState("standard");
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingComplete, setBookingComplete] = useState(false);

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-heading font-bold mb-4">Inicia sesión para reservar</h1>
          <p className="text-muted-foreground mb-8">Necesitas una cuenta para hacer una reserva.</p>
          <Button onClick={() => setLocation("/auth?tab=register")}>Crear Cuenta</Button>
        </div>
      </div>
    );
  }

  const calculateTotal = () => {
    const service = serviceTypes.find(s => s.id === selectedService);
    const servicePrice = service?.price || 0;
    const extrasPrice = selectedExtras.reduce((sum, extraId) => {
      const extra = extras.find(e => e.id === extraId);
      return sum + (extra?.price || 0);
    }, 0);
    return servicePrice + extrasPrice;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setBookingComplete(true);
    setIsSubmitting(false);
  };

  if (bookingComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center max-w-lg">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-heading font-bold mb-4">¡Reserva Confirmada!</h1>
          <p className="text-muted-foreground mb-8">
            Tu limpieza ha sido programada para el {date && format(date, "PPP", { locale: es })} a las {time}.
            Recibirás un email de confirmación con los detalles.
          </p>
          <div className="bg-muted/50 rounded-lg p-4 mb-8 text-left">
            <p className="font-medium mb-2">Resumen:</p>
            <p className="text-sm text-muted-foreground">Servicio: {serviceTypes.find(s => s.id === selectedService)?.name}</p>
            <p className="text-sm text-muted-foreground">Dirección: {address}</p>
            <p className="text-sm font-bold mt-2">Total: ${calculateTotal()} USD</p>
          </div>
          <Button onClick={() => setLocation("/dashboard")}>Ir al Dashboard</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-8">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-16 h-1 ${step > s ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          {/* Step 1: Select Service */}
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle>Elige tu servicio</CardTitle>
                <CardDescription>Selecciona el tipo de limpieza que necesitas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup value={selectedService} onValueChange={setSelectedService}>
                  {serviceTypes.map((service) => (
                    <div key={service.id} className="flex items-center space-x-4 p-4 border rounded-lg hover:bg-muted/50 cursor-pointer" onClick={() => setSelectedService(service.id)}>
                      <RadioGroupItem value={service.id} id={service.id} />
                      <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        {service.icon}
                      </div>
                      <div className="flex-1">
                        <Label htmlFor={service.id} className="font-medium cursor-pointer">{service.name}</Label>
                      </div>
                      <span className="font-bold">${service.price} USD</span>
                    </div>
                  ))}
                </RadioGroup>

                <div className="pt-4">
                  <h4 className="font-medium mb-4">Servicios adicionales (opcional)</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {extras.map((extra) => (
                      <div key={extra.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                        <Checkbox 
                          id={extra.id} 
                          checked={selectedExtras.includes(extra.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedExtras([...selectedExtras, extra.id]);
                            } else {
                              setSelectedExtras(selectedExtras.filter(e => e !== extra.id));
                            }
                          }}
                        />
                        <Label htmlFor={extra.id} className="flex-1 text-sm cursor-pointer">{extra.name}</Label>
                        <span className="text-sm text-muted-foreground">+${extra.price}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t">
                  <div>
                    <span className="text-muted-foreground">Total:</span>
                    <span className="text-2xl font-bold ml-2">${calculateTotal()} USD</span>
                  </div>
                  <Button onClick={() => setStep(2)}>
                    Continuar <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle>Elige fecha y hora</CardTitle>
                <CardDescription>Selecciona cuándo te gustaría recibir el servicio</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Fecha</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-left font-normal">
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP", { locale: es }) : "Selecciona una fecha"}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(date) => date < new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <Label>Hora</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona una hora" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-between pt-4 border-t">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Atrás
                  </Button>
                  <Button onClick={() => setStep(3)} disabled={!date || !time}>
                    Continuar <ArrowRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Step 3: Address & Confirm */}
          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle>Dirección y confirmación</CardTitle>
                <CardDescription>Ingresa la dirección donde realizaremos la limpieza</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="address">Dirección completa</Label>
                  <Input 
                    id="address" 
                    placeholder="Calle, número, colonia, ciudad" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="notes">Notas adicionales (opcional)</Label>
                  <Input 
                    id="notes" 
                    placeholder="Instrucciones especiales, acceso, etc." 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="bg-muted/50 rounded-lg p-4">
                  <h4 className="font-medium mb-3">Resumen de tu reserva</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Servicio:</span>
                      <span>{serviceTypes.find(s => s.id === selectedService)?.name}</span>
                    </div>
                    {selectedExtras.length > 0 && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Extras:</span>
                        <span>{selectedExtras.length} adicionales</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Fecha:</span>
                      <span>{date && format(date, "PPP", { locale: es })}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Hora:</span>
                      <span>{time}</span>
                    </div>
                    <div className="flex justify-between pt-2 border-t font-bold">
                      <span>Total:</span>
                      <span>${calculateTotal()} USD</span>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between pt-4 border-t">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Atrás
                  </Button>
                  <Button onClick={handleSubmit} disabled={!address || isSubmitting}>
                    {isSubmitting ? "Procesando..." : "Confirmar Reserva"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
