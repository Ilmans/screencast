import React from "react";
import { IconBook2, IconClock } from "@tabler/icons-react";
import { Link } from "@inertiajs/react";
import { convertSecondsToHours } from "../../../lib/Helper";

function Serie({ serie }) {
    const image = serie.image?.startsWith("http")
        ? serie.image
        : `/images/series/thumbnails/${serie.image}`;

    return (
        <Link
            href={`/serie/${serie.slug}`}
            className="group block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            <div className="overflow-hidden rounded-xl border border-border/70 bg-card">
                <img
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    src={image}
                    alt=""
                    loading="lazy"
                />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
                {serie.topics?.map((topic) => (
                    <div
                        className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground"
                        key={topic.id}
                    >
                        {topic.name}
                    </div>
                ))}
            </div>
            <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                {serie.title}
            </h2>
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
                    {convertSecondsToHours(serie.videos_sum_seconds_time)}
                </span>
            </div>
        </Link>
    );
}

export default Serie;
