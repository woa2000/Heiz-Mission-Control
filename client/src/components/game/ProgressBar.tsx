import { Progress } from "@/components/ui/progress";
import { useEffect, useState } from "react";
import targetIcon from "@/assets/target.png";

interface ProgressBarProps {
  current: number;
  target: number;
}

export function GameProgressBar({ current, target }: ProgressBarProps) {
  const percentage = Math.min(100, (current / target) * 100);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    // Simple animation on mount
    const timer = setTimeout(() => setAnimatedProgress(percentage), 300);
    return () => clearTimeout(timer);
  }, [percentage]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 relative overflow-visible mt-8">
      <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg z-10">
        Status da Missão
      </div>

      <div className="flex justify-between items-end mb-2 mt-2 pr-20">
        <div>
          <span className="text-3xl font-heading font-bold text-primary">{Math.round(percentage)}%</span>
          <span className="text-slate-400 text-sm font-medium ml-2">concluído</span>
        </div>
        <div className="text-right">
            <div className="text-sm text-slate-500 font-medium">Meta: {target} pts</div>
            <div className="text-xs text-slate-400">Faltam {target - current} pts</div>
        </div>
      </div>

      <div className="relative h-6 w-full bg-slate-100 rounded-full overflow-hidden inner-shadow">
        <div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 to-red-600 transition-all duration-1000 ease-out rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)]"
          style={{ width: `${animatedProgress}%` }}
        >
          {/* Animated striped pattern overlay */}
          <div className="absolute inset-0 w-full h-full bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[progress-stripes_1s_linear_infinite]" />
        </div>
      </div>

      {/* Floating Target Icon at the end */}
      <div 
        className="absolute top-1/2 right-4 transform -translate-y-1/2 w-16 h-16 pointer-events-none opacity-20 md:opacity-100 transition-opacity"
      >
         <img src={targetIcon} alt="Target" className="w-full h-full object-contain animate-float" />
      </div>
    </div>
  );
}
