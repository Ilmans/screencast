import { Link, usePage } from "@inertiajs/react";
import React from "react";
import { convertSecondsToMinutes } from "../../../../lib/Helper";
import LockIcon from "@/Components/Icons/LockIcon";
import UnlockIcon from "@/Components/Icons/UnlockIcon";

function VideoListInWatch({ serie, activeVideo }) {
    const { isUserSubscribed } = usePage().props;
    const { user } = usePage().props.auth;

    return (
        <ul aria-label="Daftar episode" className="space-y-1 px-2">
            {serie.videos.map((video, index) => {
                const isActive = activeVideo.id === video.id;
                const isLocked =
                    !user ||
                    (!user.is_admin &&
                        video.access_level === "premium" &&
                        !isUserSubscribed);

                return (
                    <li key={video.id}>
                        <Link
                            href={route("serie.watch", [
                                serie.slug,
                                video.id,
                            ])}
                            aria-current={isActive ? "step" : undefined}
                            className={`group flex min-h-12 items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                                isActive
                                    ? "bg-muted text-foreground ring-1 ring-inset ring-border/70"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            }`}
                        >
                            <span
                                className={`w-5 shrink-0 text-center text-xs tabular-nums ${
                                    isActive
                                        ? "font-semibold text-foreground"
                                        : "text-muted-foreground"
                                }`}
                            >
                                {index + 1}
                            </span>
                            <span className="min-w-0 flex-1 truncate font-medium">
                                {video.title}
                            </span>
                            <span className="flex shrink-0 items-center gap-1.5 text-xs tabular-nums text-muted-foreground">
                                {convertSecondsToMinutes(video.duration_seconds)}
                                {isLocked ? (
                                    <LockIcon
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                ) : (
                                    <UnlockIcon
                                        aria-hidden="true"
                                        className="size-4"
                                    />
                                )}
                            </span>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}

export default VideoListInWatch;
