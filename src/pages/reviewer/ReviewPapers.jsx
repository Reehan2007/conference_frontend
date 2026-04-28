import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ClipboardCheck } from "lucide-react";
import { toast } from "sonner";

export default function ReviewPapers() {
  const { user } = useAuth();
  const { papers, reviews, addReview } = useData();
  const [open, setOpen] = useState(null);
  const [score, setScore] = useState(7);
  const [comments, setComments] = useState("");

  const pendingPapers = papers.filter((p) => p.status === "under_review" || p.status === "pending");

  const handleSubmitReview = (paperId) => {
    if (!comments.trim()) return;
    addReview({ paperId, reviewerId: user.id, reviewerName: user.name, score, comments });
    setComments("");
    setScore(7);
    setOpen(null);
    toast.success("Review submitted!");
  };

  if (pendingPapers.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-foreground">Review Papers</h2>
          <p className="text-sm text-muted-foreground mt-1">Submit reviews for assigned papers</p>
        </div>
        <EmptyState title="No papers to review" description="Check back later for new assignments" icon={<ClipboardCheck className="w-6 h-6 text-muted-foreground" />} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Review Papers</h2>
        <p className="text-sm text-muted-foreground mt-1">Submit reviews for assigned papers</p>
      </div>

      <div className="space-y-4">
        {pendingPapers.map((p) => {
          const existing = reviews.filter((r) => r.paperId === p.id);
          return (
            <Card key={p.id} className="hover:shadow-elevated transition-shadow">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">{p.title}</h3>
                      <StatusBadge status={p.status} />
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">By {p.authorName} · {p.submittedAt}</p>
                    <p className="text-sm text-muted-foreground line-clamp-2">{p.abstract}</p>
                    {existing.length > 0 && (
                      <p className="text-xs text-success font-medium mt-2">{existing.length} review(s) submitted</p>
                    )}
                  </div>
                  <Dialog open={open === p.id} onOpenChange={(o) => setOpen(o ? p.id : null)}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="shrink-0">
                        <ClipboardCheck className="w-4 h-4 mr-2" />Write Review
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader><DialogTitle>Review: {p.title}</DialogTitle></DialogHeader>
                      <div className="space-y-4 pt-2">
                        <div className="space-y-2">
                          <Label>Score: <span className="font-bold text-primary">{score}/10</span></Label>
                          <input
                            type="range"
                            min={1}
                            max={10}
                            value={score}
                            onChange={(e) => setScore(Number(e.target.value))}
                            className="w-full accent-primary"
                          />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>Poor</span><span>Excellent</span>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Comments</Label>
                          <Textarea value={comments} onChange={(e) => setComments(e.target.value)} placeholder="Provide detailed feedback..." rows={5} />
                        </div>
                        <Button className="w-full" onClick={() => handleSubmitReview(p.id)} disabled={!comments.trim()}>Submit Review</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
