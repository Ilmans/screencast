import { Head, Link, useForm } from "@inertiajs/react";
import AuthSplitLayout from "@/Layouts/AuthSplitLayout";
import { Input } from "@/Components/ui/input";

export default function Login({ status, canResetPassword }) {
    const { data, setData, post, processing, errors } = useForm({
        email: "",
        password: "",
        remember: false,
    });

    function submit(event) {
        event.preventDefault();
        post(route("login"));
    }

    return (
        <>
            <Head title="Masuk" />
            <AuthSplitLayout title="Masuk ke CodingAsik">
                {status && (
                    <p className="mb-5 text-sm text-primary" role="status">
                        {status}
                    </p>
                )}
                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-xs font-medium text-neutral-300"
                        >
                            Email
                        </label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="username"
                            autoFocus
                            required
                            placeholder="nama@domain.com"
                            value={data.email}
                            onChange={(event) =>
                                setData("email", event.target.value)
                            }
                            className="h-9 border-[#242424] bg-black text-sm text-neutral-100 placeholder:text-neutral-600 focus-visible:border-primary focus-visible:ring-primary/40 focus-visible:ring-offset-0"
                        />
                        {errors.email && (
                            <p className="mt-1.5 text-xs text-red-400">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="mb-2 block text-xs font-medium text-neutral-300"
                        >
                            Password
                        </label>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            required
                            placeholder="Password"
                            value={data.password}
                            onChange={(event) =>
                                setData("password", event.target.value)
                            }
                            className="h-9 border-[#242424] bg-black text-sm text-neutral-100 placeholder:text-neutral-600 focus-visible:border-primary focus-visible:ring-primary/40 focus-visible:ring-offset-0"
                        />
                        {errors.password && (
                            <p className="mt-1.5 text-xs text-red-400">
                                {errors.password}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center justify-between text-xs text-neutral-400">
                        <label
                            htmlFor="remember"
                            className="flex items-center gap-2"
                        >
                            <input
                                id="remember"
                                name="remember"
                                type="checkbox"
                                checked={data.remember}
                                onChange={(event) =>
                                    setData("remember", event.target.checked)
                                }
                                className="size-3.5 accent-primary"
                            />
                            Ingat saya
                        </label>
                        {canResetPassword && (
                            <Link
                                href={route("password.request")}
                                className="transition-colors hover:text-neutral-100"
                            >
                                Lupa password?
                            </Link>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="h-[34px] w-full rounded-md bg-[#858585] px-4 text-xs font-medium text-black transition-colors hover:bg-[#a1a1a1] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? "Memproses..." : "Lanjutkan"}
                    </button>
                </form>

                <div className="my-5 flex items-center gap-3 text-xs text-neutral-500">
                    <span className="h-px flex-1 bg-[#222]" />
                    <span>Atau</span>
                    <span className="h-px flex-1 bg-[#222]" />
                </div>

                <p className="text-xs leading-5 text-neutral-500">
                    Masuk dengan email yang terdaftar untuk melanjutkan belajar.
                </p>
                <p className="mt-5 text-xs text-neutral-500">
                    Belum punya akun?{" "}
                    <Link
                        href={route("register")}
                        className="font-medium text-primary hover:text-blue-300"
                    >
                        Daftar
                    </Link>
                </p>
            </AuthSplitLayout>
        </>
    );
}
