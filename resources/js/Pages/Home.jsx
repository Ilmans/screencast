import Jumbotron from "@/Components/Jumbotron";
import Serie from "@/Components/Item/Serie";
import TitleSection from "@/Components/Page/TitleSection";
import PublicLayout from "@/Layouts/PublicLayout";
import { Head } from "@inertiajs/react";
import { Fragment } from "react";
import { Link } from "@inertiajs/react";

export default function Home({ series = [], articles = [] }) {
    return (
        <Fragment>
            <Head title="Beranda" />
            <Jumbotron />
            <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                <TitleSection
                    title="Seri terbaru"
                    desc="Pilih seri yang ingin kamu pelajari dan ikuti setiap langkahnya."
                />
                {series.length > 0 ? (
                    <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                        {series.map((serie) => (
                            <Serie key={serie.id} serie={serie} />
                        ))}
                    </div>
                ) : (
                    <p className="rounded-xl border border-border/70 bg-card px-5 py-6 text-sm text-muted-foreground">
                        Belum ada seri pembelajaran yang diterbitkan.
                    </p>
                )}
            </section>
            <section className="border-y border-border/70 bg-card/40">
                <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <TitleSection
                            title="Artikel terbaru"
                            desc="Baca catatan dan panduan praktis seputar web development."
                        />
                        <Link
                            href="/articles"
                            className="mb-5 inline-flex w-fit items-center rounded-full border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        >
                            Semua artikel
                        </Link>
                    </div>
                    {articles.length > 0 ? (
                        <div className="grid gap-x-8 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
                            {articles.map((article) => {
                                const image = article.image
                                    ? article.image.startsWith("http")
                                        ? article.image
                                        : `/images/articles/${article.image}`
                                    : null;

                                return (
                                    <Link
                                        key={article.id}
                                        href={`/article/${article.slug}`}
                                        className="group border-t border-border/70 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                    >
                                        {image && (
                                            <img
                                                src={image}
                                                alt=""
                                                loading="lazy"
                                                className="mb-5 aspect-[16/9] w-full rounded-xl border border-border/70 object-cover"
                                            />
                                        )}
                                        <h3 className="text-xl font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                                            {article.title}
                                        </h3>
                                        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">
                                            {article.synopsis}
                                        </p>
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
