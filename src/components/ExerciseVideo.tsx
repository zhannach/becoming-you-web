import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

type ExerciseVideoProps = {
  exerciseTitle: string;
  videoId: string | null;
  videoTitle: string | null;
  channel: string | null;
  startSeconds: number;
};

const ExerciseVideo = ({ exerciseTitle, videoId, videoTitle, channel, startSeconds }: ExerciseVideoProps) => {
  if (!videoId || !/^[A-Za-z0-9_-]{11}$/.test(videoId)) return null;

  const start = Math.max(0, Math.floor(startSeconds));
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}${start ? `&t=${start}s` : ""}`;

  return (
    <figure className="mt-4 space-y-2">
      <div className="aspect-video w-full overflow-hidden rounded-lg border border-border bg-muted">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?start=${start}&rel=0&playsinline=1`}
          title={`${exerciseTitle} — video demonstration`}
          className="h-full w-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <div className="min-w-0 flex-1 text-xs text-muted-foreground">
          <p className="break-words">{videoTitle || exerciseTitle}</p>
          {channel && <p className="mt-0.5 break-words">{channel}</p>}
        </div>
        <Button variant="link" size="sm" asChild className="h-auto shrink-0 px-0 text-xs">
          <a href={watchUrl} target="_blank" rel="noopener noreferrer" aria-label={`Watch ${exerciseTitle} on YouTube`}>
            Watch on YouTube <ExternalLink aria-hidden="true" />
          </a>
        </Button>
      </figcaption>
    </figure>
  );
};

export default ExerciseVideo;