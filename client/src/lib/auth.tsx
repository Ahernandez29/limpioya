import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { useLocation } from "wouter";
import { z } from "zod";

export type UserRole = "client" | "provider" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  loginMutation: {
    mutate: (data: LoginData) => Promise<void>;
    isPending: boolean;
    error: Error | null;
  };
  registerMutation: {
    mutate: (data: RegisterData) => Promise<void>;
    isPending: boolean;
    error: Error | null;
  };
  logoutMutation: {
    mutate: () => Promise<void>;
    isPending: boolean;
  };
}

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
});

export const registerSchema = loginSchema.extend({
  name: z.string().min(2, "El nombre es requerido"),
  role: z.enum(["client", "provider", "admin"]),
});

export type LoginData = z.infer<typeof loginSchema>;
export type RegisterData = z.infer<typeof registerSchema>;

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [, setLocation] = useLocation();

  const [isLoginPending, setIsLoginPending] = useState(false);
  const [loginError, setLoginError] = useState<Error | null>(null);

  const [isRegisterPending, setIsRegisterPending] = useState(false);
  const [registerError, setRegisterError] = useState<Error | null>(null);

  const [isLogoutPending, setIsLogoutPending] = useState(false);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const response = await fetch("/api/auth/session", {
          credentials: "include",
        });
        
        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
        }
      } catch (error) {
        console.error("Session check failed:", error);
      } finally {
        setIsLoading(false);
      }
    };
    
    checkSession();
  }, []);

  const login = async (data: LoginData) => {
    setIsLoginPending(true);
    setLoginError(null);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al iniciar sesión");
      }

      const userData = await response.json();
      setUser(userData);
      setLocation("/dashboard");
    } catch (err) {
      setLoginError(err instanceof Error ? err : new Error("Error al iniciar sesión"));
      throw err;
    } finally {
      setIsLoginPending(false);
    }
  };

  const register = async (data: RegisterData) => {
    setIsRegisterPending(true);
    setRegisterError(null);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Error al registrarse");
      }

      const userData = await response.json();
      setUser(userData);
      setLocation("/dashboard");
    } catch (err) {
      setRegisterError(err instanceof Error ? err : new Error("Error al registrarse"));
      throw err;
    } finally {
      setIsRegisterPending(false);
    }
  };

  const logout = async () => {
    setIsLogoutPending(true);
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
      
      setUser(null);
      setLocation("/auth");
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setIsLogoutPending(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        loginMutation: { mutate: login, isPending: isLoginPending, error: loginError },
        registerMutation: { mutate: register, isPending: isRegisterPending, error: registerError },
        logoutMutation: { mutate: logout, isPending: isLogoutPending },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
