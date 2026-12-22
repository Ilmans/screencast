import { Link } from "@inertiajs/react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import React from "react";

function Pagination({ links, compact = false }) {
    const handleClick = (link) => {
        if (link.url === null) {
            return;
        }
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    if (compact) {
        const previous = links[0];
        const next = links[links.length - 1];
        const pages = links.filter((link) => /^\d+$/.test(link.label));
        const currentPage =
            pages.find((link) => link.active)?.label ?? pages[0]?.label ?? "1";
        const lastPage = pages[pages.length - 1]?.label ?? currentPage;
        const buttonClass =
            "inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-background/60 text-muted-foreground transition-colors hover:border-primary/40 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

        return (
            <nav
                aria-label="Navigasi halaman"
                className="flex items-center justify-center gap-3"
            >
                {previous?.url ? (
                    <Link
                        href={previous.url}
                        preserveScroll={true}
                        onClick={() => handleClick(previous)}
                        aria-label="Halaman sebelumnya"
                        className={buttonClass}
                    >
                        <IconChevronLeft aria-hidden="true" size={17} />
                    </Link>
                ) : (
                    <span
                        aria-disabled="true"
                        aria-label="Halaman sebelumnya"
                        className={`${buttonClass} opacity-35`}
                    >
                        <IconChevronLeft aria-hidden="true" size={17} />
                    </span>
                )}
                <span
                    aria-label={`Halaman ${currentPage} dari ${lastPage}`}
                    className="min-w-14 text-center text-sm tabular-nums text-muted-foreground"
                >
                    <span className="font-medium text-foreground">
                        {currentPage}
                    </span>
                    <span className="px-1.5">/</span>
                    {lastPage}
                </span>
                {next?.url ? (
                    <Link
                        href={next.url}
                        preserveScroll={true}
                        onClick={() => handleClick(next)}
                        aria-label="Halaman berikutnya"
                        className={buttonClass}
                    >
                        <IconChevronRight aria-hidden="true" size={17} />
                    </Link>
                ) : (
                    <span
                        aria-disabled="true"
                        aria-label="Halaman berikutnya"
                        className={`${buttonClass} opacity-35`}
                    >
                        <IconChevronRight aria-hidden="true" size={17} />
                    </span>
                )}
            </nav>
        );
    }

    return (
        <div className="flex items-center justify-between w-full text-sm font-semibold lg:justify-center gap-x-2  ">
            {links.map((link, i) => {
                const disabled = link.url === null;
                const className = `${
                    disabled
                        ? "bg-muted text-muted-foreground border"
                        : "bg-accent text-foreground border-accent hover:bg-slate-200 dark:hover:bg-muted-foreground"
                } px-4 py-2 rounded-lg ${
                    link.active
                        ? "bg-muted-foreground text-muted dark:bg-muted-foreground"
                        : ""
                } ${
                    link.label === "&laquo; Previous" ||
                    link.label === "Next &raquo;"
                        ? ""
                        : "hidden lg:block"
                }`;
                const label = (
                    <span
                        dangerouslySetInnerHTML={{
                            __html: link.label,
                        }}
                    />
                );

                if (disabled) {
                    return (
                        <span
                            key={i}
                            aria-disabled="true"
                            className={className}
                        >
                            {label}
                        </span>
                    );
                }

                return (
                    <Link
                        preserveScroll={true}
                        onClick={() => handleClick(link)}
                        key={i}
                        className={className}
                        href={link.url}
                    >
                        {label}
                    </Link>
                );
            })}
        </div>
    );
}

export default Pagination;
