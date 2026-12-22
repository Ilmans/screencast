import { Link } from "@inertiajs/react";
import { IconPlayerPlay } from "@tabler/icons-react";

function Jumbotron() {
    return (
        <section className="mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-[1600px] items-center justify-center overflow-hidden px-4 py-16 text-center sm:px-6 lg:px-8">
            <div className="w-full max-w-5xl">
                <div className="relative mx-auto mb-4 flex min-h-40 items-end justify-center sm:min-h-64">
                    <span
                        aria-hidden="true"
                        className="hero-wordmark pointer-events-none absolute inset-0 flex items-center justify-center whitespace-nowrap font-sans text-[clamp(3.75rem,17vw,15rem)] font-semibold leading-none tracking-[-0.09em]"
                    >
                        CODING
                    </span>
                    <h1 className="relative z-10 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
                        Belajar web development
                        <span className="block">lewat praktik.</span>
                    </h1>
                </div>
                <p className="mx-auto max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                    Ikuti seri video berbasis studi kasus, pelajari alur
                    pengerjaannya, lalu perdalam topik lewat artikel.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="/topics"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        Jelajahi seri
                        <IconPlayerPlay aria-hidden="true" size={16} />
                    </Link>
                    <Link
                        href="/articles"
                        className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-5 text-sm font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        Baca artikel
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Jumbotron;
