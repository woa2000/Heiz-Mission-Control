import { Prize } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { Lock, CheckCircle2, AlertCircle } from "lucide-react";
import { Link } from "wouter";

interface PrizeCardProps {
  prize: Prize;
  userPoints: number;
}

export function PrizeCard({ prize, userPoints }: PrizeCardProps) {
  const canAfford = userPoints >= prize.requiredPoints;
  const isOutOfStock = prize.stock === 0;
  const isLowStock = prize.stock > 0 && prize.stock < 5;

  return (
    <div className={`
      group relative flex flex-col bg-white rounded-2xl overflow-hidden border transition-all duration-300
      ${isOutOfStock 
        ? "border-slate-200 grayscale opacity-80" 
        : canAfford 
          ? "border-green-200 shadow-md hover:shadow-xl hover:border-green-400 hover:-translate-y-1" 
          : "border-slate-200 shadow-sm hover:shadow-md"}
    `}>
      {/* Status Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {isLowStock && !isOutOfStock && (
           <span className="bg-secondary text-secondary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-sm animate-pulse">
             Restam {prize.stock}!
           </span>
        )}
        {isOutOfStock && (
           <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
             Esgotado
           </span>
        )}
        {prize.isExclusive && (
           <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
             Exclusivo
           </span>
        )}
      </div>

      {/* Image Container */}
      <div className="aspect-[4/3] w-full bg-slate-50 relative overflow-hidden flex items-center justify-center p-6">
        <img 
          src={prize.imageUrl} 
          alt={prize.title} 
          className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110 drop-shadow-lg"
        />
        
        {!canAfford && !isOutOfStock && (
          <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[1px] flex items-center justify-center">
            <div className="bg-white/90 p-3 rounded-full shadow-lg">
              <Lock className="w-6 h-6 text-slate-400" />
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-heading font-semibold text-slate-900 line-clamp-2 mb-2 group-hover:text-primary transition-colors">
          {prize.title}
        </h3>
        
        <div className="mt-auto pt-4 flex items-center justify-between border-t border-slate-50">
          <div className="flex flex-col">
            <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Meta</span>
            <span className={`font-mono font-bold ${canAfford ? "text-green-600" : "text-slate-400"}`}>
              {prize.requiredPoints} pts
            </span>
          </div>

          <Link href={`/catalogo/${prize.id}`}>
            <Button 
              size="sm" 
              variant={canAfford && !isOutOfStock ? "default" : "secondary"}
              className={`rounded-full px-6 font-bold transition-all ${canAfford && !isOutOfStock ? "shadow-lg shadow-red-200" : ""}`}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? "Esgotado" : canAfford ? "Resgatar" : "Ver Detalhes"}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
