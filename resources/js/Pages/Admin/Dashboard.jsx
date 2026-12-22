import DashboardActionLink from "@/Components/DashboardActionLink";
import DashboardStatCard from "@/Components/DashboardStatCard";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head } from "@inertiajs/react";
import {
    IconBook,
    IconCheck,
    IconCashBanknote,
    IconCashOff,
    IconFileText,
    IconRss,
    IconUser,
    IconVideo,
} from "@tabler/icons-react";

function Dashboard({ data }) {
    const attentionItems = [
        {
            title: "Seri draft",
            value: data.draft_series,
            description: "Belum dipublikasikan",
            href: "/admin/series",
            icon: <IconVideo size={20} />,
        },
        {
            title: "Artikel belum terbit",
            value: data.unpublished_articles,
            description: "Perlu ditinjau atau diterbitkan",
            href: "/admin/articles",
            icon: <IconFileText size={20} />,
        },
        {
            title: "Tagihan belum dibayar",
            value: data.invoice_unpaid,
            description: "Periksa status pembayaran",
            href: "/admin/invoices?status=unpaid",
            icon: <IconCashOff size={20} />,
        },
    ].filter((item) => item.value > 0);

    const metrics = [
        {
            title: "Pengguna",
            value: data.total_users,
            description: "Akun terdaftar",
            href: "/admin/users",
            icon: <IconUser size={20} />,
        },
        {
            title: "Seri",
            value: data.total_series,
            description: `${data.published_series} tayang`,
            href: "/admin/series",
            icon: <IconVideo size={20} />,
        },
        {
            title: "Artikel",
            value: data.total_articles,
            description: `${data.published_articles} diterbitkan`,
            href: "/admin/articles",
            icon: <IconBook size={20} />,
        },
        {
            title: "Langganan aktif",
            value: data.total_subscription,
            description: "Akses Premium berjalan",
            href: "/admin/subscriptions",
            icon: <IconRss size={20} />,
        },
        {
            title: "Invoice lunas",
            value: data.invoice_paid,
            description: "Pembayaran terkonfirmasi",
            href: "/admin/invoices?status=paid",
            icon: <IconCashBanknote size={20} />,
        },
    ];

    return (
        <main className="max-w-none space-y-8">
            <Head title="Admin Dashboard" />
            <header className="space-y-2">
                <p className="text-sm font-medium text-primary">
                    Ruang admin
                </p>
                <h1 className="text-3xl font-semibold tracking-tight text-foreground">
                    Dashboard
                </h1>
                <p className="text-sm text-muted-foreground sm:text-base">
                    Pantau konten, pengguna, dan pembayaran dari satu tempat.
                </p>
            </header>

            <section aria-labelledby="admin-shortcuts-title" className="space-y-4">
                <h2
                    id="admin-shortcuts-title"
                    className="text-lg font-semibold text-foreground"
                >
                    Aksi cepat
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-4">
                    <DashboardActionLink
                        href="/admin/series/create"
                        title="Buat seri"
                        description="Tambah materi pembelajaran"
                        icon={<IconVideo size={20} />}
                    />
                    <DashboardActionLink
                        href="/admin/articles"
                        title="Kelola artikel"
                        description="Tinjau dan terbitkan artikel"
                        icon={<IconBook size={20} />}
                    />
                    <DashboardActionLink
                        href="/admin/package-prices"
                        title="Atur paket"
                        description="Kelola harga Premium"
                        icon={<IconCashBanknote size={20} />}
                    />
                    <DashboardActionLink
                        href="/admin/users"
                        title="Kelola pengguna"
                        description="Lihat akun dan status member"
                        icon={<IconUser size={20} />}
                    />
                </div>
            </section>

            <section aria-labelledby="admin-attention-title" className="space-y-4">
                <div>
                    <h2
                        id="admin-attention-title"
                        className="text-lg font-semibold text-foreground"
                    >
                        Perlu perhatian
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Item yang mungkin perlu tindak lanjut.
                    </p>
                </div>
                {attentionItems.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                        {attentionItems.map((item) => (
                            <DashboardStatCard key={item.title} {...item} />
                        ))}
                    </div>
                ) : (
                    <div className="flex items-center gap-3 rounded-xl border border-border/70 bg-card/30 p-4">
                        <IconCheck
                            aria-hidden="true"
                            size={20}
                            className="text-primary"
                        />
                        <p className="text-sm text-muted-foreground">
                            Semua beres. Tidak ada item yang perlu ditinjau.
                        </p>
                    </div>
                )}
            </section>

            <section aria-labelledby="admin-overview-title" className="space-y-4">
                <h2
                    id="admin-overview-title"
                    className="text-lg font-semibold text-foreground"
                >
                    Ringkasan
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
Dashboard.layout = (page) => <AdminLayout needFull>{page}</AdminLayout>;
