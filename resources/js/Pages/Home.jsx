import Jumbotron from "@/Components/Jumbotron";
import Serie from "@/Components/Item/Serie";
import TitleSection from "@/Components/Page/TitleSection";
import PublicLayout from "@/Layouts/PublicLayout";
import { Head, Link } from "@inertiajs/react";
import {
    IconArrowRight,
    IconArrowUpRight,
    IconClock,
    IconFileText,
} from "@tabler/icons-react";
import { Fragment } from "react";

const articleArtwork = [
    "from-primary/25 via-zinc-950 to-rose-500/10",
    "from-rose-500/20 via-zinc-950 to-primary/15",
    "from-zinc-800 via-zinc-950 to-primary/20",
];

export default function Home({ series = [], articles = [] }) {
    return (
        <Fragment>
            <Head title="Beranda" />
            <div className="relative isolate overflow-hidden">
                <div
                    aria-hidden="true"
                    className="home-grid-backdrop pointer-events-none absolute inset-0 -z-10"
                />
                <Jumbotron />
                <section
                    id="kelas"
                    aria-label="Seri pembelajaran terbaru"
                    className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8"
                >
                    {series.length > 0 ? (
                        <>
                            <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                                {series.slice(0, 3).map((serie, index) => (
                                    <Serie
                                        key={serie.id}
                                        serie={serie}
                                        featured
                                        animationDelay={index * 140}
                                    />
                                ))}
                            </div>
                            <div className="mt-9 text-center">
                                <Link
                                    href="/topics"
                                    className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                                >
                                    Lihat semua seri
                                    <IconArrowRight aria-hidden="true" size={15} />
                                </Link>
                            </div>
                        </>
                    ) : (
                        <p className="rounded-xl border border-border/70 bg-card px-5 py-6 text-sm text-muted-foreground">
                            Belum ada seri pembelajaran yang diterbitkan.
                        </p>
                    )}
                </section>
            </div>
            <section className="border-y border-border/70 bg-card/40">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="mb-6 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                                Belajar dari artikel.
                            </p>
                            <TitleSection
                                title="Artikel terbaru"
                                desc="Baca catatan dan panduan praktis seputar web development."
                            />
                        </div>
                        <Link
                            href="/articles"
                            className="inline-flex min-h-10 w-fit shrink-0 items-center gap-2 rounded-md border border-border bg-background/60 px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            Semua artikel
                            <IconArrowUpRight aria-hidden="true" size={16} />
                        </Link>
                    </div>
                    {articles.length > 0 ? (
                        <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
                            {articles.map((article, index) => {
                                const image = article.image
                                    ? article.image.startsWith("http")
                                        ? article.image
                                        : `/images/articles/${article.image}`
                                    : null;

                                return (
                                    <Link
                                        key={article.id}
                                        href={`/article/${article.slug}`}
                                        className="group flex h-full flex-col overflow-hidden rounded-xl border border-border/70 bg-background/65 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        <div className="relative aspect-[16/9] overflow-hidden border-b border-border/60">
                                            {image ? (
                                                <img
                                                    src={image}
                                                    alt=""
                                                    loading="lazy"
                                                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                                />
                                            ) : (
                                                <div
                                                    className={`article-artwork relative flex size-full flex-col justify-between overflow-hidden bg-gradient-to-br p-5 ${articleArtwork[index % articleArtwork.length]}`}
                                                >
                                                    <div className="relative z-10 flex items-center justify-between">
                                                        <span className="rounded-full border border-white/15 bg-black/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/75 backdrop-blur">
                                                            CodingAsik / Artikel
                                                        </span>
                                                        <IconFileText
                                                            aria-hidden="true"
                                                            size={23}
                                                            className="text-white/70"
                                                        />
                                                    </div>
                                                    <span
                                                        aria-hidden="true"
                                                        className="relative z-10 font-sans text-5xl font-semibold tracking-[-0.08em] text-white/85"
                                                    >
                                                        {String(index + 1).padStart(
                                                            2,
                                                            "0"
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-1 flex-col p-5">
                                            <div className="mb-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                                                <IconClock
                                                    aria-hidden="true"
                                                    size={14}
                                                />
                                                <span>
                                                    {article.created_at}
                                                </span>
                                            </div>
                                            <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                                                {article.title}
                                            </h3>
                                            <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                                                {article.synopsis}
                                            </p>
                                            <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-foreground/80 transition-colors group-hover:text-primary">
                                                Baca artikel
                                                <IconArrowRight
                                                    aria-hidden="true"
                                                    size={15}
                                                    className="transition-transform group-hover:translate-x-0.5"
                                                />
                                            </span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="border-t border-border/70 py-6 text-sm text-muted-foreground">
                            Belum ada artikel yang diterbitkan.
                        </p>
                    )}
                </div>
            </section>
        </Fragment>
    );
}

Home.layout = (page) => <PublicLayout children={page} />;
