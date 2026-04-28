import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { FileText, CheckCircle, Clock, Calendar } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function UserDashboard() {
  const { user } = useAuth();

  const [papers, setPapers] = useState([]);
  const [conferences, setConferences] = useState([]);
  const [schedule, setSchedule] = useState([]);

  // 🔥 FETCH REAL DATA FROM BACKEND
  useEffect(() => {
    fetch("http://localhost:8080/api/papers")
      .then(res => res.json())
      .then(data => setPapers(data))
      .catch(err => console.error(err));

    fetch("http://localhost:8080/api/conferences")
      .then(res => res.json())
      .then(data => setConferences(data))
      .catch(err => console.error(err));

    fetch("http://localhost:8080/api/sessions")
      .then(res => res.json())
      .then(data => setSchedule(data))
      .catch(err => console.error(err));
  }, []);

  const myPapers = papers.filter((p) => p.authorId === user?.id || p.authorName === user?.name);

  const accepted = myPapers.filter((p) => p.status === "accepted").length;

  const pending = myPapers.filter(
    (p) => p.status === "pending" || p.status === "under_review"
  ).length;

  const registered = conferences.length; // or customize if needed

  

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Welcome back, {user?.name?.split(" ")[0]}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Here's your conference activity overview
        </p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Papers" value={myPapers.length} icon={<FileText className="w-5 h-5" />} />
        <StatCard title="Accepted" value={accepted} icon={<CheckCircle className="w-5 h-5" />} />
        <StatCard title="Pending" value={pending} icon={<Clock className="w-5 h-5" />} />
        <StatCard title="Registered" value={registered} icon={<Calendar className="w-5 h-5" />} />
      </div>

      {/* DATA SECTIONS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* PAPERS */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">My Submissions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {myPapers.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-4">
                No submissions yet
              </p>
            ) : (
              myPapers.map((p) => (
                <div key={p.id} className="flex items-center justify-between py-2 border-b border-border">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-foreground truncate">
                      {p.title}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {p.description}
                    </p>
                  </div>
                  <StatusBadge status={p.status || "pending"} />
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* SESSIONS */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Upcoming Sessions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {schedule.slice(0, 4).map((s) => (
              <div key={s.id} className="flex items-start gap-3 py-2 border-b border-border">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {s.topic}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {s.speaker} · {s.conference?.title}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>
    </div>
  );
}