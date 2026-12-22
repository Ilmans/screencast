import PublicLayout from "@/Layouts/PublicLayout";
import { Head } from "@inertiajs/react";
import React from "react";
import ArticleSection from "./partials/ArticleSection";
import ShareSosmed from "@/Components/ShareSosmed";
import TablesOfContent from "./partials/TablesOfContent";

function Show({ article }) {
    return (
        <>
            <Head title={article.title} />
            <main className="relative isolate overflow-hidden">
                <div
                    aria-hidden="true"
                    className="series-catalog-gradient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]"
                />
                <section className="mx-auto grid max-w-7xl gap-10 px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-16 lg:px-8">
                    <div className="min-w-0">
                        <ArticleSection article={article} />
                    </div>
                    <aside className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
                        <div className="rounded-xl border border-border/70 bg-card/35 p-4">
                            <p className="mb-3 text-sm font-semibold text-foreground">
                                Bagikan
                            </p>
                            <ShareSosmed vertical={false} />
                        </div>
                        <TablesOfContent markdown={article.body ?? ""} />
                    </aside>
                </section>
            </main>
        </>
    );
}

export default Show;
Show.layout = (page) => <PublicLayout children={page} />;
