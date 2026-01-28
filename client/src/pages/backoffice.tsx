import { Layout } from "@/components/game/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Users, 
  Upload, 
  Settings, 
  Plus, 
  Search, 
  Mail, 
  FileSpreadsheet,
  Award,
  MoreVertical,
  CheckCircle2
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BackofficePage() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-slate-900">Backoffice Heinz</h1>
            <p className="text-slate-500">Gestão administrativa e operacional da campanha.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl border-slate-200">
              <Mail className="w-4 h-4 mr-2" />
              Disparo em Massa
            </Button>
            <Button className="rounded-xl bg-primary shadow-lg shadow-red-200">
              <Plus className="w-4 h-4 mr-2" />
              Nova Meta
            </Button>
          </div>
        </div>

        <Tabs defaultValue="participants" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-3 bg-slate-100/50 p-1 mb-6">
            <TabsTrigger value="participants" className="rounded-lg">Participantes</TabsTrigger>
            <TabsTrigger value="prizes" className="rounded-lg">Prêmios & Estoque</TabsTrigger>
            <TabsTrigger value="imports" className="rounded-lg">Importações</TabsTrigger>
          </TabsList>

          {/* Participants Tab */}
          <TabsContent value="participants">
            <Card className="border-slate-100 shadow-sm overflow-hidden">
              <CardHeader className="border-b border-slate-100 flex flex-row items-center justify-between">
                <div className="relative w-full max-w-sm">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <Input placeholder="Buscar por nome, e-mail ou território..." className="pl-10 h-10 border-slate-200" />
                </div>
                <Button variant="ghost" size="icon" className="text-slate-400">
                  <Settings className="w-5 h-5" />
                </Button>
              </CardHeader>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
                    <tr>
                      <th className="px-6 py-4">Nome</th>
                      <th className="px-6 py-4">Território</th>
                      <th className="px-6 py-4">Status Meta</th>
                      <th className="px-6 py-4 text-center">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {[
                      { name: "Ana Silva", territory: "SP - Interior", status: "Bateu", color: "text-green-600 bg-green-50" },
                      { name: "Carlos Souza", territory: "RJ - Capital", status: "92%", color: "text-blue-600 bg-blue-50" },
                      { name: "Beatriz Lima", territory: "MG - BH", status: "75%", color: "text-amber-600 bg-amber-50" },
                      { name: "Rafael Sales", territory: "SP - Capital", status: "88%", color: "text-blue-600 bg-blue-50" },
                      { name: "João Pedro", territory: "PR - Curitiba", status: "Bateu", color: "text-green-600 bg-green-50" },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                        <td className="px-6 py-4 text-slate-600">{row.territory}</td>
                        <td className="px-6 py-4">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${row.color}`}>
                            {row.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-center">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                                <MoreVertical className="w-4 h-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Editar</DropdownMenuItem>
                              <DropdownMenuItem>Ver Extrato</DropdownMenuItem>
                              <DropdownMenuItem className="text-red-600">Remover</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </TabsContent>

          {/* Prizes Tab */}
          <TabsContent value="prizes">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Kit Churrasco Heinz", stock: 3, total: 50, points: 1200 },
                  { title: "iPhone 15 Pro", stock: 5, total: 10, points: 5000 },
                  { title: "Voucher Viagem", stock: 0, total: 5, points: 10000 },
                ].map((prize, i) => (
                  <Card key={i} className="border-slate-100 shadow-sm overflow-hidden group">
                    <div className="h-32 bg-slate-100 flex items-center justify-center p-4">
                      <Award className="w-12 h-12 text-slate-300 transition-transform group-hover:scale-110" />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-slate-900 mb-2">{prize.title}</h3>
                      <div className="flex justify-between items-center text-sm mb-4">
                        <span className="text-slate-500">Estoque:</span>
                        <span className={`font-bold ${prize.stock === 0 ? "text-red-500" : prize.stock < 5 ? "text-amber-500" : "text-slate-900"}`}>
                          {prize.stock} / {prize.total}
                        </span>
                      </div>
                      <Button variant="outline" className="w-full rounded-lg border-slate-200 text-xs h-8">
                        Gerenciar Estoque
                      </Button>
                    </CardContent>
                  </Card>
                ))}
             </div>
          </TabsContent>

          {/* Imports Tab */}
          <TabsContent value="imports">
            <Card className="border-slate-100 shadow-sm">
              <CardContent className="p-12 text-center">
                <div className="max-w-sm mx-auto space-y-6">
                  <div className="h-24 w-24 bg-slate-50 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-slate-200">
                    <Upload className="w-8 h-8 text-slate-400" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-slate-900">Upload de Resultados</h3>
                    <p className="text-sm text-slate-500">Arraste sua planilha .xlsx ou .csv para atualizar as metas e pontos dos vendedores.</p>
                  </div>
                  <Button className="w-full bg-slate-900 hover:bg-slate-800 rounded-xl py-6 h-auto font-bold">
                    <FileSpreadsheet className="w-5 h-5 mr-2" />
                    Selecionar Arquivo
                  </Button>
                  <p className="text-[10px] text-slate-400">Formatos aceitos: .xlsx, .csv. Tamanho máx: 10MB.</p>
                </div>
              </CardContent>
              <div className="border-t border-slate-100 p-6 bg-slate-50/50">
                <h4 className="text-xs font-bold text-slate-500 uppercase mb-4">Últimas Importações</h4>
                <div className="space-y-3">
                  {[
                    { file: "metas_q1_v2.xlsx", date: "Hoje, 09:45", user: "Admin", status: "Sucesso" },
                    { file: "vendas_janeiro.csv", date: "Ontem, 16:20", user: "FCom", status: "Sucesso" },
                  ].map((imp, i) => (
                    <div key={i} className="flex items-center justify-between bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                      <div className="flex items-center gap-3">
                        <FileSpreadsheet className="w-5 h-5 text-green-600" />
                        <div className="flex flex-col">
                          <span className="text-sm font-medium text-slate-900">{imp.file}</span>
                          <span className="text-[10px] text-slate-400">{imp.date} por {imp.user}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-500" />
                        <span className="text-xs font-bold text-green-600 uppercase">{imp.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
