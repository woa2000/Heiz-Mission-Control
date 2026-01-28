import React, { createContext, useContext, useState, ReactNode } from "react";

// Tipos de role baseado no email
export type UserRole = "vendas" | "gestao" | "backoffice";

export interface AuthUser {
  email: string;
  name: string;
  role: UserRole;
  avatar: string;
}

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string) => { success: boolean; redirectPath: string };
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Função para determinar a role baseado no email
function getRoleFromEmail(email: string): UserRole | null {
  const emailLower = email.toLowerCase();
  
  if (emailLower.includes("vendas") || emailLower.includes("vendedor")) {
    return "vendas";
  }
  if (emailLower.includes("gestao") || emailLower.includes("admin")) {
    return "gestao";
  }
  if (emailLower.includes("backoffice") || emailLower.includes("fcom")) {
    return "backoffice";
  }
  
  // Para emails específicos
  if (emailLower === "vendas@heinz.com") return "vendas";
  if (emailLower === "gestao@heinz.com") return "gestao";
  if (emailLower === "backoffice@fcom.com.br") return "backoffice";
  
  return null;
}

// Função para determinar a rota inicial baseado na role
function getInitialPathForRole(role: UserRole): string {
  switch (role) {
    case "vendas":
      return "/home";
    case "gestao":
      return "/dashboard";
    case "backoffice":
      return "/admin";
    default:
      return "/home";
  }
}

// Função para obter o nome do usuário baseado no email
function getNameFromEmail(email: string): string {
  const emailLower = email.toLowerCase();
  
  if (emailLower.includes("vendas")) return "Vendedor Heinz";
  if (emailLower.includes("gestao") || emailLower.includes("admin")) return "Gestor Heinz";
  if (emailLower.includes("backoffice") || emailLower.includes("fcom")) return "Backoffice FCom";
  
  // Extrair nome do email
  const name = email.split("@")[0];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);

  const login = (email: string): { success: boolean; redirectPath: string } => {
    const role = getRoleFromEmail(email);
    
    if (!role) {
      return { success: false, redirectPath: "/login" };
    }

    const newUser: AuthUser = {
      email,
      name: getNameFromEmail(email),
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    };

    setUser(newUser);
    const redirectPath = getInitialPathForRole(role);
    
    return { success: true, redirectPath };
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

// Configuração de navegação baseada na role
export interface NavItem {
  href: string;
  label: string;
  icon: string; // Nome do ícone (será resolvido no Layout)
}

export function getNavItemsForRole(role: UserRole | null): NavItem[] {
  if (!role) return [];

  switch (role) {
    case "vendas":
      return [
        { href: "/home", label: "Home", icon: "Home" },
        { href: "/catalogo", label: "Prêmios", icon: "Gift" },
        { href: "/ranking", label: "Ranking", icon: "Trophy" },
      ];
    case "gestao":
      return [
        { href: "/dashboard", label: "Dashboard", icon: "BarChart3" },
      ];
    case "backoffice":
      return [
        { href: "/admin", label: "Backoffice", icon: "Settings" },
      ];
    default:
      return [];
  }
}
