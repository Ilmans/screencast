import React from "react";
import { IconBook2, IconClock } from "@tabler/icons-react";
import { Link } from "@inertiajs/react";
import { convertSecondsToHours } from "../../../lib/Helper";

function Serie({ serie, featured = false, animationDelay = 0 }) {
    const image = serie.image?.startsWith("http")
        ? serie.image
        : `/images/series/thumbnails/${serie.image}`;

    return (
        <Link
            href={`/serie/${serie.slug}`}
            className={`group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                featured ? "home-course-card" : ""
            }`}
            style={
                featured
                    ? { animationDelay: `${animationDelay}ms` }
                    : undefined
            }
        >
            <div
                className={`relative overflow-hidden border border-border/70 bg-card ${
                    featured ? "rounded-md" : "rounded-xl"
                }`}
            >
                <img
                    className={`w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                        featured ? "aspect-video" : "aspect-[16/10]"
                    }`}
                    src={image}
                    alt=""
                    loading="lazy"
                />
                {featured && serie.videos_sum_duration_seconds > 0 && (
                    <span className="absolute bottom-3 left-3 rounded bg-black/75 px-2 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                        {convertSecondsToHours(
                            serie.videos_sum_duration_seconds
                        )}
                    </span>
                )}
            </div>
            {!featured && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {serie.topics?.map((topic) => (
                        <span
                            className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                            key={topic.id}
                        >
                            {topic.name}
                        </span>
                    ))}
                </div>
            )}
            <h2
                className={`font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary ${
                    featured
                        ? "mt-3 min-h-10 line-clamp-2 text-sm leading-5"
                        : "mt-3 text-xl"
                }`}
            >
                {serie.title}
            </h2>
            {featured ? (
                <p className="mt-1.5 text-xs text-muted-foreground">
                    {serie.videos_count} video pembelajaran
                </p>
            ) : (
                <>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {serie.description}
                    </p>
                    <div className="mt-4 flex items-center gap-5 text-sm text-muted-foreground">
                        <span className="inline-flex items-center gap-1.5">
                            <IconBook2 aria-hidden="true" size={16} />
                            {serie.videos_count} episode
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <IconClock aria-hidden="true" size={16} />
                            {convertSecondsToHours(
                                serie.videos_sum_duration_seconds
                            )}
                        </span>
                    </div>
                </>
            )}
        </Link>
    );
}

export default Serie;
