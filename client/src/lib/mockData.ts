import { useState } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "PARTICIPANT" | "ADMIN" | "STAKEHOLDER";
  territory: string;
  points: number;
  target: number;
  currentSales: number;
}

export interface Prize {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  stock: number;
  requiredPoints: number; // or sales volume
  isExclusive: boolean;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  reward: string;
  deadline: string;
  status: "active" | "completed" | "locked";
  progress: number;
}

export const MOCK_USER: User = {
  id: "u1",
  name: "Rafael Sales",
  email: "vendedor@heinz.com",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rafael",
  role: "PARTICIPANT",
  territory: "São Paulo - Capital",
  points: 850,
  target: 1200,
  currentSales: 850, // 70.8%
};

export const MOCK_PRIZES: Prize[] = [
  {
    id: "p1",
    title: "Kit Churrasco Heinz Premium",
    description: "Um kit completo com avental, facas profissionais e a linha completa de molhos Heinz para o seu churrasco.",
    imageUrl: "/src/assets/mystery-box.png", // Using our generated asset as placeholder for now or specific product
    stock: 3,
    requiredPoints: 1200,
    isExclusive: true,
  },
  {
    id: "p2",
    title: "iPhone 15 Pro",
    description: "O smartphone mais desejado do ano para os top performers.",
    imageUrl: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=800&auto=format&fit=crop&q=60",
    stock: 5,
    requiredPoints: 1200,
    isExclusive: false,
  },
  {
    id: "p3",
    title: "Voucher Viagem R$ 5.000",
    description: "Escolha seu destino e aproveite suas férias merecidas.",
    imageUrl: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=60",
    stock: 0, // Out of stock
    requiredPoints: 1200,
    isExclusive: false,
  },
  {
    id: "p4",
    title: "Smartwatch Series 9",
    description: "Tecnologia e saúde no seu pulso.",
    imageUrl: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&auto=format&fit=crop&q=60",
    stock: 12,
    requiredPoints: 1200,
    isExclusive: false,
  }
];

export const MOCK_MISSIONS: Mission[] = [
  {
    id: "m1",
    title: "Aceleração de Ketchup",
    description: "Venda 20% a mais de Ketchup Picante esta semana.",
    reward: "+50 pontos extras",
    deadline: "2 dias restantes",
    status: "active",
    progress: 65,
  },
  {
    id: "m2",
    title: "Positivação de Clientes",
    description: "Positive 5 novos PDVs na sua região.",
    reward: "Badge Explorador",
    deadline: "5 dias restantes",
    status: "active",
    progress: 20,
  }
];

export const MOCK_RANKING = [
  { id: 1, name: "Ana Silva", territory: "SP - Interior", sales: 1450, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ana" },
  { id: 2, name: "Carlos Souza", territory: "RJ - Capital", sales: 1380, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos" },
  { id: 3, name: "Beatriz Lima", territory: "MG - Sul", sales: 1320, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Beatriz" },
  { id: 4, name: "Rafael Sales", territory: "SP - Capital", sales: 850, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Rafael" }, // Current User
  { id: 5, name: "João Pedro", territory: "PR - Curitiba", sales: 820, avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Joao" },
];
