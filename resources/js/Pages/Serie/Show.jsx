import PublicLayout from "@/Layouts/PublicLayout";
import { Head } from "@inertiajs/react";
import SerieInfo from "./Partials/SerieInfo";
import VideoListWrapper from "./Partials/VideoListWrapper";

function Show({ serie }) {
    return (
        <>
            <Head title={serie.title} />
            <main className="relative isolate overflow-hidden">
                <section className="relative isolate min-h-[25rem] overflow-hidden border-b border-border/70 sm:min-h-[29rem]">
                    <div
                        aria-hidden="true"
                        className="series-catalog-gradient pointer-events-none absolute inset-x-0 top-0 -z-10 h-full"
                    />
                    <div className="mx-auto flex min-h-[25rem] max-w-7xl items-end px-4 pb-10 pt-28 sm:min-h-[29rem] sm:px-6 sm:pb-14 lg:px-8">
                        <SerieInfo serie={serie} />
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                    <VideoListWrapper serie={serie} />
                </section>
            </main>
        </>
    );
}

export default Show;
Show.layout = (page) => <PublicLayout children={page} />;
