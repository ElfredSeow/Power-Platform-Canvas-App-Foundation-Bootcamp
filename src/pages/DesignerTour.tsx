import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, X } from "lucide-react";
import { designerAreas } from "@/data/designerAreas";

const DesignerTour = () => {
  const navigate = useNavigate();
  const [selectedArea, setSelectedArea] = useState<number | null>(null);

  const selectedData = selectedArea
    ? designerAreas.find((a) => a.id === selectedArea)
    : null;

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
            <h1 className="text-xl font-bold">Power Apps Designer Tour</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <p className="text-muted-foreground mb-6 text-center max-w-2xl mx-auto">
          Click on the numbered areas to learn about each part of the Power Apps Studio interface.
        </p>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Mock Designer Interface */}
          <div className="lg:col-span-2">
            <div className="border border-border rounded-lg overflow-visible bg-muted/30">
              {/* Title Bar */}
              <div className="bg-muted px-4 py-2 flex items-center justify-between border-b border-border">
                <div className="flex items-center gap-2 text-sm">
                  <span className="font-semibold text-primary">Power Apps</span>
                  <span className="text-muted-foreground">|</span>
                  <span>My Canvas App</span>
                </div>
                <span className="text-xs text-muted-foreground">Environment: Default</span>
              </div>

              {/* Command Bar */}
              <div className="bg-background px-4 py-2 flex items-center justify-between border-b border-border">
                <div className="flex items-center gap-3">
                  <HotspotButton id={1} selected={selectedArea} onClick={setSelectedArea}>
                    <span className="text-xs">← Back | ↶ ↷ | + Insert | Add data</span>
                  </HotspotButton>
                </div>
                <div>
                  <HotspotButton id={2} selected={selectedArea} onClick={setSelectedArea}>
                    <span className="text-xs">▶ Preview | Share | Save | Publish</span>
                  </HotspotButton>
                </div>
              </div>

              {/* Formula Bar */}
              <div className="bg-background px-4 py-2 border-b border-border">
                <HotspotButton id={4} selected={selectedArea} onClick={setSelectedArea}>
                  <span className="text-xs font-mono">Fill ▼ = fx  Color.White</span>
                </HotspotButton>
              </div>

              {/* Main Content */}
              <div className="flex min-h-[400px]">
                {/* Left Sidebar */}
                <div className="w-12 bg-muted/50 border-r border-border flex flex-col items-center py-2 gap-2">
                  <HotspotButton id={5} selected={selectedArea} onClick={setSelectedArea}>
                    <div className="w-8 h-8 rounded bg-background flex items-center justify-center text-xs">📁</div>
                  </HotspotButton>
                  <div className="w-8 h-8 rounded bg-background flex items-center justify-center text-xs">➕</div>
                  <div className="w-8 h-8 rounded bg-background flex items-center justify-center text-xs">📊</div>
                  <div className="mt-auto">
                    <HotspotButton id={9} selected={selectedArea} onClick={setSelectedArea}>
                      <div className="w-8 h-8 rounded bg-background flex items-center justify-center text-xs">⚙️</div>
                    </HotspotButton>
                  </div>
                </div>

                {/* Tree View */}
                <div className="w-48 bg-background border-r border-border p-2">
                  <HotspotButton id={3} selected={selectedArea} onClick={setSelectedArea}>
                    <div className="text-xs">
                      <p className="font-semibold mb-2">Tree view</p>
                      <div className="space-y-1 text-muted-foreground">
                        <p className="pl-2">▼ Screen1</p>
                        <p className="pl-6">Header_Rectangle</p>
                        <p className="pl-6">Title_Label</p>
                        <p className="pl-6">Gallery1</p>
                        <p className="pl-6">Button1</p>
                      </div>
                    </div>
                  </HotspotButton>
                </div>

                {/* Canvas Area */}
                <div className="flex-1 bg-muted/20 p-4 flex flex-col">
                  <HotspotButton id={6} selected={selectedArea} onClick={setSelectedArea} className="flex-1">
                    <div className="h-full border-2 border-dashed border-border rounded-lg flex flex-col items-center justify-center gap-4">
                      <div className="text-center">
                        <p className="font-semibold mb-1">Canvas Area</p>
                        <p className="text-xs text-muted-foreground">Design your app here</p>
                      </div>
                      <HotspotButton id={7} selected={selectedArea} onClick={setSelectedArea}>
                        <div className="border-2 border-primary bg-background p-4 rounded">
                          <span className="text-xs">Selected Control</span>
                        </div>
                      </HotspotButton>
                    </div>
                  </HotspotButton>

                  {/* Screen Tabs */}
                  <div className="mt-2 pt-2 border-t border-border">
                    <HotspotButton id={10} selected={selectedArea} onClick={setSelectedArea}>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="px-3 py-1 bg-background rounded border border-border">Screen1</span>
                        <span className="px-3 py-1 bg-muted rounded">Screen2</span>
                        <span className="text-muted-foreground">+</span>
                      </div>
                    </HotspotButton>
                  </div>
                </div>

                {/* Properties Panel */}
                <div className="w-56 bg-background border-l border-border p-3">
                  <HotspotButton id={8} selected={selectedArea} onClick={setSelectedArea}>
                    <div className="text-xs">
                      <p className="font-semibold mb-3">Properties</p>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Fill</span>
                          <span className="px-2 py-0.5 bg-muted rounded">White</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Font</span>
                          <span>Segoe UI</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">FontSize</span>
                          <span>14</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">FontWeight</span>
                          <span>Normal</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">X</span>
                          <span>100</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Y</span>
                          <span>50</span>
                        </div>
                      </div>
                    </div>
                  </HotspotButton>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-background px-4 py-2 border-t border-border flex justify-end">
                <HotspotButton id={11} selected={selectedArea} onClick={setSelectedArea}>
                  <span className="text-xs text-muted-foreground">──────── 40% ────────</span>
                </HotspotButton>
              </div>
            </div>
          </div>

          {/* Info Panel */}
          <div className="lg:col-span-1">
            {selectedData ? (
              <Card className="sticky top-24">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                        {selectedData.id}
                      </span>
                      <CardTitle className="text-lg">{selectedData.name}</CardTitle>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedArea(null)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{selectedData.description}</p>

                  <div className="mb-4">
                    <h4 className="font-semibold text-sm mb-2">Tips:</h4>
                    <ul className="text-sm space-y-1">
                      {selectedData.tips.map((tip, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {selectedData.properties && (
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Key Properties:</h4>
                      <div className="bg-muted/50 rounded-lg p-3">
                        <ul className="text-xs space-y-1 font-mono">
                          {selectedData.properties.map((prop, index) => (
                            <li key={index} className="text-muted-foreground">
                              {prop}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ) : (
              <Card className="sticky top-24">
                <CardContent className="py-12 text-center">
                  <p className="text-muted-foreground">
                    Click on any numbered area in the designer to learn more about it.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

interface HotspotButtonProps {
  id: number;
  selected: number | null;
  onClick: (id: number) => void;
  children: React.ReactNode;
  className?: string;
}

const HotspotButton = ({ id, selected, onClick, children, className = "" }: HotspotButtonProps) => {
  const isSelected = selected === id;

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick(id);
      }}
      className={`relative group ${className}`}
    >
      <div
        className={`absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold z-50 transition-all ${
          isSelected
            ? "bg-primary text-primary-foreground scale-110"
            : "bg-primary/80 text-primary-foreground group-hover:bg-primary group-hover:scale-110"
        }`}
      >
        {id}
      </div>
      <div
        className={`p-2 rounded border transition-all ${
          isSelected
            ? "border-primary bg-primary/5"
            : "border-transparent hover:border-primary/50 hover:bg-primary/5"
        }`}
      >
        {children}
      </div>
    </button>
  );
};

export default DesignerTour;
