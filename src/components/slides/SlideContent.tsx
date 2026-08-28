import { Slide } from "@/types/slides";
import VideoPlaceholder from "./VideoPlaceholder";
import HotspotImage from "./HotspotImage";
import CodeBlock from "./CodeBlock";
import { Download } from "lucide-react";

interface SlideContentProps {
  slide: Slide;
  isOverview?: boolean;
}

const SlideContent = ({ slide, isOverview = false }: SlideContentProps) => {
  return (
    <div className="space-y-8 print:space-y-6">
      {/* Slide Header */}
      <div className="text-center pb-6 border-b border-border print:border-b-0">
        {slide.exerciseNumber !== undefined && (
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
            Exercise {slide.exerciseNumber}
          </span>
        )}
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-2 print:text-2xl">{slide.title}</h1>
        {slide.subtitle && (
          <p className="text-lg text-muted-foreground">{slide.subtitle}</p>
        )}
      </div>

      {/* Video Placeholder */}
      {slide.videoPlaceholder && (
        <div className="print:hidden">
          <VideoPlaceholder title={`Demo: ${slide.title}`} />
        </div>
      )}

      {/* Download Links */}
      {slide.downloadLinks && slide.downloadLinks.length > 0 && (
        <div className="flex flex-wrap gap-3 justify-center">
          {slide.downloadLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              download
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
            >
              <Download className="h-5 w-5" />
              {link.label}
            </a>
          ))}
        </div>
      )}

      {/* Steps */}
      {slide.steps.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              {isOverview ? (
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              )}
            </span>
            {isOverview ? "Key Points" : "Step-by-Step Instructions"}
          </h2>

          <div className="space-y-8">
            {slide.steps.map((step) => (
              <div key={step.stepNumber} className="flex gap-4">
                {isOverview ? (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <circle cx="10" cy="10" r="4" />
                    </svg>
                  </div>
                ) : (
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                    {step.stepNumber}
                  </div>
                )}
                <div className="flex-1 space-y-4">
                  <p className="text-foreground leading-relaxed pt-2">{step.instruction}</p>
                  {step.imagePlaceholder && step.hotspots && (
                    <HotspotImage
                      imagePlaceholder={step.imagePlaceholder}
                      imageSrc={step.imageSrc}
                      hotspots={step.hotspots}
                      alt={`Step ${step.stepNumber}: ${step.instruction}`}
                    />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Code Snippets */}
      {slide.codeSnippets && slide.codeSnippets.length > 0 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
            </span>
            Code Snippets
          </h2>

          <div className="space-y-4">
            {slide.codeSnippets.map((snippet) => (
              <CodeBlock key={snippet.id} snippet={snippet} />
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {slide.notes && (
        <div className="rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 p-4">
          <div className="flex gap-3">
            <span className="text-xl">📝</span>
            <div>
              <h3 className="font-medium text-amber-900 dark:text-amber-100 mb-1">Note</h3>
              <p className="text-sm text-amber-800 dark:text-amber-200">{slide.notes}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SlideContent;
