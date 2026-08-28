import { Play, Upload } from "lucide-react";

interface VideoPlaceholderProps {
  title: string;
}

const VideoPlaceholder = ({ title }: VideoPlaceholderProps) => {
  return (
    <div className="rounded-lg border-2 border-dashed border-border bg-muted/20 overflow-hidden">
      <div className="aspect-video flex flex-col items-center justify-center p-8">
        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Play className="w-8 h-8 text-primary ml-1" />
        </div>
        <h4 className="font-medium text-foreground mb-1">Video Demo Area</h4>
        <p className="text-sm text-muted-foreground text-center max-w-md">
          {title}
        </p>
        <div className="flex items-center gap-2 mt-4 text-xs text-muted-foreground">
          <Upload className="w-4 h-4" />
          <span>Supports MP4, WebM, or GIF</span>
        </div>
      </div>
    </div>
  );
};

export default VideoPlaceholder;
