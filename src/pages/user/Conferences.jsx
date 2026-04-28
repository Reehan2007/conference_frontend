import { useData } from "@/contexts/DataContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, CheckCircle } from "lucide-react";
import { toast } from "sonner";

export default function Conferences() {
  const { conferences, toggleConferenceRegistration } = useData();

  const handleToggle = (id, registered) => {
    toggleConferenceRegistration(id);
    toast.success(registered ? "Unregistered from conference" : "Registered for conference!");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Conferences</h2>
        <p className="text-sm text-muted-foreground mt-1">Browse and register for upcoming conferences</p>
      </div>

      <div className="space-y-4">
        {conferences.map((c) => (
          <Card key={c.id} className="hover:shadow-elevated transition-shadow">
            <CardContent className="p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{c.name}</h3>
                    {c.registered && <Badge className="bg-success/10 text-success border-success/20" variant="outline"><CheckCircle className="w-3 h-3 mr-1" />Registered</Badge>}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{c.date}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{c.location}</span>
                  </div>
                </div>
                <Button
                  variant={c.registered ? "outline" : "default"}
                  onClick={() => handleToggle(c.id, c.registered)}
                  className="shrink-0"
                >
                  {c.registered ? "Unregister" : "Register"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
