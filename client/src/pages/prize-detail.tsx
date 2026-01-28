import { Layout } from "@/components/game/Layout";
import { MOCK_PRIZES, MOCK_USER } from "@/lib/mockData";
import { Button } from "@/components/ui/button";
import { useRoute } from "wouter";
import { ArrowLeft, Check, AlertCircle, Package, Truck, Lock } from "lucide-react";
import { Link } from "wouter";
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function PrizeDetailPage() {
  const [match, params] = useRoute("/catalogo/:id");
  const prize = MOCK_PRIZES.find(p => p.id === params?.id);
  const { toast } = useToast();
  const [isRedeeming, setIsRedeeming] = useState(false);

  if (!prize) return <div>Prêmio não encontrado</div>;

  const canAfford = MOCK_USER.points >= prize.requiredPoints;
  const isOutOfStock = prize.stock === 0;

  const handleRedeem = () => {
    setIsRedeeming(true);
    
    // Simulate API call
    setTimeout(() => {
        setIsRedeeming(false);
        // In a real app we would update state here.
        // For prototype, just show success toast.
        toast({
            title: "🎉 Resgate realizado com sucesso!",
            description: "Você garantiu seu prêmio. Verifique seu e-mail para os próximos passos.",
            className: "bg-green-50 border-green-200 text-green-900"
        });
    }, 2000);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <Link href="/catalogo">
          <Button variant="ghost" className="mb-6 pl-0 hover:bg-transparent hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" /> Voltar para o Catálogo
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12">
          {/* Left Column: Image */}
          <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm flex items-center justify-center relative overflow-hidden aspect-square">
            <div className="absolute inset-0 bg-radial-gradient from-slate-50 to-transparent opacity-50" />
            <img 
              src={prize.imageUrl} 
              alt={prize.title} 
              className="w-full h-full object-contain relative z-10 hover:scale-105 transition-transform duration-500" 
            />
            {isOutOfStock && (
                <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm z-20 flex items-center justify-center">
                    <span className="bg-white text-slate-900 px-6 py-3 rounded-full font-bold text-xl shadow-xl transform -rotate-12">
                        ESGOTADO
                    </span>
                </div>
            )}
          </div>

          {/* Right Column: Details */}
          <div className="flex flex-col justify-center">
             {prize.stock < 5 && prize.stock > 0 && (
                <div className="inline-flex items-center gap-2 text-amber-600 font-bold mb-4 bg-amber-50 px-3 py-1 rounded-full w-fit">
                    <AlertCircle className="w-4 h-4" />
                    Restam apenas {prize.stock} unidades!
                </div>
             )}

             <h1 className="font-heading text-3xl md:text-4xl font-bold text-slate-900 mb-4 leading-tight">
                {prize.title}
             </h1>

             <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                {prize.description}
             </p>

             <div className="bg-slate-50 rounded-2xl p-6 mb-8 border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-slate-500 font-medium">Pontos Necessários</span>
                    <span className="text-2xl font-bold font-mono text-slate-900">{prize.requiredPoints} pts</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Seus Pontos</span>
                    <span className={`text-xl font-bold font-mono ${canAfford ? "text-green-600" : "text-red-500"}`}>
                        {MOCK_USER.points} pts
                    </span>
                </div>
                {!canAfford && (
                    <div className="mt-4 text-xs text-red-500 font-medium text-center bg-red-50 py-2 rounded-lg">
                        Faltam {prize.requiredPoints - MOCK_USER.points} pontos para desbloquear.
                    </div>
                )}
             </div>

             {/* Action Button */}
             <AlertDialog>
                <AlertDialogTrigger asChild>
                    <Button 
                        size="lg" 
                        className={`w-full h-14 text-lg font-bold rounded-xl shadow-lg transition-all transform hover:-translate-y-1 
                            ${canAfford && !isOutOfStock 
                                ? "bg-primary hover:bg-primary/90 shadow-red-200" 
                                : "bg-slate-200 text-slate-400 cursor-not-allowed shadow-none hover:translate-y-0"}`}
                        disabled={!canAfford || isOutOfStock}
                    >
                        {isOutOfStock 
                            ? "Produto Esgotado" 
                            : canAfford 
                                ? "Resgatar Recompensa" 
                                : "Bloqueado"}
                        
                        {canAfford && !isOutOfStock && <Package className="ml-2 w-5 h-5" />}
                        {!canAfford && !isOutOfStock && <Lock className="ml-2 w-5 h-5" />}
                    </Button>
                </AlertDialogTrigger>
                
                {canAfford && !isOutOfStock && (
                    <AlertDialogContent>
                        <AlertDialogHeader>
                        <AlertDialogTitle>Confirmar Resgate</AlertDialogTitle>
                        <AlertDialogDescription>
                            Você está prestes a trocar <strong>{prize.requiredPoints} pontos</strong> pelo item <strong>{prize.title}</strong>.
                            <br/><br/>
                            ⚠️ Esta ação não pode ser desfeita e o estoque será debitado imediatamente.
                        </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                        <AlertDialogCancel>Cancelar</AlertDialogCancel>
                        <AlertDialogAction 
                            onClick={handleRedeem}
                            className="bg-primary hover:bg-primary/90"
                        >
                            Confirmar Resgate
                        </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                )}
             </AlertDialog>

             <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
                <Truck className="w-4 h-4" />
                <span>Frete grátis para todo o Brasil. Prazo de 15 dias úteis.</span>
             </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
