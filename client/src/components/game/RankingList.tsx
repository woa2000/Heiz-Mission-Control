import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import trophyIcon from "@/assets/trophy.png";

interface RankingItem {
  id: number;
  name: string;
  territory: string;
  sales: number;
  avatar: string;
}

interface RankingListProps {
  data: RankingItem[];
  currentUserId: string;
}

export function RankingList({ data, currentUserId }: RankingListProps) {
  return (
    <div className="space-y-3">
      {data.map((user, index) => {
        const isTop3 = index < 3;
        const isMe = user.id.toString() === currentUserId || user.name === "Rafael Sales"; // Mock check
        
        return (
          <div 
            key={user.id}
            className={`
              relative flex items-center gap-4 p-4 rounded-xl transition-all
              ${isMe 
                ? "bg-primary/5 border-2 border-primary/20 shadow-md transform scale-[1.02] z-10" 
                : "bg-white border border-slate-100 hover:shadow-md hover:border-slate-200"}
            `}
          >
            <div className={`
              flex-shrink-0 w-8 h-8 flex items-center justify-center font-bold text-lg
              ${index === 0 ? "text-yellow-500 text-2xl" : 
                index === 1 ? "text-slate-400 text-xl" : 
                index === 2 ? "text-amber-700 text-xl" : "text-slate-400"}
            `}>
              {index + 1}
            </div>

            <Avatar className={`h-12 w-12 border-2 ${isMe ? "border-primary" : "border-white shadow-sm"}`}>
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
            </Avatar>

            <div className="flex-1 min-w-0">
              <h4 className={`font-semibold truncate ${isMe ? "text-primary" : "text-slate-900"}`}>
                {user.name} {isMe && "(Você)"}
              </h4>
              <p className="text-sm text-slate-500 truncate">{user.territory}</p>
            </div>

            <div className="text-right">
              <span className="block font-heading font-bold text-slate-900">{user.sales} pts</span>
              {index === 0 && (
                <div className="absolute -top-3 -right-2">
                   <img src={trophyIcon} className="w-8 h-8 animate-bounce" alt="Winner" />
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
