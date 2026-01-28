import React from "react";
import { Link, useLocation } from "wouter";
import { useAuth, getNavItemsForRole } from "@/lib/authContext";
import { Bell, Menu, User as UserIcon, Home, Trophy, Gift, LogOut, BarChart3, Settings } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

// Mapeamento de ícones por nome
const iconMap: Record<string, React.ReactNode> = {
  Home: <Home className="w-4 h-4" />,
  Gift: <Gift className="w-4 h-4" />,
  Trophy: <Trophy className="w-4 h-4" />,
  BarChart3: <BarChart3 className="w-4 h-4" />,
  Settings: <Settings className="w-4 h-4" />,
};

export function Layout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path: string) => location === path;

  // Obter itens de navegação baseado na role do usuário
  const navItems = getNavItemsForRole(user?.role || null);

  const handleLogout = () => {
    logout();
    setLocation("/login");
  };

  // Se não há usuário logado, não mostrar o layout (ou redirecionar)
  if (!user) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans relative overflow-x-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-primary rounded-full blur-3xl opacity-50" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-white/20 bg-white/60 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[400px]">
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <MobileLink 
                      key={item.href} 
                      href={item.href} 
                      active={isActive(item.href)}
                    >
                      {item.label}
                    </MobileLink>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
            
            <Link href={navItems[0]?.href || "/home"} className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center transform rotate-3">
                <span className="text-white font-bold text-xl">H</span>
              </div>
              <span className="font-heading font-bold text-xl tracking-tight hidden sm:block text-slate-900">
                Mission Control
              </span>
            </Link>
          </div>

          {/* Desktop Nav - Dinâmico baseado na role */}
          <nav className="hidden md:flex items-center gap-1 mx-6">
            {navItems.map((item) => (
              <NavLink 
                key={item.href}
                href={item.href} 
                icon={iconMap[item.icon] || <Home className="w-4 h-4" />}
                active={isActive(item.href)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative text-slate-600 hover:text-primary hover:bg-red-50">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-red-500 rounded-full animate-pulse" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full overflow-hidden border-2 border-white shadow-sm hover:ring-2 hover:ring-primary/20 transition-all">
                  <Avatar className="h-full w-full">
                    <AvatarImage src={user.avatar} alt={user.name} />
                    <AvatarFallback>{user.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                    <span className="text-xs text-primary font-medium capitalize">
                      {user.role === "vendas" && "Vendas"}
                      {user.role === "gestao" && "Gestão"}
                      {user.role === "backoffice" && "Backoffice"}
                    </span>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <UserIcon className="mr-2 h-4 w-4" />
                  <span>Perfil</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600 focus:text-red-600 cursor-pointer">
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-6 z-10 relative">
        {children}
      </main>
    </div>
  );
}

function NavLink({ href, active, children, icon }: { href: string; active: boolean; children: React.ReactNode; icon: React.ReactNode }) {
  return (
    <Link href={href}>
      <span className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
        active 
          ? "bg-primary text-white shadow-md shadow-red-200 scale-105" 
          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
      }`}>
        {icon}
        {children}
      </span>
    </Link>
  );
}

function MobileLink({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
    return (
      <Link href={href}>
        <span className={`block px-4 py-3 rounded-lg text-lg font-medium transition-colors ${
          active 
            ? "bg-primary/10 text-primary border-l-4 border-primary" 
            : "text-slate-600 hover:bg-slate-100"
        }`}>
          {children}
        </span>
      </Link>
    );
  }