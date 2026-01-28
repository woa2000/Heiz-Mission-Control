import { Flame } from "lucide-react";

interface ScarcityWidgetProps {
  stockCount: number;
}

export function ScarcityWidget({ stockCount }: ScarcityWidgetProps) {
  const isUrgent = stockCount < 5;

  return (
    <div className={`
      relative overflow-hidden rounded-2xl p-6 mb-6
      transition-all duration-500 transform hover:scale-[1.01]
      ${isUrgent 
        ? "bg-secondary text-secondary-foreground shadow-lg shadow-yellow-200" 
        : "bg-white border border-slate-100 shadow-sm"}
    `}>
      {/* Pulse Effect for Urgency */}
      {isUrgent && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-yellow-400 opacity-20 animate-pulse" />
        </div>
      )}

      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className={`
            p-3 rounded-full flex items-center justify-center shadow-inner
            ${isUrgent ? "bg-yellow-100 text-yellow-700" : "bg-slate-100 text-slate-500"}
          `}>
            <Flame className={`w-8 h-8 ${isUrgent ? "animate-bounce" : ""}`} fill={isUrgent ? "currentColor" : "none"} />
          </div>
          <div>
            <h3 className={`font-heading font-bold text-lg md:text-xl leading-tight ${isUrgent ? "text-slate-900" : "text-slate-700"}`}>
              {isUrgent ? "🔥 Corre! O estoque está acabando!" : "Prêmios disponíveis"}
            </h3>
            <p className={`text-sm ${isUrgent ? "text-slate-800 font-medium" : "text-slate-500"}`}>
              {isUrgent 
                ? `Restam apenas ${stockCount} boxes misteriosas. Garanta a sua!` 
                : "Bata sua meta para resgatar recompensas exclusivas."}
            </p>
          </div>
        </div>
        
        {isUrgent && (
          <div className="hidden md:block">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900 text-white font-bold text-sm shadow-xl">
               Últimas unidades!
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
