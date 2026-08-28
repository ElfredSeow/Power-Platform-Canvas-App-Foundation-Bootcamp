import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronLeft, ChevronRight, Printer, Menu, BookOpen, LayoutGrid, Monitor, FileCode, Download, FolderArchive } from "lucide-react";
import { DeckType } from "@/types/slides";
import { cn } from "@/lib/utils";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrevious: () => void;
  onNext: () => void;
  activeDeck: DeckType;
  onDeckChange: (deck: DeckType) => void;
  onPrint: () => void;
}

const SlideNavigation = ({
  currentSlide,
  totalSlides,
  onPrevious,
  onNext,
  activeDeck,
  onDeckChange,
  onPrint,
}: SlideNavigationProps) => {
  const navigate = useNavigate();

  return (
    <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-sm border-b border-border print:hidden">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Deck Switcher */}
          <div className="flex-1 flex items-center">
          <div className="flex items-center gap-1 p-1 bg-muted rounded-lg">
            <button
              onClick={() => onDeckChange('overview')}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                activeDeck === 'overview'
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Bootcamp Overview
            </button>
            <button
              onClick={() => onDeckChange('hands-on')}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                activeDeck === 'hands-on'
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              Hands-On Lab
            </button>
          </div>
          </div>

          {/* Slide Counter */}
          <div className="text-sm text-muted-foreground">
            Slide <span className="font-bold text-foreground">{currentSlide}</span> of{" "}
            <span className="font-bold text-foreground">{totalSlides}</span>
          </div>

          {/* Navigation Controls */}
          <div className="flex-1 flex items-center gap-2 justify-end">
            <Button
              variant="outline"
              size="sm"
              onClick={onPrevious}
              disabled={currentSlide === 1}
              className="gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={onNext}
              disabled={currentSlide === totalSlides}
              className="gap-1"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
            <div className="w-px h-6 bg-border mx-2" />
            <Button
              variant="outline"
              size="sm"
              onClick={onPrint}
              className="gap-1"
            >
              <Printer className="h-4 w-4" />
              Print / Export
            </Button>
            <div className="w-px h-6 bg-border mx-2" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-1">
                  <Menu className="h-4 w-4" />
                  Resources
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => navigate("/contents")}>
                  <BookOpen className="h-4 w-4 mr-2" />
                  Table of Contents
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/dictionary")}>
                  <LayoutGrid className="h-4 w-4 mr-2" />
                  Controls Dictionary
                </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/designer-tour")}>
                  <Monitor className="h-4 w-4 mr-2" />
                  Designer Tour
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate("/app-answers")}>
                  <FileCode className="h-4 w-4 mr-2" />
                  App Answers
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <a href="/documents/Power_Platform_Bootcamp_Deck.pdf" download className="flex items-center">
                    <Download className="h-4 w-4 mr-2" />
                    Bootcamp Deck (PDF)
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/documents/Power_Platform_Lab_Day_1.pdf" download className="flex items-center">
                    <Download className="h-4 w-4 mr-2" />
                    Hands-On Lab Guide (PDF)
                  </a>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <a href="/downloads/Power_Apps_Foundation_Bootcamp_815SQN.zip" download className="flex items-center">
                    <FolderArchive className="h-4 w-4 mr-2" />
                    Bootcamp Files (ZIP)
                  </a>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SlideNavigation;
