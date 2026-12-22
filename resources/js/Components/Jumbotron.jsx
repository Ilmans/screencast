import { Link } from "@inertiajs/react";
import { IconArrowRight, IconSparkles } from "@tabler/icons-react";

function Jumbotron() {
    return (
        <section className="mx-auto flex w-full max-w-[1600px] items-center justify-center px-4 pb-10 pt-32 text-center sm:px-6 sm:pb-12 sm:pt-36 lg:px-8">
            <div className="w-full max-w-4xl">
                <a
                    href="#kelas"
                    className="mb-5 inline-flex items-center gap-3 rounded-full border border-border/70 bg-background/50 px-2 py-1.5 pr-4 text-xs font-medium text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground sm:text-sm"
                >
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2.5 py-1 text-primary">
                        <IconSparkles aria-hidden="true" size={14} />
                        What's new
                    </span>
                    Jelajahi keasikan terbaru di CodingAsik
                    <IconArrowRight aria-hidden="true" size={14} />
                </a>
                <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-foreground sm:text-5xl md:text-6xl lg:text-6xl">
                    Ngulik Tech.
                    <span className="block">More than just a coding..</span>
                </h1>
                <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                    Belajar dari ahlinya bagaimana AI Bekerja, dan bagaimana AI
                    dapat membantu produktivitas. The best way to learn AI is by
                    learning from the experts.
                </p>
                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <Link
                        href="#kelas"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                    >
                        Mulai belajar
                    </Link>
                    <Link
                        href="/articles"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-background/60 px-5 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        Jelajahi materi
                        <IconArrowRight aria-hidden="true" size={15} />
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Jumbotron;
