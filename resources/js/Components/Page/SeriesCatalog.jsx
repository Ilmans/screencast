import Serie from "@/Components/Item/Serie";
import FilterSeries from "@/Components/Page/FilterSeries";
import Pagination from "@/Components/Page/Pagination";
import TopicSlider from "@/Components/Page/TopicSlider";
import { IconListSearch } from "@tabler/icons-react";

function SeriesCatalog({ title, topics, series }) {
    const seriesCount = series.total ?? series.data.length;

    return (
        <main className="relative isolate overflow-hidden">
            <div
                aria-hidden="true"
                className="series-catalog-gradient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem]"
            />

            <section className="mx-auto max-w-7xl px-4 pb-5 pt-24 sm:px-6 sm:pb-6 sm:pt-24 lg:px-8">
                {title && (
                    <header className="max-w-3xl">
                        <h1 className="text-2xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-3xl">
                            {title}
                        </h1>
                    </header>
                )}

                <TopicSlider topics={topics} />
            </section>

            <section>
                <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7 lg:px-8">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            <span className="font-medium text-foreground">
                                {seriesCount}
                            </span>{" "}
                            seri
                        </p>
                        <FilterSeries />
                    </div>

                    {series.data.length > 0 ? (
                        <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                            {series.data.map((serie, index) => (
                                <Serie
                                    key={serie.id}
                                    serie={serie}
                                    featured
                                    animationDelay={Math.min(index, 5) * 70}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-background/50 px-6 text-center">
                            <IconListSearch
                                aria-hidden="true"
                                size={20}
                                className="text-muted-foreground"
                            />
                            <p className="text-sm text-muted-foreground">
                                Belum ada seri yang cocok.
                            </p>
                        </div>
                    )}

                    {series.last_page > 1 && (
                        <div className="pt-10">
                            <Pagination links={series.links} compact />
                        </div>
                    )}
                </div>
            </section>
        </main>
    );
}

export default SeriesCatalog;
