import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout";
import { useAuth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { CreditCard, Plus, Trash2, ArrowLeft, CheckCircle, Shield } from "lucide-react";

interface PaymentMethod {
  id: string;
  last4: string;
  brand: string;
  expMonth: number;
  expYear: number;
  isDefault: boolean;
}

export default function PaymentPage() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardName, setCardName] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-heading font-bold mb-4">Inicia sesión</h1>
          <p className="text-muted-foreground mb-8">Necesitas una cuenta para gestionar métodos de pago.</p>
          <Button onClick={() => setLocation("/auth")}>Iniciar Sesión</Button>
        </div>
      </div>
    );
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handleAddCard = async () => {
    if (!cardNumber || !expiry || !cvc || !cardName) {
      toast({
        title: "Error",
        description: "Por favor completa todos los campos.",
        variant: "destructive",
      });
      return;
    }

    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newCard: PaymentMethod = {
      id: Math.random().toString(36).substr(2, 9),
      last4: cardNumber.replace(/\s/g, "").slice(-4),
      brand: cardNumber.startsWith("4") ? "Visa" : cardNumber.startsWith("5") ? "Mastercard" : "Card",
      expMonth: parseInt(expiry.split("/")[0]),
      expYear: parseInt("20" + expiry.split("/")[1]),
      isDefault: paymentMethods.length === 0,
    };

    setPaymentMethods([...paymentMethods, newCard]);
    setShowAddForm(false);
    setCardNumber("");
    setExpiry("");
    setCvc("");
    setCardName("");
    setIsAdding(false);
    
    toast({
      title: "Tarjeta agregada",
      description: "Tu método de pago ha sido guardado exitosamente.",
    });
  };

  const handleRemoveCard = (id: string) => {
    setPaymentMethods(paymentMethods.filter(pm => pm.id !== id));
    toast({
      title: "Tarjeta eliminada",
      description: "El método de pago ha sido eliminado.",
    });
  };

  const handleSetDefault = (id: string) => {
    setPaymentMethods(paymentMethods.map(pm => ({
      ...pm,
      isDefault: pm.id === id,
    })));
    toast({
      title: "Tarjeta predeterminada",
      description: "Esta tarjeta se usará para futuros pagos.",
    });
  };

  return (
    <div className="min-h-screen bg-muted/20">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Button variant="ghost" className="mb-6" onClick={() => setLocation("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" /> Volver al Dashboard
          </Button>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Métodos de Pago
                  </CardTitle>
                  <CardDescription>Gestiona tus tarjetas y métodos de pago</CardDescription>
                </div>
                {!showAddForm && (
                  <Button onClick={() => setShowAddForm(true)}>
                    <Plus className="mr-2 h-4 w-4" /> Agregar Tarjeta
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Security Notice */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-green-800 dark:text-green-200">Pagos seguros</p>
                  <p className="text-green-700 dark:text-green-300">Tus datos de tarjeta están encriptados y nunca se almacenan en nuestros servidores.</p>
                </div>
              </div>

              {/* Existing Cards */}
              {paymentMethods.length > 0 && (
                <div className="space-y-3">
                  {paymentMethods.map((pm) => (
                    <div key={pm.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-blue-400 rounded flex items-center justify-center text-white text-xs font-bold">
                          {pm.brand.slice(0, 4)}
                        </div>
                        <div>
                          <p className="font-medium">•••• •••• •••• {pm.last4}</p>
                          <p className="text-sm text-muted-foreground">Vence {pm.expMonth}/{pm.expYear}</p>
                        </div>
                        {pm.isDefault && (
                          <span className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full">Predeterminada</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {!pm.isDefault && (
                          <Button variant="ghost" size="sm" onClick={() => handleSetDefault(pm.id)}>
                            Usar por defecto
                          </Button>
                        )}
                        <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleRemoveCard(pm.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Empty State */}
              {paymentMethods.length === 0 && !showAddForm && (
                <div className="text-center py-8">
                  <CreditCard className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No tienes métodos de pago</h3>
                  <p className="text-sm text-muted-foreground mb-4">Agrega una tarjeta para realizar reservas más rápido.</p>
                  <Button onClick={() => setShowAddForm(true)}>
                    <Plus className="mr-2 h-4 w-4" /> Agregar Tarjeta
                  </Button>
                </div>
              )}

              {/* Add Card Form */}
              {showAddForm && (
                <div className="border rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold">Nueva tarjeta</h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="cardName">Nombre en la tarjeta</Label>
                    <Input 
                      id="cardName"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="JUAN PEREZ"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Número de tarjeta</Label>
                    <Input 
                      id="cardNumber"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      placeholder="4242 4242 4242 4242"
                      maxLength={19}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Fecha de vencimiento</Label>
                      <Input 
                        id="expiry"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <Input 
                        id="cvc"
                        value={cvc}
                        onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        placeholder="123"
                        maxLength={4}
                      />
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button variant="outline" className="flex-1" onClick={() => setShowAddForm(false)}>
                      Cancelar
                    </Button>
                    <Button className="flex-1" onClick={handleAddCard} disabled={isAdding}>
                      {isAdding ? "Guardando..." : "Guardar Tarjeta"}
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
