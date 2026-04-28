import { useData } from "@/contexts/DataContext";
import { StatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CheckCircle, XCircle } from "lucide-react";
import { toast } from "sonner";

export default function ManagePapers() {
  const { papers, updatePaperStatus } = useData();

  const handleAction = (id, status) => {
    updatePaperStatus(id, status);
    toast.success(`Paper ${status} successfully`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Manage Papers</h2>
        <p className="text-sm text-muted-foreground mt-1">Review and manage submitted papers</p>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead className="hidden md:table-cell">Author</TableHead>
                <TableHead className="hidden sm:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {papers.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium text-sm text-foreground">{p.title}</p>
                      <p className="text-xs text-muted-foreground line-clamp-1 md:hidden">{p.authorName}</p>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm text-muted-foreground">{p.authorName}</TableCell>
                  <TableCell className="hidden sm:table-cell text-sm text-muted-foreground">{p.submittedAt}</TableCell>
                  <TableCell><StatusBadge status={p.status} /></TableCell>
                  <TableCell className="text-right">
                    {(p.status === "pending" || p.status === "under_review") && (
                      <div className="flex gap-1 justify-end">
                        <Button size="sm" variant="ghost" className="text-success hover:text-success h-8" onClick={() => handleAction(p.id, "accepted")}>
                          <CheckCircle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive h-8" onClick={() => handleAction(p.id, "rejected")}>
                          <XCircle className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
