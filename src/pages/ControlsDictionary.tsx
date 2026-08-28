import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Lightbulb, ExternalLink } from "lucide-react";
import { controlsData } from "@/data/controlsReference";

const colorClasses: Record<string, string> = {
  green: "border-t-green-500",
  teal: "border-t-teal-500",
  purple: "border-t-purple-500",
};

const headerColorClasses: Record<string, string> = {
  green: "text-green-600 dark:text-green-400",
  teal: "text-teal-600 dark:text-teal-400",
  purple: "text-purple-600 dark:text-purple-400",
};

const ControlsDictionary = () => {
  const navigate = useNavigate();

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
            <h1 className="text-xl font-bold">Power Apps Controls Dictionary</h1>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground mb-8 text-center max-w-2xl mx-auto">
          A quick reference guide to all the Power Apps controls used in this training.
          Each control has a specific purpose and common use cases.
        </p>

        {/* Controls Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {controlsData.map((category) => (
            <div key={category.name}>
              <h2 className={`text-lg font-bold mb-4 ${headerColorClasses[category.color]}`}>
                {category.name}
              </h2>
              <div className="space-y-4">
                {category.controls.map((control) => (
                  <Card
                    key={control.name}
                    className={`border-t-4 ${colorClasses[category.color]}`}
                  >
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{control.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">
                        {control.description}
                      </p>
                      <div>
                        <p className="text-xs font-medium text-foreground mb-1">
                          Common Uses:
                        </p>
                        <ul className="text-xs text-muted-foreground space-y-0.5">
                          {control.commonUses.map((use, index) => (
                            <li key={index} className="flex items-center gap-1">
                              <span className="w-1 h-1 rounded-full bg-muted-foreground" />
                              {use}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Pro Tip Section */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-6">
            <div className="flex items-start gap-4">
              <div className="p-2 rounded-full bg-primary/10">
                <Lightbulb className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-2">Pro Tip for Beginners</h3>
                <p className="text-muted-foreground">
                  Start by learning <strong>Label</strong>, <strong>Button</strong>, and <strong>Text Input</strong> controls first.
                  These three controls are used in almost every Power App and will help you understand how controls work together.
                  Once you're comfortable with these, move on to <strong>Gallery</strong> for displaying data and <strong>Edit Form</strong> for data entry.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Power Fx Toolkit Reference */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold mb-2">Power Fx Toolkit Reference</h2>
          <p className="text-muted-foreground mb-4">
            Explore the full Power Fx function library below, or{" "}
            <a
              href="https://www.powerlibs.com/library/powerfx-toolkit"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline inline-flex items-center gap-1"
            >
              open in a new tab <ExternalLink className="h-3 w-3" />
            </a>
          </p>
          <div className="rounded-lg border border-border overflow-hidden">
            <iframe
              src="https://www.powerlibs.com/library/powerfx-toolkit"
              className="w-full"
              style={{ height: "600px" }}
              title="Power Fx Toolkit Reference"
              sandbox="allow-scripts allow-same-origin allow-popups"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlsDictionary;
