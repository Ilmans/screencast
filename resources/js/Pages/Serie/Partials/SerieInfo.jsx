import ShareSosmed from "@/Components/ShareSosmed";
import { Link } from "@inertiajs/react";
import { IconChevronRight, IconPlayerPlay } from "@tabler/icons-react";
import React from "react";

function SerieInfo({ serie }) {
    const [descriptionExpanded, setDescriptionExpanded] = React.useState(false);
    const topics = serie.topics ?? [];

    return (
        <div className="max-w-3xl space-y-5">
            <h1 className="max-w-3xl text-3xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-5xl">
                {serie.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                    <IconPlayerPlay aria-hidden="true" size={16} />
                    {serie.videos_count} video
                </span>
            </div>

            {serie.description && (
                <div className="max-w-2xl">
                    <p
                        className={`text-sm leading-7 text-muted-foreground sm:text-base ${
                            descriptionExpanded ? "" : "line-clamp-3"
                        }`}
                    >
                        {serie.description}
                    </p>
                    {serie.description.length > 200 && (
                        <button
                            type="button"
                            aria-expanded={descriptionExpanded}
                            onClick={() =>
                                setDescriptionExpanded((expanded) => !expanded)
                            }
                            className="mt-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-primary"
                        >
                            {descriptionExpanded
                                ? "Tampilkan lebih sedikit"
                                : "Selengkapnya"}
                        </button>
                    )}
                </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
                {serie.videos.length > 0 && (
                    <Link
                        className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        href={route("serie.watch", [
                            serie.slug,
                            serie.videos[0].id,
                        ])}
                    >
                        Mulai belajar
                        <IconChevronRight aria-hidden="true" size={17} />
                    </Link>
                )}
                <ShareSosmed />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
                {topics.map((topic) => (
                    <Link
                        key={topic.id}
                        className="rounded-full border border-border/80 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
                        href={`/topic/${topic.slug}`}
                    >
                        {topic.name}
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default SerieInfo;
