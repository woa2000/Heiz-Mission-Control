import { Layout } from "@/components/game/Layout";
import { RankingList } from "@/components/game/RankingList";
import { MOCK_RANKING, MOCK_USER } from "@/lib/mockData";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import trophyIcon from "@/assets/trophy.png";

export default function RankingPage() {
  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
           <img src={trophyIcon} alt="Trophy" className="w-24 h-24 mx-auto mb-4 drop-shadow-2xl animate-float" />
           <h1 className="font-heading text-3xl font-bold text-slate-900">Ranking Geral</h1>
           <p className="text-slate-500">Veja quem está liderando a corrida no Q1.</p>
        </div>

        <Card className="p-1 border-slate-200 shadow-lg bg-white/50 backdrop-blur-sm">
          <Tabs defaultValue="territory" className="w-full">
            <div className="p-4 border-b border-slate-100 flex justify-center">
              <TabsList className="grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="territory">Meu Território</TabsTrigger>
                <TabsTrigger value="general">Geral Nacional</TabsTrigger>
              </TabsList>
            </div>
            
            <TabsContent value="territory" className="p-4 m-0">
               <div className="mb-4 flex items-center justify-between text-sm text-slate-400 px-4">
                 <span>Posição</span>
                 <span>Pontuação</span>
               </div>
               <RankingList data={MOCK_RANKING} currentUserId={MOCK_USER.id} />
            </TabsContent>
            
            <TabsContent value="general" className="p-4 m-0">
              <div className="text-center py-12 text-slate-500">
                <p>O ranking nacional será atualizado em breve.</p>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </Layout>
  );
}
