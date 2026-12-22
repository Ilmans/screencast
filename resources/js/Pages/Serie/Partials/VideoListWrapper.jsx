import React from "react";
import VideoList from "../VideoList";

function VideoListWrapper({ serie }) {
    return (
        <div className="max-w-3xl">
            <div className="mb-5 flex items-end justify-between gap-4">
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    Daftar video
                </h2>
                <span className="text-sm text-muted-foreground">
                    {serie.videos_count} video
                </span>
            </div>
            <div className="overflow-hidden rounded-xl border border-border/80 bg-card/40 px-4">
                <VideoList serie={serie} />
            </div>
        </div>
    );
}

export default VideoListWrapper;
