import { Layout } from "@/components/game/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Users, 
  Target, 
  Trophy, 
  TrendingUp, 
  BarChart as BarChartIcon, 
  PieChart as PieChartIcon,
  MapPin
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from "recharts";

const PIE_DATA = [
  { name: "Meta Batida", value: 45, color: "#D6232E" },
  { name: "Em Progresso", value: 35, color: "#FFC20E" },
  { name: "Abaixo da Meta", value: 20, color: "#94a3b8" },
];

const TERRITORY_DATA = [
  { name: "SP - Capital", performance: 88, sellers: 24 },
  { name: "RJ - Capital", performance: 82, sellers: 18 },
  { name: "MG - BH", performance: 75, sellers: 15 },
  { name: "SUL - PR", performance: 92, sellers: 12 },
  { name: "NE - PE", performance: 68, sellers: 10 },
];

export default function DashboardPage() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto space-y-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-slate-900">Dashboard Gerencial</h1>
          <p className="text-slate-500">Visão macro de performance da campanha - Quarter 1</p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KpiCard 
            title="Total Participantes" 
            value="123" 
            sub="100% Ativos" 
            icon={<Users className="w-5 h-5 text-blue-600" />}
            color="blue"
          />
          <KpiCard 
            title="Taxa de Adesão" 
            value="98.2%" 
            sub="+2.4% vs semana anterior" 
            icon={<Target className="w-5 h-5 text-green-600" />}
            color="green"
          />
          <KpiCard 
            title="Meta Atingida" 
            value="45%" 
            sub="55 vendedores bateram meta" 
            icon={<Trophy className="w-5 h-5 text-yellow-600" />}
            color="yellow"
          />
          <KpiCard 
            title="Velocidade Resgate" 
            value="D+3" 
            sub="Tempo médio de resgate" 
            icon={<TrendingUp className="w-5 h-5 text-red-600" />}
            color="red"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Pie Chart: Goal Distribution */}
          <Card className="border-slate-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-lg font-bold font-heading">Status das Metas</CardTitle>
              <PieChartIcon className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={PIE_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {PIE_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36}/>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Bar Chart: Territory Performance */}
          <Card className="border-slate-100 shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
              <CardTitle className="text-lg font-bold font-heading">Performance por Território (%)</CardTitle>
              <BarChartIcon className="w-4 h-4 text-slate-400" />
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TERRITORY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="name" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                    <Tooltip 
                      cursor={{fill: '#f8fafc'}}
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}}
                    />
                    <Bar dataKey="performance" fill="#D6232E" radius={[4, 4, 0, 0]} barSize={40} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Table */}
        <Card className="border-slate-100 shadow-sm overflow-hidden">
          <CardHeader className="bg-slate-50/50 border-b border-slate-100">
            <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-slate-400" />
                <CardTitle className="text-lg font-bold font-heading">Ranking de Territórios</CardTitle>
            </div>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4 font-bold">Território</th>
                  <th className="px-6 py-4 font-bold">Vendedores</th>
                  <th className="px-6 py-4 font-bold">Performance Média</th>
                  <th className="px-6 py-4 font-bold">Líder Regional</th>
                  <th className="px-6 py-4 font-bold text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TERRITORY_DATA.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{row.name}</td>
                    <td className="px-6 py-4 text-slate-600">{row.sellers}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-full max-w-[100px] h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${row.performance}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-900">{row.performance}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                        {["Ana Silva", "Carlos Souza", "Beatriz Lima", "João Pedro", "Marcos Oliveira"][i]}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                        row.performance >= 80 ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                      }`}>
                        {row.performance >= 80 ? "Alta" : "Média"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
}

function KpiCard({ title, value, sub, icon, color }: { title: string, value: string, sub: string, icon: React.ReactNode, color: string }) {
    return (
        <Card className="border-slate-100 shadow-sm hover:border-primary/20 transition-all cursor-default">
            <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{title}</span>
                    <div className="p-2 bg-slate-50 rounded-lg">
                        {icon}
                    </div>
                </div>
                <div className="flex flex-col">
                    <span className="text-2xl font-bold text-slate-900 font-heading">{value}</span>
                    <span className="text-xs text-slate-400 mt-1">{sub}</span>
                </div>
            </CardContent>
        </Card>
    );
}
