import DashboardActionLink from "@/Components/DashboardActionLink";
import DashboardStatCard from "@/Components/DashboardStatCard";
import UserLayout from "@/Layouts/UserLayout";
import { Head, Link, usePage } from "@inertiajs/react";
import {
    IconArticle,
    IconClockDown,
    IconEyeCog,
    IconFileInvoice,
    IconGraph,
    IconHistory,
    IconPlayerPlay,
    IconRocket,
} from "@tabler/icons-react";

function formatExperience(minutes) {
    const hours = Math.floor(minutes / 60);
    const remainingMinutes = minutes % 60;

    if (hours === 0) {
        return `${minutes} menit`;
    }

    if (remainingMinutes === 0) {
        return `${hours} jam`;
    }

    return `${hours} jam ${remainingMinutes} menit`;
}

function Dashboard({ data }) {
    const user = usePage().props.auth.user;
    const hasSubscription = Boolean(data.subscription);

    const actions = [
        {
            href: "/topics",
            title: "Jelajahi seri",
            description: "Cari materi untuk dipelajari",
            icon: <IconPlayerPlay size={20} />,
        },
        {
            href: "/watch_histories",
            title: "Riwayat menonton",
            description: "Lanjutkan video terakhir",
            icon: <IconHistory size={20} />,
        },
        {
            href: "/article/create",
            title: "Tulis artikel",
            description: "Bagikan yang kamu pelajari",
            icon: <IconArticle size={20} />,
        },
    ];

    const metrics = [
        {
            title: "Progres tontonan",
            value: formatExperience(data.experience),
            description: "Akumulasi posisi video yang tersimpan",
            href: "/watch_histories",
            icon: <IconGraph size={20} />,
        },
        {
            title: "Tonton nanti",
            value: data.watch_later,
            description: "Video di daftar simpananmu",
            href: "/watch_later",
            icon: <IconClockDown size={20} />,
        },
        {
            title: "Tagihan",
            value: data.invoices,
            description: "Lihat riwayat pembelian",
            href: "/invoices",
            icon: <IconFileInvoice size={20} />,
        },
        {
            title: "Artikel saya",
            value: data.articles_count,
            description: "Artikel yang kamu tulis",
            href: "/my_articles",
            icon: <IconArticle size={20} />,
        },
        {
            title: "Tayangan artikel",
            value: data.viewer_articles,
            description: "Total tayangan semua artikelmu",
            href: "/my_articles",
            icon: <IconEyeCog size={20} />,
        },
    ];

    return (
        <main className="max-w-none space-y-8">
            <Head title="Dashboard" />
            <header className="space-y-2">
                <p className="text-sm font-medium text-primary">
                    Ruang belajarmu
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                    Halo, {user.name}
                </h1>
                <p className="text-sm text-muted-foreground sm:text-base">
                    Lanjutkan belajar atau lihat aktivitas akunmu.
                </p>
            </header>

            <section className="flex flex-col gap-5 rounded-2xl border border-primary/25 bg-primary/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex items-start gap-4">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                        <IconRocket aria-hidden="true" size={22} />
                    </span>
                    <div>
                        <p className="text-sm font-medium text-primary">
                            {hasSubscription
                                ? "Premium aktif"
                                : "Status langganan"}
                        </p>
                        <h2 className="mt-1 text-lg font-semibold text-foreground">
                            {hasSubscription
                                ? `${data.subscription} tersisa`
                                : "Belum berlangganan"}
                        </h2>
                        <p className="mt-1 max-w-xl text-sm leading-6 text-muted-foreground">
                            {hasSubscription
                                ? "Akses video Premium tetap terbuka selama masa aktif."
                                : "Pilih paket Premium untuk membuka video berbayar."}
                        </p>
                    </div>
                </div>
                <Link
                    href={hasSubscription ? "/subscription" : "/pricing"}
                    className="inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    {hasSubscription
                        ? "Detail langganan"
                        : "Lihat paket"}
                </Link>
            </section>

            <section aria-labelledby="learner-actions-title" className="space-y-4">
                <h2
                    id="learner-actions-title"
                    className="text-lg font-semibold text-foreground"
                >
                    Aksi cepat
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {actions.map((action) => (
                        <DashboardActionLink key={action.href} {...action} />
                    ))}
                </div>
            </section>

            <section aria-labelledby="learner-overview-title" className="space-y-4">
                <h2
                    id="learner-overview-title"
                    className="text-lg font-semibold text-foreground"
                >
                    Aktivitas belajar
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {metrics.map((metric) => (
                        <DashboardStatCard key={metric.title} {...metric} />
                    ))}
                </div>
            </section>
        </main>
    );
}

export default Dashboard;
Dashboard.layout = (page) => <UserLayout needFull>{page}</UserLayout>;
