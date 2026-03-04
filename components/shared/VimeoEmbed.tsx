"use client";

interface VimeoEmbedProps {
  videoId: string;
  title?: string;
}

export function VimeoEmbed({ videoId, title = "Video" }: VimeoEmbedProps) {
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg">
      <iframe
        src={`https://player.vimeo.com/video/${videoId}?badge=0&autopause=0&player_id=0`}
        className="absolute inset-0 w-full h-full"
        frameBorder="0"
        allow="autoplay; fullscreen; picture-in-picture"
        title={title}
      />
    </div>
  );
}
