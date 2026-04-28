import { useState } from "react";
import { useData } from "@/contexts/DataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Clock, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function ManageSchedule() {
  const { schedule, addScheduleItem, removeScheduleItem } = useData();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: "", time: "", endTime: "", room: "", speaker: "", track: "" });

  const handleAdd = () => {
    if (!form.title || !form.time || !form.room) return;
    addScheduleItem(form);
    setForm({ title: "", time: "", endTime: "", room: "", speaker: "", track: "" });
    setOpen(false);
    toast.success("Session added");
  };

  const handleRemove = (id) => {
    removeScheduleItem(id);
    toast.success("Session removed");
  };

  const trackColors = {
    Keynote: "bg-primary/10 text-primary",
    Workshop: "bg-success/10 text-success",
    Papers: "bg-info/10 text-info",
    Panel: "bg-warning/10 text-warning",
    Social: "bg-muted text-muted-foreground",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Conference Schedule</h2>
          <p className="text-sm text-muted-foreground mt-1">Create and manage sessions</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button><Plus className="w-4 h-4 mr-2" />Add Session</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add New Session</DialogTitle></DialogHeader>
            <div className="space-y-4 pt-2">
              <div className="space-y-2">
                <Label>Title</Label>
                <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} placeholder="Session title" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Start Time</Label>
                  <Input type="datetime-local" value={form.time} onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))} />
                </div>
                <div className="space-y-2">
                  <Label>End Time</Label>
                  <Input type="datetime-local" value={form.endTime} onChange={(e) => setForm((f) => ({ ...f, endTime: e.target.value }))} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Room</Label>
                  <Input value={form.room} onChange={(e) => setForm((f) => ({ ...f, room: e.target.value }))} placeholder="Room 201" />
                </div>
                <div className="space-y-2">
                  <Label>Track</Label>
                  <Input value={form.track} onChange={(e) => setForm((f) => ({ ...f, track: e.target.value }))} placeholder="Workshop" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Speaker (optional)</Label>
                <Input value={form.speaker} onChange={(e) => setForm((f) => ({ ...f, speaker: e.target.value }))} placeholder="Speaker name" />
              </div>
              <Button className="w-full" onClick={handleAdd}>Add Session</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {schedule.map((s) => (
          <Card key={s.id} className="group hover:shadow-elevated transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground text-sm">{s.title}</h3>
                    {s.track && (
                      <Badge variant="secondary" className={`text-xs ${trackColors[s.track] || ""}`}>
                        {s.track}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{new Date(s.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
                    <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{s.room}</span>
                  </div>
                  {s.speaker && <p className="text-xs text-muted-foreground">Speaker: {s.speaker}</p>}
                </div>
                <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive h-8 w-8" onClick={() => handleRemove(s.id)}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
