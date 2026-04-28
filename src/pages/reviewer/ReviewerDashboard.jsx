import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ClipboardCheck, FileText, Star } from "lucide-react";

export default function ReviewerDashboard() {
  const { user } = useAuth();
  const { papers, reviews } = useData();

  const assigned = papers.filter((p) => p.reviewerId === user?.id);
  const myReviews = reviews.filter((r) => r.reviewerId === user?.id);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Reviewer Dashboard</h2>
        <p className="text-sm text-muted-foreground mt-1">Papers assigned to you for review</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Assigned Papers" value={assigned.length} icon={<FileText className="w-5 h-5" />} variant="primary" />
        <StatCard title="Completed Reviews" value={myReviews.length} icon={<ClipboardCheck className="w-5 h-5" />} variant="success" />
        <StatCard title="Avg Score Given" value={myReviews.length > 0 ? (myReviews.reduce((a, r) => a + r.score, 0) / myReviews.length).toFixed(1) : "—"} icon={<Star className="w-5 h-5" />} variant="warning" />
      </div>

      <div>
        <h3 className="font-semibold text-foreground mb-3">Your Reviews</h3>
        <div className="space-y-3">
          {myReviews.map((r) => {
            const paper = papers.find((p) => p.id === r.paperId);
            return (
              <Card key={r.id}>
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-medium text-foreground text-sm">{paper?.title}</p>
                      <p className="text-xs text-muted-foreground mt-1">{r.createdAt}</p>
                      <p className="text-sm text-muted-foreground mt-2">{r.comments}</p>
                    </div>
                    <span className="text-lg font-bold text-primary">{r.score}/10</span>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
