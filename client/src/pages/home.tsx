import { Layout } from "@/components/game/Layout";
import { ScarcityWidget } from "@/components/game/ScarcityWidget";
import { GameProgressBar } from "@/components/game/ProgressBar";
import { RankingList } from "@/components/game/RankingList";
import { PrizeCard } from "@/components/game/PrizeCard";
import { Button } from "@/components/ui/button";
import { MOCK_USER, MOCK_PRIZES, MOCK_MISSIONS, MOCK_RANKING } from "@/lib/mockData";
import { ArrowRight, Star } from "lucide-react";
import { Link } from "wouter";
import heroMap from "@/assets/hero-map.png";

export default function HomePage() {
  // Use first prize stock for the widget demo
  const featuredPrizeStock = MOCK_PRIZES[0].stock; 
  const activeMission = MOCK_MISSIONS[0];

  return (
    <Layout>
      <div className="max-w-md mx-auto md:max-w-5xl">
        
        {/* Welcome Section with Hero Graphic */}
        <section className="mb-8 relative rounded-3xl overflow-hidden bg-slate-900 text-white shadow-2xl">
           <img 
             src={heroMap} 
             alt="Game Map" 
             className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-overlay"
           />
           <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent" />
           
           <div className="relative z-10 p-8 md:p-12">
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-wider mb-4 text-yellow-300">
               <Star className="w-3 h-3 fill-yellow-300" /> Quarter 1: Aceleração
             </div>
             <h1 className="font-heading text-3xl md:text-5xl font-bold mb-2">
               Olá, {MOCK_USER.name.split(" ")[0]}!
             </h1>
             <p className="text-slate-300 text-lg max-w-lg">
               Sua missão está ativa. Você está a <span className="text-white font-bold">{MOCK_USER.target - MOCK_USER.currentSales} pontos</span> de garantir seu prêmio.
             </p>
           </div>
        </section>

        {/* Scarcity Widget */}
        <ScarcityWidget stockCount={featuredPrizeStock} />

        {/* Progress & Stats Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="md:col-span-2 space-y-6">
            <GameProgressBar current={MOCK_USER.currentSales} target={MOCK_USER.target} />
            
            {/* Active Mission Card */}
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110" />
              
              <h3 className="text-lg font-bold font-heading mb-1 text-slate-900">Missão Ativa: {activeMission.title}</h3>
              <p className="text-slate-500 text-sm mb-4">{activeMission.description}</p>
              
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-md">
                   {activeMission.reward}
                </span>
                <Button variant="link" className="text-slate-900 p-0 h-auto font-bold group-hover:translate-x-1 transition-transform">
                  Ver detalhes <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </div>

          <div className="md:col-span-1">
             <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm h-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-heading font-bold text-slate-900">Top Ranking</h3>
                  <Link href="/ranking" className="text-xs font-medium text-primary hover:underline">Ver completo</Link>
                </div>
                <RankingList data={MOCK_RANKING.slice(0, 3)} currentUserId={MOCK_USER.id} />
             </div>
          </div>
        </div>

        {/* Catalog Teaser */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-heading text-2xl font-bold text-slate-900">Prêmios em Destaque</h2>
            <Link href="/catalogo">
              <Button variant="outline" className="rounded-full">Ver todos</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {MOCK_PRIZES.slice(0, 3).map(prize => (
              <PrizeCard key={prize.id} prize={prize} userPoints={MOCK_USER.points} />
            ))}
          </div>
        </section>

      </div>
    </Layout>
  );
}
