import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useData } from "@/contexts/DataContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";

export default function SubmitPaper() {
  const { user } = useAuth();
  const { addPaper } = useData();
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [file, setFile] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title || !abstract) return;
    setSubmitting(true);
    addPaper({ title, abstract, authorId: user?.id, authorName: user?.name });
    toast.success("Paper submitted successfully!");
    setTitle("");
    setAbstract("");
    setFile("");
    setSubmitting(false);
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground">Submit Paper</h2>
        <p className="text-sm text-muted-foreground mt-1">Submit your research paper for review</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">Paper Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Enter paper title" required />
            </div>

            <div className="space-y-2">
              <Label htmlFor="abstract">Abstract</Label>
              <Textarea id="abstract" value={abstract} onChange={(e) => setAbstract(e.target.value)} placeholder="Provide a brief summary of your paper..." rows={6} required />
              <p className="text-xs text-muted-foreground">{abstract.length}/2000 characters</p>
            </div>

            <div className="space-y-2">
              <Label>Upload Paper (optional)</Label>
              <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                <p className="text-sm text-muted-foreground">
                  {file ? file : "Click or drag to upload PDF"}
                </p>
                <input type="file" className="hidden" accept=".pdf" onChange={(e) => setFile(e.target.files?.[0]?.name || "")} />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={submitting}>
              {submitting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Send className="w-4 h-4 mr-2" />}
              Submit Paper
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
