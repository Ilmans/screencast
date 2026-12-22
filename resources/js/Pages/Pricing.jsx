import { Button } from "@/Components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";
import PublicLayout from "@/Layouts/PublicLayout";
import { Head, router } from "@inertiajs/react";
import { IconCheck } from "@tabler/icons-react";
import React from "react";

function formatPrice(price) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: price.currency || "IDR",
        maximumFractionDigits: 0,
    }).format(price.price);
}

function durationLabel(months) {
    return `${months} bulan`;
}

function Pricing({ prices = [] }) {
    const [open, setOpen] = React.useState(false);
    const [selected, setSelected] = React.useState(null);

    return (
        <>
            <Head title="Premium" />
            <main className="relative isolate min-h-[70vh] overflow-hidden">
                <div
                    aria-hidden="true"
                    className="series-catalog-gradient pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]"
                />

                <section className="mx-auto max-w-7xl px-4 pb-12 pt-28 text-center sm:px-6 sm:pt-32 lg:px-8">
                    <h1 className="text-3xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
                        Paket Premium
                    </h1>
                    <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                        Pilih masa akses yang sesuai untuk belajar tanpa jeda.
                    </p>
                </section>

                <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
                    {prices.length > 0 ? (
                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {prices.map((price) => {
                                const duration = durationLabel(
                                    price.duration_months
                                );

                                return (
                                    <article
                                        key={price.id}
                                        className="flex h-full flex-col rounded-2xl border border-border/80 bg-card/50 p-6 transition-colors hover:border-primary/50 sm:p-7"
                                    >
                                        <div className="flex flex-1 flex-col">
                                            <h2 className="text-xl font-semibold text-foreground">
                                                {price.name}
                                            </h2>
                                            <p className="mt-7 text-3xl font-semibold tracking-tight text-foreground tabular-nums">
                                                {formatPrice(price)}
                                            </p>
                                            <ul className="mt-6 space-y-3 border-t border-border/70 pt-5 text-sm text-muted-foreground">
                                                <li className="flex items-start gap-3">
                                                    <IconCheck
                                                        aria-hidden="true"
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-primary"
                                                    />
                                                    <span>
                                                        Akses semua video Premium
                                                    </span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <IconCheck
                                                        aria-hidden="true"
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-primary"
                                                    />
                                                    <span>
                                                        Konten tersedia di seluruh
                                                        topik dan seri
                                                    </span>
                                                </li>
                                                <li className="flex items-start gap-3">
                                                    <IconCheck
                                                        aria-hidden="true"
                                                        size={17}
                                                        className="mt-0.5 shrink-0 text-primary"
                                                    />
                                                    <span>
                                                        Masa akses {duration}
                                                    </span>
                                                </li>
                                            </ul>
                                        </div>
                                        <Button
                                            type="button"
                                            onClick={() => {
                                                setSelected(price);
                                                setOpen(true);
                                            }}
                                            className="mt-8 h-11 w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/90"
                                        >
                                            Pilih paket
                                        </Button>
                                    </article>
                                );
                            })}
                        </div>
                    ) : (
                        <div className="mx-auto max-w-xl rounded-2xl border border-dashed border-border/80 px-6 py-12 text-center">
                            <h2 className="text-lg font-medium text-foreground">
                                Paket belum tersedia
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                                Coba lagi nanti untuk melihat pilihan paket
                                Premium.
                            </p>
                        </div>
                    )}
                </section>
            </main>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent
                    setOpen={setOpen}
                    className="gap-6 rounded-2xl border-border bg-card p-6 sm:p-7"
                >
                    <DialogHeader className="gap-2">
                        <DialogTitle className="text-xl">
                            Lanjutkan dengan {selected?.name}
                        </DialogTitle>
                        <DialogDescription className="text-sm leading-6">
                            Periksa detail paket sebelum membuat tagihan.
                        </DialogDescription>
                    </DialogHeader>
                    <dl className="divide-y divide-border border-y border-border text-sm">
                        <div className="flex items-center justify-between gap-4 py-4">
                            <dt className="text-muted-foreground">Masa aktif</dt>
                            <dd className="font-medium text-foreground">
                                {selected &&
                                    durationLabel(selected.duration_months)}
                            </dd>
                        </div>
                        <div className="flex items-center justify-between gap-4 py-4">
                            <dt className="text-muted-foreground">Harga</dt>
                            <dd className="font-medium tabular-nums text-foreground">
                                {selected && formatPrice(selected)}
                            </dd>
                        </div>
                    </dl>
                    <Button
                        type="button"
                        disabled={!selected}
                        onClick={() => {
                            router.post("/invoice", { plan: selected.id });
                        }}
                        className="h-11 w-full rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-primary dark:hover:bg-primary/90"
                    >
                        Buat tagihan
                    </Button>
                </DialogContent>
            </Dialog>
        </>
    );
}

export default Pricing;
Pricing.layout = (page) => <PublicLayout children={page} />;
