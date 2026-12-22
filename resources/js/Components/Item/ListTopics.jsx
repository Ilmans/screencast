import { Link, usePage } from "@inertiajs/react";

function ListTopics({ topics }) {
    const { url } = usePage();
    const currentRoute = url.split("?")[0].split("/")[2];

    return topics.map((topic, i) => {
        const isActive = currentRoute === topic.slug;

        return (
            <Link
                href={`/topic/${topic.slug}`}
                key={topic.id ?? topic.slug ?? i}
                aria-current={isActive ? "page" : undefined}
                className={`${
                    isActive
                        ? "bg-primary/10 text-primary"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                } inline-flex items-center rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`}
            >
                <span>{topic.name}</span>
            </Link>
        );
    });
}

export default ListTopics;
