import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function MySubmissions() {
  const { user } = useAuth();
  const { papers, reviews } = useData();
  const myPapers = papers.filter((p) => p.authorId === user?.id);

  if (myPapers.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">My Submissions</h2>
          <p className="text-sm text-muted-foreground mt-1">Track your paper submissions</p>
        </div>
        <EmptyState title="No submissions yet" description="Submit your first paper to get started" icon={<FileText className="w-6 h-6 text-muted-foreground" />} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">My Submissions</h2>
        <p className="text-sm text-muted-foreground mt-1">Track your paper submissions</p>
      </div>

      <div className="space-y-4">
        {myPapers.map((p) => {
          const paperReviews = reviews.filter((r) => r.paperId === p.id);
          return (
            <Card key={p.id}>
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground">{p.title}</h3>
                    <p className="text-xs text-muted-foreground mt-1">Submitted: {p.submittedAt}</p>
                  </div>
                  <StatusBadge status={p.status} />
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2">{p.abstract}</p>
                {paperReviews.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border space-y-2">
                    <p className="text-xs font-medium text-foreground">Reviews:</p>
                    {paperReviews.map((r) => (
                      <div key={r.id} className="bg-muted/50 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-foreground">{r.reviewerName}</span>
                          <span className="text-xs font-bold text-primary">{r.score}/10</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{r.comments}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
