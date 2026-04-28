import { useData } from "@/contexts/DataContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, User } from "lucide-react";

export default function ViewSchedule() {
  const { schedule } = useData();

  const trackColors = {
    Keynote: "bg-primary/10 text-primary",
    Workshop: "bg-success/10 text-success",
    Papers: "bg-info/10 text-info",
    Panel: "bg-warning/10 text-warning",
    Social: "bg-muted text-muted-foreground",
  };

  const sorted = [...schedule].sort((a, b) => new Date(a.time).getTime() - new Date(b.time).getTime());

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Conference Schedule</h2>
        <p className="text-sm text-muted-foreground mt-1">View all sessions and events</p>
      </div>

      <div className="space-y-3">
        {sorted.map((s) => (
          <Card key={s.id} className="hover:shadow-elevated transition-shadow">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="hidden sm:flex flex-col items-center justify-center w-16 h-16 rounded-lg bg-muted text-center">
                <span className="text-lg font-bold text-foreground">{new Date(s.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-foreground text-sm">{s.title}</h3>
                  {s.track && <Badge variant="secondary" className={`text-xs ${trackColors[s.track] || ""}`}>{s.track}</Badge>}
                </div>
                <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1 sm:hidden"><Clock className="w-3 h-3" />{new Date(s.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{s.room}</span>
                  {s.speaker && <span className="flex items-center gap-1"><User className="w-3 h-3" />{s.speaker}</span>}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
