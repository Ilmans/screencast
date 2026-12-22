import React, { useState } from "react";
import { Head, Link, router, usePage } from "@inertiajs/react";
import { IconChevronLeft, IconChevronRight, IconList } from "@tabler/icons-react";
import PublicLayout from "@/Layouts/PublicLayout";
import ListVideoSidebar from "@/Components/Layout/ListVideoSidebar";
import ArticleBody from "@/Pages/Articles/partials/ArticleBody";
import VideoListInWatch from "./Partials/VideoListInWatch";
import Player from "./Player";

function Watch({ serie, video }) {
    const [showInMobile, setShowInMobile] = useState(false);
    const { user } = usePage().props.auth;
    const currentEpisode = Number(video.position);
    const totalEpisodes = Number(serie.videos_count);
    const currentIndex = serie.videos.findIndex((item) => item.id === video.id);
    const hasPrevious = currentIndex > 0;
    const hasNext = currentIndex < serie.videos.length - 1;

    function goToEpisode(nextVideo) {
        router.get(
            route("serie.watch", {
                serie: serie.slug,
                video: nextVideo.id,
            }),
            {},
            { preserveScroll: true }
        );
    }

    return (
        <>
            <Head title={video.title} />
            <ListVideoSidebar
                showInMobile={showInMobile}
                setShowInMobile={setShowInMobile}
                title={serie.title}
                description={`${totalEpisodes} episode`}
            >
                <VideoListInWatch serie={serie} activeVideo={video} />
            </ListVideoSidebar>

            <div className="-mx-4 lg:mx-0">
                <nav
                    aria-label="Breadcrumb"
                    className="border-y border-border/70 px-4 py-3 sm:px-6 lg:px-8"
                >
                    <ol className="mx-auto flex max-w-[1600px] items-center gap-2 text-xs text-muted-foreground sm:text-sm">
                        <li>
                            <Link
                                href="/topics"
                                className="transition-colors hover:text-foreground"
                            >
                                Seri
                            </Link>
                        </li>
                        <li aria-hidden="true">
                            <IconChevronRight size={14} />
                        </li>
                        <li className="min-w-0 max-w-[55vw] truncate">
                            <Link
                                href={route("serie.show", serie.slug)}
                                className="transition-colors hover:text-foreground"
                            >
                                {serie.title}
                            </Link>
                        </li>
                        <li aria-hidden="true">
                            <IconChevronRight size={14} />
                        </li>
                        <li
                            aria-current="page"
                            className="shrink-0 text-foreground"
                        >
                            Episode {currentEpisode}
                        </li>
                    </ol>
                </nav>

                <div className="lg:grid lg:grid-cols-[minmax(260px,310px)_minmax(0,1fr)]">
                    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] flex-col border-r border-border/70 bg-background lg:flex">
                        <div className="border-b border-border/70 px-5 py-5">
                            <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                                Seri pembelajaran
                            </p>
                            <h2 className="mt-2 line-clamp-2 text-base font-semibold leading-6">
                                {serie.title}
                            </h2>
                            <p className="mt-1 text-xs text-muted-foreground">
                                {totalEpisodes} episode
                            </p>
                        </div>
                        <div className="min-h-0 flex-1 overflow-y-auto py-3">
                            <VideoListInWatch
                                serie={serie}
                                activeVideo={video}
                            />
                        </div>
                    </aside>

                    <main className="min-w-0">
                        <div className="mx-auto max-w-[1440px] space-y-5 px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
                            {user?.is_admin && (
                                <div
                                    role="status"
                                    className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-2.5 text-sm text-foreground"
                                >
                                    Mode pratinjau admin
                                </div>
                            )}

                            <div className="overflow-hidden rounded-xl border border-border/80 bg-black shadow-2xl shadow-black/30">
                                <Player video={video} />
                            </div>

                            <div className="flex items-center justify-between gap-4 lg:hidden">
                                <button
                                    type="button"
                                    onClick={() => setShowInMobile(true)}
                                    className="inline-flex h-10 items-center gap-2 rounded-md border border-border bg-card px-3 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                >
                                    <IconList aria-hidden="true" size={17} />
                                    Daftar episode
                                </button>
                                <span className="text-xs text-muted-foreground">
                                    Episode {currentEpisode} dari {totalEpisodes}
                                </span>
                            </div>

                            <section
                                aria-labelledby="video-title"
                                className="border-b border-border/70 pb-5"
                            >
                                <div className="flex items-start justify-between gap-5">
                                    <div className="min-w-0">
                                        <p className="text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                                            Episode {currentEpisode}
                                        </p>
                                        <h1
                                            id="video-title"
                                            className="mt-2 text-xl font-semibold leading-tight tracking-tight sm:text-2xl"
                                        >
                                            {video.title}
                                        </h1>
                                        {serie.teaser && (
                                            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
                                                {serie.teaser}
                                            </p>
                                        )}
                                    </div>

                                    <div className="hidden shrink-0 items-center gap-2 sm:flex">
                                        <button
                                            type="button"
                                            aria-label="Episode sebelumnya"
                                            disabled={!hasPrevious}
                                            onClick={() =>
                                                hasPrevious &&
                                                goToEpisode(serie.videos[currentIndex - 1])
                                            }
                                            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                                        >
                                            <IconChevronLeft
                                                aria-hidden="true"
                                                size={18}
                                            />
                                        </button>
                                        <button
                                            type="button"
                                            aria-label="Episode berikutnya"
                                            disabled={!hasNext}
                                            onClick={() =>
                                                hasNext &&
                                                goToEpisode(serie.videos[currentIndex + 1])
                                            }
                                            className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-40"
                                        >
                                            <IconChevronRight
                                                aria-hidden="true"
                                                size={18}
                                            />
                                        </button>
                                    </div>
                                </div>
                            </section>

                            <section
                                aria-labelledby="video-description-title"
                                className="max-w-4xl space-y-4 pb-8"
                            >
                                <h2
                                    id="video-description-title"
                                    className="text-base font-semibold"
                                >
                                    Deskripsi
                                </h2>
                                {video.description ? (
                                    <ArticleBody
                                        markdown={video.description}
                                        className="space-y-4 text-sm leading-7 text-muted-foreground"
                                    />
                                ) : (
                                    <p className="text-sm leading-7 text-muted-foreground">
                                        Belum ada deskripsi untuk episode ini.
                                    </p>
                                )}
                            </section>
                        </div>
                    </main>
                </div>
            </div>
        </>
    );
}

export default Watch;
Watch.layout = (page) => <PublicLayout footer={false}>{page}</PublicLayout>;
