import {
    ArticleCard,
    ArticleImage,
    ArticleTopics,
    AuthorSection,
    TitleDescSection,
} from "@/Components/Item/ArticleCard";
import PublicLayout from "@/Layouts/PublicLayout";
import React, { useEffect } from "react";
import Popular from "./partials/Popular";
import ArticleSkeleton from "@/Components/Item/ArticleSkeleton";
import { Head, Link, router } from "@inertiajs/react";
import FormFilterLazy from "./partials/FormFilterLazy";

function Index({ popularArticles }) {
    const [listArticles, setListArticles] = React.useState(undefined);
    const [processLoadmore, setProcessLoadmore] = React.useState(false);

    useEffect(() => {
        router.reload({
            preserveScroll: true,
            preserveState: true,
            only: ["articles"],
            onSuccess: ({ props }) => setListArticles(props.articles),
        });
    }, []);

    const loadMore = () => {
        if (!listArticles || processLoadmore) {
            return;
        }

        setProcessLoadmore(true);
        router.reload({
            preserveScroll: true,
            preserveState: true,
            data: { page: listArticles.current_page + 1 },
            only: ["articles"],
            onSuccess: ({ props }) => {
                setListArticles((current) => ({
                    ...props.articles,
                    data: [...(current?.data ?? []), ...props.articles.data],
                }));
            },
            onFinish: () => setProcessLoadmore(false),
        });
    };

    return (
        <>
            <Head title="Artikel" />
            <main className="relative isolate overflow-hidden">
                <div
                    aria-hidden="true"
                    className="series-catalog-gradient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]"
                />

                <section className="mx-auto max-w-7xl px-4 pb-8 pt-28 sm:px-6 sm:pt-32 lg:px-8">
                    <h1 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
                        Artikel
                    </h1>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                        Catatan dan panduan praktis seputar web development.
                    </p>
                </section>

                {popularArticles.length > 0 && (
                    <section className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
                        <div className="mb-5 flex items-center justify-between gap-4">
                            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                                Artikel pilihan
                            </h2>
                        </div>
                        <Popular popularArticles={popularArticles} />
                    </section>
                )}

                <section className="mx-auto grid max-w-7xl gap-8 px-4 pb-20 sm:px-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:px-8">
                    <div className="min-w-0">
                        <div className="mb-5 flex items-end justify-between gap-4">
                            <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                                Semua artikel
                            </h2>
                            {listArticles && (
                                <span className="text-sm text-muted-foreground">
                                    {listArticles.total} artikel
                                </span>
                            )}
                        </div>

                        <div className="space-y-4">
                            {listArticles?.data.length > 0 ? (
                                listArticles.data.map((article) => (
                                    <Link
                                        key={article.id}
                                        href={`/article/${article.slug}`}
                                        className="group block"
                                    >
                                        <ArticleCard>
                                            <ArticleImage
                                                image={article.image}
                                                alt={article.title}
                                            />
                                            <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                                                <div className="space-y-3">
                                                    <ArticleTopics
                                                        topics={article.topics}
                                                    />
                                                    <TitleDescSection
                                                        title={article.title}
                                                        desc={article.synopsis}
                                                    />
                                                </div>
                                                <AuthorSection
                                                    author={article.user}
                                                    date={article.created_at}
                                                />
                                            </div>
                                        </ArticleCard>
                                    </Link>
                                ))
                            ) : listArticles ? (
                                <div className="rounded-xl border border-dashed border-border/80 px-6 py-12 text-center">
                                    <p className="text-sm text-muted-foreground">
                                        Belum ada artikel yang cocok.
                                    </p>
                                </div>
                            ) : (
                                <ArticleSkeleton />
                            )}

                            {listArticles?.last_page >
                                listArticles?.current_page && (
                                <div className="flex justify-center pt-2">
                                    <button
                                        type="button"
                                        onClick={loadMore}
                                        disabled={processLoadmore}
                                        className="inline-flex h-10 items-center justify-center rounded-lg border border-border/80 px-4 text-sm font-medium text-foreground transition-colors hover:border-primary/50 hover:bg-muted disabled:cursor-wait disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        {processLoadmore
                                            ? "Memuat..."
                                            : "Muat lebih banyak"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    <aside className="lg:sticky lg:top-24 lg:self-start">
                        <FormFilterLazy setListArticles={setListArticles} />
                    </aside>
                </section>
            </main>
        </>
    );
}

export default Index;
Index.layout = (page) => <PublicLayout children={page} />;
