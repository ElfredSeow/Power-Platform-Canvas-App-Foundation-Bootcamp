import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BookOpen, Wrench } from "lucide-react";
import { overviewDeck } from "@/data/overviewSlides";
import { handsOnDeck } from "@/data/handsOnSlides";

const TableOfContents = () => {
  const navigate = useNavigate();

  // Group hands-on slides by exercise number
  const exerciseGroups = handsOnDeck.slides.reduce((acc, slide, index) => {
    const exerciseNum = slide.exerciseNumber || 0;
    if (!acc[exerciseNum]) {
      acc[exerciseNum] = [];
    }
    acc[exerciseNum].push({ ...slide, slideIndex: index });
    return acc;
  }, {} as Record<number, (typeof handsOnDeck.slides[0] & { slideIndex: number })[]>);

  const handleNavigate = (deck: "overview" | "hands-on", slideIndex: number) => {
    navigate(`/?deck=${deck}&slide=${slideIndex + 1}`);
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
            <h1 className="text-xl font-bold">Table of Contents</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Overview Deck */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary" />
                Bootcamp Overview
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {overviewDeck.description}
              </p>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {overviewDeck.slides.map((slide, index) => (
                  <li key={slide.id}>
                    <button
                      onClick={() => handleNavigate("overview", index)}
                      className="w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors flex items-center gap-3"
                    >
                      <span className="text-sm font-medium text-muted-foreground w-6">
                        {index + 1}.
                      </span>
                      <span className="text-sm">{slide.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Hands-On Lab Deck */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5 text-primary" />
                Hands-On Lab
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                {handsOnDeck.description}
              </p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {Object.entries(exerciseGroups).map(([exerciseNum, slides]) => (
                  <div key={exerciseNum}>
                    <h3 className="font-semibold text-sm text-primary mb-2">
                      Exercise {exerciseNum}: {slides[0]?.subtitle?.split(":")[0] || ""}
                    </h3>
                    <ul className="space-y-1 ml-2">
                      {slides.map((slide) => (
                        <li key={slide.id}>
                          <button
                            onClick={() => handleNavigate("hands-on", slide.slideIndex)}
                            className="w-full text-left px-3 py-1.5 rounded-md hover:bg-muted transition-colors flex items-center gap-3 text-sm"
                          >
                            <span className="text-muted-foreground w-6">
                              {slide.slideIndex + 1}.
                            </span>
                            <span className="truncate">{slide.title}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TableOfContents;
