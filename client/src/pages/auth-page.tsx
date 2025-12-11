import { useEffect } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useAuth, loginSchema, registerSchema, LoginData, RegisterData } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Stamp } from "lucide-react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

export default function AuthPage() {
  const { user, loginMutation, registerMutation } = useAuth();
  const [location, setLocation] = useLocation();
  
  // If user is already logged in, redirect to dashboard
  useEffect(() => {
    if (user) {
      setLocation("/dashboard");
    }
  }, [user, setLocation]);

  // Parse query params to set default tab
  const searchParams = new URLSearchParams(window.location.search);
  const defaultTab = searchParams.get("tab") === "register" ? "register" : "login";

  return (
    <div className="min-h-screen bg-muted/40 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2">
           <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary mb-4 shadow-lg shadow-primary/20">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-7 h-7 text-primary-foreground"
            >
              <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
            </svg>
          </div>
          <h1 className="text-3xl font-heading font-bold text-foreground">Bienvenido a LimpioYa</h1>
          <p className="text-muted-foreground">Tu hogar limpio, tu mente tranquila.</p>
        </div>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4 h-12">
            <TabsTrigger value="login" className="text-base">Iniciar Sesión</TabsTrigger>
            <TabsTrigger value="register" className="text-base">Registrarse</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <LoginForm onSubmit={(data) => loginMutation.mutate(data)} isLoading={loginMutation.isPending} error={loginMutation.error} />
          </TabsContent>
          
          <TabsContent value="register">
            <RegisterForm onSubmit={(data) => registerMutation.mutate(data)} isLoading={registerMutation.isPending} error={registerMutation.error} />
          </TabsContent>
        </Tabs>
        
        <p className="text-center text-sm text-muted-foreground pt-4">
          Al continuar, aceptas nuestros <a href="#" className="underline hover:text-primary">Términos de Servicio</a> y <a href="#" className="underline hover:text-primary">Política de Privacidad</a>.
        </p>
      </div>
    </div>
  );
}

function LoginForm({ onSubmit, isLoading, error }: { onSubmit: (data: LoginData) => void, isLoading: boolean, error: Error | null }) {
  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  return (
    <Card className="border-none shadow-xl">
      <CardHeader>
        <CardTitle>Acceder a tu cuenta</CardTitle>
        <CardDescription>
          Ingresa tus credenciales para continuar
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error.message}
          </div>
        )}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="ejemplo@correo.com" 
              {...form.register("email")} 
              className={form.formState.errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-destructive animate-in slide-in-from-left-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {form.formState.errors.email.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input 
              id="password" 
              type="password" 
              {...form.register("password")} 
              className={form.formState.errors.password ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {form.formState.errors.password && (
              <p className="text-xs text-destructive animate-in slide-in-from-left-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {form.formState.errors.password.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full font-semibold" disabled={isLoading || !form.formState.isValid}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Iniciar Sesión"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

function RegisterForm({ onSubmit, isLoading, error }: { onSubmit: (data: RegisterData) => void, isLoading: boolean, error: Error | null }) {
  const form = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "client",
    },
  });

  return (
    <Card className="border-none shadow-xl">
      <CardHeader>
        <CardTitle>Crear cuenta nueva</CardTitle>
        <CardDescription>
          Únete a nuestra comunidad hoy mismo
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <div className="bg-destructive/10 text-destructive text-sm p-3 rounded-md flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            {error.message}
          </div>
        )}
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nombre Completo</Label>
            <Input 
              id="name" 
              placeholder="Juan Pérez" 
              {...form.register("name")} 
              className={form.formState.errors.name ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive animate-in slide-in-from-left-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {form.formState.errors.name.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="ejemplo@correo.com" 
              {...form.register("email")} 
              className={form.formState.errors.email ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {form.formState.errors.email && (
              <p className="text-xs text-destructive animate-in slide-in-from-left-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {form.formState.errors.email.message}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <Input 
              id="password" 
              type="password" 
              placeholder="Mínimo 8 caracteres" 
              {...form.register("password")} 
              className={form.formState.errors.password ? "border-destructive focus-visible:ring-destructive" : ""}
            />
            {form.formState.errors.password && (
              <p className="text-xs text-destructive animate-in slide-in-from-left-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {form.formState.errors.password.message}
              </p>
            )}
          </div>
          
          <div className="space-y-3 pt-2">
            <Label>Quiero unirme como:</Label>
            <RadioGroup 
              defaultValue="client" 
              onValueChange={(val) => form.setValue("role", val as any)}
              className="grid grid-cols-2 gap-4"
            >
              <div>
                <RadioGroupItem value="client" id="client" className="peer sr-only" />
                <Label
                  htmlFor="client"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                >
                  <span className="text-2xl mb-2">🏠</span>
                  Cliente
                </Label>
              </div>
              <div>
                <RadioGroupItem value="provider" id="provider" className="peer sr-only" />
                <Label
                  htmlFor="provider"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary peer-data-[state=checked]:text-primary cursor-pointer transition-all"
                >
                  <span className="text-2xl mb-2">🧹</span>
                  Profesional
                </Label>
              </div>
            </RadioGroup>
          </div>

          <Button type="submit" className="w-full font-semibold" disabled={isLoading || !form.formState.isValid}>
            {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Crear Cuenta"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
