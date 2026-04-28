import { useData } from "@/contexts/DataContext";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useState } from "react";

const REVIEWERS = [
  { id: "3", name: "Prof. Emily Davis" },
  { id: "6", name: "Dr. Alan Turing" },
  { id: "7", name: "Dr. Grace Hopper" },
];

export default function AssignReviewers() {
  const { papers, reviews, assignReviewer } = useData();
  const [selections, setSelections] = useState({});

  const handleAssign = (paperId) => {
    const reviewerId = selections[paperId];
    if (!reviewerId) return;
    assignReviewer(paperId, reviewerId);
    toast.success("Reviewer assigned successfully");
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Assign Reviewers</h2>
        <p className="text-sm text-muted-foreground mt-1">Assign reviewers to submitted papers</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Paper</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden md:table-cell">Reviews</TableHead>
                <TableHead>Assign Reviewer</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {papers.map((p) => {
                const paperReviews = reviews.filter((r) => r.paperId === p.id);
                return (
                  <TableRow key={p.id}>
                    <TableCell>
                      <p className="font-medium text-sm text-foreground">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.authorName}</p>
                    </TableCell>
                    <TableCell><StatusBadge status={p.status} /></TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {paperReviews.length > 0 ? (
                        <span>{paperReviews.length} review(s) · Avg: {(paperReviews.reduce((a, r) => a + r.score, 0) / paperReviews.length).toFixed(1)}/10</span>
                      ) : "None"}
                    </TableCell>
                    <TableCell>
                      {p.status === "pending" && (
                        <div className="flex gap-2 items-center">
                          <Select value={selections[p.id] || ""} onValueChange={(v) => setSelections((s) => ({ ...s, [p.id]: v }))}>
                            <SelectTrigger className="w-40 h-8 text-xs"><SelectValue placeholder="Select..." /></SelectTrigger>
                            <SelectContent>
                              {REVIEWERS.map((r) => (
                                <SelectItem key={r.id} value={r.id}>{r.name}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Button size="sm" className="h-8" onClick={() => handleAssign(p.id)} disabled={!selections[p.id]}>Assign</Button>
                        </div>
                      )}
                      {p.status === "under_review" && <span className="text-xs text-muted-foreground">Assigned</span>}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
