import { cn } from "@/lib/utils";
import { IconFileText } from "@tabler/icons-react";

function ArticleCard({ popular = false, children, className, ...props }) {
    const variantClassName = popular
        ? "flex h-full flex-col gap-5 rounded-2xl border border-border/70 bg-card/40 p-5 transition-colors hover:border-primary/40 hover:bg-card/80"
        : "flex flex-col gap-4 rounded-2xl border border-border/70 bg-card/30 p-4 transition-colors hover:border-primary/40 hover:bg-card/70 sm:flex-row";

    return (
        <div
            className={cn("group", variantClassName, className)}
            {...props}
        >
            {children}
        </div>
    );
}

function ArticleImage({ image, alt = "", className }) {
    const source =
        typeof image === "string" && image.length > 0
            ? image.startsWith("http")
                ? image
                : `/images/articles/${image}`
            : null;

    return (
        <div
            className={cn(
                "relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-xl bg-muted sm:w-40 sm:aspect-[4/3]",
                className
            )}
        >
            {source ? (
                <img
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    src={source}
                    alt={alt}
                    loading="lazy"
                />
            ) : (
                <div
                    aria-hidden="true"
                    className="article-artwork relative flex h-full w-full items-center justify-center overflow-hidden text-primary/80"
                >
                    <IconFileText size={28} stroke={1.4} />
                </div>
            )}
        </div>
    );
}

function ArticleTopics({ topics = [] }) {
    if (topics.length === 0) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-2">
            {topics.map((topic) => (
                <span
                    key={topic.id}
                    className="rounded-full border border-border/80 px-2.5 py-1 text-xs text-muted-foreground"
                >
                    {topic.name}
                </span>
            ))}
        </div>
    );
}

function TitleDescSection({ title, desc }) {
    return (
        <div className="space-y-2">
            <h3 className="line-clamp-2 text-base font-semibold leading-6 text-foreground transition-colors group-hover:text-primary sm:text-lg">
                {title}
            </h3>
            {desc && (
                <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {desc}
                </p>
            )}
        </div>
    );
}

function AuthorSection({ author, date }) {
    const name = author?.name;
    const initials = name
        ?.split(/\s+/)
        .slice(0, 2)
        .map((part) => part.charAt(0))
        .join("")
        .toUpperCase();

    return (
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
            {name && (
                <>
                    <span
                        aria-hidden="true"
                        className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-medium text-foreground"
                    >
                        {initials}
                    </span>
                    <span className="font-medium text-foreground">{name}</span>
                </>
            )}
            {date && (
                <time className="ml-auto shrink-0" dateTime={date}>
                    {date}
                </time>
            )}
            {!name && !date && (
                <span className="font-medium text-foreground">
                    CodingAsik
                </span>
            )}
        </div>
    );
}

export {
    ArticleCard,
    ArticleImage,
    ArticleTopics,
    TitleDescSection,
    AuthorSection,
};
