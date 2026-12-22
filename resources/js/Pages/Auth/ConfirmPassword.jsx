import { Head, useForm } from "@inertiajs/react";
import PublicLayout from "@/Layouts/PublicLayout";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import InputError from "@/Components/InputError";

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm({
        password: "",
    });

    function submit(event) {
        event.preventDefault();
        post(route("password.confirm"));
    }

    return (
        <>
            <Head title="Konfirmasi password" />
            <main className="mx-auto flex min-h-[70vh] max-w-xl items-center px-4 py-16">
                <section className="w-full rounded-2xl border border-border bg-card p-6 sm:p-8">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Konfirmasi password
                    </h1>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                        Masukkan password untuk melanjutkan ke bagian akun yang
                        aman.
                    </p>
                    <form onSubmit={submit} className="mt-6 space-y-4">
                        <div>
                            <Label htmlFor="password" value="Password" />
                            <Input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                autoComplete="current-password"
                                autoFocus
                                required
                                className="mt-2"
                                onChange={(event) =>
                                    setData("password", event.target.value)
                                }
                            />
                            <InputError
                                errors={errors}
                                fieldName="password"
                                className="mt-2"
                            />
                        </div>
                        <Button
                            type="submit"
                            disabled={processing}
                            className="bg-primary text-primary-foreground hover:bg-primary/90"
                        >
                            Konfirmasi
                        </Button>
                    </form>
                </section>
            </main>
        </>
    );
}

ConfirmPassword.layout = (page) => <PublicLayout children={page} />;
