import { Card, CardContent } from "@/components/ui/card";
import { FileText } from "lucide-react";

export function EmptyState({ title, description, icon }) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-12 text-center">
        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4">
          {icon || <FileText className="w-6 h-6 text-muted-foreground" />}
        </div>
        <h3 className="font-semibold text-foreground mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
      </CardContent>
    </Card>
  );
}
