import { Link, router, usePage } from "@inertiajs/react";
import React from "react";
import { convertSecondsToMinutes } from "../../../lib/Helper";
import { LockIcon } from "../../../lib/Icon";
import { IconBookmark, IconCheck } from "@tabler/icons-react";

function VideoList({ serie, activeVideo = null }) {
    const isUserSubscribed = usePage().props.isUserSubscribed;
    const user = usePage().props.auth.user;

    return (
        <ul className="relative divide-y divide-dashed">
            {serie.videos.map((video, i) => {
                const isLocked =
                    !user ||
                    (!user.is_admin &&
                        video.access_level === "premium" &&
                        !isUserSubscribed);

                return (
                    <li
                        key={video.id}
                        className="flex items-center justify-between gap-3"
                    >
                        <Link
                            className="flex min-w-0 flex-1 items-center justify-between py-4 text-foreground hover:text-muted-foreground"
                            href={route("serie.watch", [serie.slug, video.id])}
                        >
                            <span className="flex min-w-0 items-center text-sm sm:text-base">
                                <span className="mr-2 shrink-0 text-muted-foreground print:hidden md:mr-3">
                                    {i + 1}
                                </span>
                                <span className="block truncate">
                                    {activeVideo !== null
                                        ? video.title.slice(0, 28) + "..."
                                        : video.title}
                                </span>
                            </span>
                            <div className="flex shrink-0 items-center gap-x-2 text-muted-foreground">
                                {isLocked && (
                                <LockIcon className="w-5 h-5" />
                                )}
                                <span className="w-12 text-right font-light">
                                    {convertSecondsToMinutes(video.duration_seconds)}
                                </span>
                            </div>
                        </Link>
                        {user && (
                            <button
                                type="button"
                                aria-label={
                                    video.is_saved
                                        ? "Sudah disimpan untuk nanti"
                                        : "Simpan untuk ditonton nanti"
                                }
                                title={
                                    video.is_saved
                                        ? "Sudah disimpan"
                                        : "Tonton nanti"
                                }
                                disabled={video.is_saved}
                                onClick={() =>
                                    router.post(
                                        route("watch_later.store"),
                                        { video_id: video.id },
                                        { preserveScroll: true }
                                    )
                                }
                                className="rounded-md p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:cursor-default disabled:text-primary"
                            >
                                {video.is_saved ? (
                                    <IconCheck aria-hidden="true" size={18} />
                                ) : (
                                    <IconBookmark aria-hidden="true" size={18} />
                                )}
                            </button>
                        )}
                    </li>
                );
            })}
        </ul>
    );
}

export default VideoList;
