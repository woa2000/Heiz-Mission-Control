import { Layout } from "@/components/game/Layout";
import { PrizeCard } from "@/components/game/PrizeCard";
import { MOCK_PRIZES, MOCK_USER } from "@/lib/mockData";
import { Filter } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function CatalogPage() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-slate-900">Catálogo de Prêmios</h1>
            <p className="text-slate-500">Troque seus pontos por recompensas exclusivas.</p>
          </div>
          
          <div className="flex items-center gap-2">
             <div className="bg-white px-4 py-2 rounded-full border shadow-sm flex items-center gap-2">
                <span className="text-sm font-medium text-slate-500">Seus Pontos:</span>
                <span className="text-lg font-bold text-primary font-mono">{MOCK_USER.points} pts</span>
             </div>
             <Button variant="outline" size="icon" className="rounded-full">
               <Filter className="w-4 h-4" />
             </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_PRIZES.map((prize) => (
            <PrizeCard key={prize.id} prize={prize} userPoints={MOCK_USER.points} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
