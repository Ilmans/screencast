import {
    Dialog,
    DialogContent,
    DialogTitle,
} from "@/Components/ui/dialog";
import { Link } from "@inertiajs/react";
import {
    IconArrowRight,
    IconLoader2,
    IconSearch,
    IconSparkles,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";

const emptyResults = {
    series: [],
    videos: [],
    articles: [],
};

const resultGroups = [
    { key: "videos", label: "Video" },
    { key: "series", label: "Seri" },
    { key: "articles", label: "Artikel" },
];

function GlobalSearchDialog({ open, onOpenChange }) {
    const [query, setQuery] = useState("");
    const [results, setResults] = useState(emptyResults);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const normalizedQuery = query.trim();

    useEffect(() => {
        if (!open || normalizedQuery.length < 2) {
            setResults(emptyResults);
            setLoading(false);
            setError(null);
            return;
        }

        const controller = new AbortController();
        setResults(emptyResults);
        setLoading(true);
        setError(null);
        const timeout = window.setTimeout(async () => {
            try {
                const params = new URLSearchParams({ q: normalizedQuery });
                const response = await fetch(`/search?${params}`, {
                    headers: { Accept: "application/json" },
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(
                        `Search request failed with status ${response.status}`
                    );
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setResults(data);
                }
            } catch (requestError) {
                if (requestError.name !== "AbortError") {
                    setError("Pencarian gagal dimuat. Coba lagi.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, 180);

        return () => {
            window.clearTimeout(timeout);
            controller.abort();
        };
    }, [open, normalizedQuery]);

    const hasResults = resultGroups.some(
        ({ key }) => results[key]?.length > 0
    );

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                setOpen={onOpenChange}
                className="top-[12%] flex max-h-[82vh] w-[calc(100%-2rem)] max-w-2xl translate-y-0 flex-col gap-0 overflow-hidden border-border/80 bg-background p-0 shadow-2xl duration-150 ease-out data-[state=open]:slide-in-from-left-0 data-[state=open]:slide-in-from-top-0 data-[state=closed]:slide-out-to-left-0 data-[state=closed]:slide-out-to-top-0 sm:rounded-xl"
            >
                <DialogTitle className="sr-only">
                    Pencarian global
                </DialogTitle>

                <label className="flex items-center gap-3 border-b border-border px-5 py-5 pr-14">
                    <IconSearch
                        aria-hidden="true"
                        size={18}
                        className="shrink-0 text-muted-foreground"
                    />
                    <input
                        autoFocus
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Cari video, seri, artikel..."
                        aria-label="Cari video, seri, dan artikel"
                        aria-controls="global-search-results"
                        className="h-9 min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
                    />
                    {loading && (
                        <IconLoader2
                            aria-label="Mencari"
                            size={17}
                            className="shrink-0 animate-spin text-muted-foreground"
                        />
                    )}
                </label>

                <div
                    id="global-search-results"
                    role="region"
                    aria-label="Hasil pencarian"
                    aria-live="polite"
                    aria-busy={loading}
                    className="min-h-28 max-h-[55vh] flex-1 overflow-y-auto border-b border-border/70 px-2 py-2"
                >
                    {normalizedQuery.length < 2 ? (
                        <div className="flex items-center justify-center gap-2 px-3 py-8 text-center text-sm text-muted-foreground">
                            <IconSparkles aria-hidden="true" size={15} />
                            <p>Mau belajar apa?</p>
                        </div>
                    ) : loading ? (
                        <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                            Mencari...
                        </p>
                    ) : error ? (
                        <p
                            role="alert"
                            className="px-3 py-8 text-center text-sm text-destructive"
                        >
                            {error}
                        </p>
                    ) : !hasResults ? (
                        <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                            Tidak ada hasil untuk “{normalizedQuery}”.
                        </p>
                    ) : (
                        <div className="space-y-3">
                            {resultGroups.map(({ key, label }) => {
                                const items = results[key] ?? [];

                                if (items.length === 0) {
                                    return null;
                                }

                                return (
                                    <section key={key}>
                                        <h2 className="px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                                            {label}
                                        </h2>
                                        <ul className="space-y-1">
                                            {items.map((item) => (
                                                <li key={item.url}>
                                                    <Link
                                                        href={item.url}
                                                        onClick={() =>
                                                            onOpenChange(false)
                                                        }
                                                        className="group flex items-center justify-between gap-4 rounded-md px-3 py-2.5 transition-colors hover:bg-background/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                                    >
                                                        <span className="min-w-0">
                                                            <span className="block truncate text-sm font-medium text-foreground">
                                                                {item.title}
                                                            </span>
                                                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                                                                {item.subtitle}
                                                            </span>
                                                        </span>
                                                        <IconArrowRight
                                                            aria-hidden="true"
                                                            size={16}
                                                            className="shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-foreground"
                                                        />
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                );
                            })}
                        </div>
                    )}
                </div>

                <div className="px-5 py-3 text-xs text-muted-foreground">
                    <span>Esc untuk tutup</span>
                </div>
            </DialogContent>
        </Dialog>
    );
}

export default GlobalSearchDialog;
