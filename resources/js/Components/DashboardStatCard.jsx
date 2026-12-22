import { Link } from "@inertiajs/react";
import { IconArrowUpRight } from "@tabler/icons-react";

function DashboardStatCard({ title, value, description, href, icon }) {
    return (
        <Link
            href={href}
            className="group flex h-full flex-col rounded-2xl border border-border/70 bg-card/40 p-5 transition-colors hover:border-primary/40 hover:bg-card/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
            <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm font-medium text-muted-foreground">
                        {title}
                    </p>
                    <p className="mt-3 break-words text-2xl font-semibold tracking-tight text-foreground">
                        {value}
                    </p>
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    {icon}
                </span>
            </div>
            {description && (
                <p className="mt-2 text-sm leading-5 text-muted-foreground">
                    {description}
                </p>
            )}
            <span className="mt-auto inline-flex items-center gap-1 pt-4 text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
                Lihat detail
                <IconArrowUpRight aria-hidden="true" size={14} />
            </span>
        </Link>
    );
}

export default DashboardStatCard;
