import { useData } from "@/contexts/DataContext";
import { StatCard } from "@/components/StatCard";
import { StatusBadge } from "@/components/StatusBadge";
import { FileText, CheckCircle, XCircle, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminDashboard() {
  const { papers, reviews, schedule } = useData();

  const total = papers.length;
  const accepted = papers.filter((p) => p.status === "accepted").length;
  const rejected = papers.filter((p) => p.status === "rejected").length;
  const pending = papers.filter((p) => p.status === "pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Admin Overview</h2>
        <p className="text-sm text-muted-foreground mt-1">Monitor conference submissions and activity</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Papers" value={total} icon={<FileText className="w-5 h-5" />} variant="primary" change="+3 this week" />
        <StatCard title="Accepted" value={accepted} icon={<CheckCircle className="w-5 h-5" />} variant="success" />
        <StatCard title="Rejected" value={rejected} icon={<XCircle className="w-5 h-5" />} variant="destructive" />
        <StatCard title="Pending Review" value={pending} icon={<Clock className="w-5 h-5" />} variant="warning" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Submissions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {papers.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-foreground truncate">{p.title}</p>
                  <p className="text-xs text-muted-foreground">{p.authorName} · {p.submittedAt}</p>
                </div>
                <StatusBadge status={p.status} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recent Reviews</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reviews.length === 0 ? (
              <p className="text-sm text-muted-foreground py-4 text-center">No reviews yet</p>
            ) : (
              reviews.slice(0, 4).map((r) => (
                <div key={r.id} className="py-2 border-b border-border last:border-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">{r.reviewerName}</p>
                    <span className="text-sm font-bold text-primary">{r.score}/10</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{r.comments}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Upcoming Sessions ({schedule.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {schedule.slice(0, 4).map((s) => (
              <div key={s.id} className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground">{s.title}</p>
                  <p className="text-xs text-muted-foreground">{s.room} · {s.track}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
