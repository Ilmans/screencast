import { Head, useForm } from "@inertiajs/react";
import PublicLayout from "@/Layouts/PublicLayout";
import { Button } from "@/Components/ui/button";

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    function submit(event) {
        event.preventDefault();
        post(route("verification.send"));
    }

    return (
        <>
            <Head title="Verifikasi email" />
            <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-16">
                <section className="w-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Verifikasi alamat email
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        Sebelum melanjutkan, verifikasi alamat email melalui
                        tautan yang kami kirim. Jika belum menerima email, kamu
                        bisa meminta tautan baru.
                    </p>
                    {status === "verification-link-sent" && (
                        <p
                            role="status"
                            className="mt-4 text-sm font-medium text-primary"
                        >
                            Tautan verifikasi baru telah dikirim ke alamat
                            emailmu.
                        </p>
                    )}
                    <form onSubmit={submit} className="mt-6">
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                            Kirim ulang email verifikasi
                        </Button>
                    </form>
                </section>
            </main>
        </>
    );
}

VerifyEmail.layout = (page) => <PublicLayout children={page} />;
