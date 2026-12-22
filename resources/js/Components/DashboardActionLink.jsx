import { Link } from "@inertiajs/react";
import { IconChevronRight } from "@tabler/icons-react";

function DashboardActionLink({ href, title, description, icon }) {
    return (
        <Link
            href={href}
            className="group flex items-center gap-3 rounded-xl border border-border/70 bg-card/30 p-4 transition-colors hover:border-primary/40 hover:bg-card/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                {icon}
            </span>
            <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-foreground">
                    {title}
                </span>
                <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                    {description}
                </span>
            </span>
            <IconChevronRight
                aria-hidden="true"
                size={17}
                className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
            />
        </Link>
    );
}

export default DashboardActionLink;
