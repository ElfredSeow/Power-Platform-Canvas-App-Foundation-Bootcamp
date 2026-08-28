import { useState, ComponentType } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Check, Copy, Clock } from "lucide-react";
import { appAnswerSnippets } from "@/data/appAnswers";
import { useToast } from "@/hooks/use-toast";
import HomeScreenSim from "@/components/simulators/HomeScreenSim";
import SubmitInvoiceSim from "@/components/simulators/SubmitInvoiceSim";
import ViewInvoicesSim from "@/components/simulators/ViewInvoicesSim";

const simulatorMap: Record<number, ComponentType> = {
  1: HomeScreenSim,
  2: SubmitInvoiceSim,
  3: ViewInvoicesSim,
};

const AppAnswers = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const handleCopy = async (id: number, code: string) => {
    await navigator.clipboard.writeText(code);
    setCopiedId(id);
    toast({ title: "Copied!", description: "YAML code copied to clipboard." });
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm" onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Slides
            </Button>
            <h1 className="text-xl font-bold">App Answers — Power Apps YAML Code</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 space-y-8 max-w-6xl">
        <p className="text-muted-foreground text-center">
          Copy and paste these YAML snippets directly into your Power Apps canvas app screens.
        </p>

        {appAnswerSnippets.map((snippet) => (
          <Card key={snippet.id}>
            <CardHeader>
              <CardTitle className="text-lg">{snippet.title}</CardTitle>
              <CardDescription>{snippet.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {(() => {
                const Sim = simulatorMap[snippet.id];
                return Sim ? <Sim /> : null;
              })()}
              {snippet.code ? (
                <>
                  <div className="flex justify-end mb-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCopy(snippet.id, snippet.code)}
                      className="gap-2"
                    >
                      {copiedId === snippet.id ? (
                        <>
                          <Check className="h-4 w-4 text-green-600" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copy Code
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 overflow-x-auto max-h-[500px] overflow-y-auto">
                    <pre className="p-4 text-sm font-mono text-foreground whitespace-pre">
                      <code>{snippet.code}</code>
                    </pre>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center gap-2 py-12 text-muted-foreground">
                  <Clock className="h-5 w-5" />
                  <span>Coming soon — check back later!</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default AppAnswers;
