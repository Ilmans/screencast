import { Head, Link, useForm } from "@inertiajs/react";
import AuthSplitLayout from "@/Layouts/AuthSplitLayout";
import { Input } from "@/Components/ui/input";

const fields = [
    { name: "name", label: "Nama lengkap", type: "text", autocomplete: "name" },
    {
        name: "username",
        label: "Username",
        type: "text",
        autocomplete: "username",
    },
    {
        name: "email",
        label: "Email",
        type: "email",
        autocomplete: "email",
    },
    {
        name: "password",
        label: "Password",
        type: "password",
        autocomplete: "new-password",
    },
    {
        name: "password_confirmation",
        label: "Konfirmasi password",
        type: "password",
        autocomplete: "new-password",
    },
];

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        username: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    function submit(event) {
        event.preventDefault();
        post(route("register"));
    }

    return (
        <>
            <Head title="Daftar" />
            <AuthSplitLayout title="Buat akun CodingAsik">
                <form onSubmit={submit} className="space-y-3">
                    {fields.map((field) => (
                        <div key={field.name}>
                            <label
                                htmlFor={field.name}
                                className="mb-1.5 block text-xs font-medium text-neutral-300"
                            >
                                {field.label}
                            </label>
                            <Input
                                id={field.name}
                                name={field.name}
                                type={field.type}
                                autoComplete={field.autocomplete}
                                required
                                placeholder={
                                    field.name === "email"
                                        ? "nama@domain.com"
                                        : field.label
                                }
                                value={data[field.name]}
                                onChange={(event) =>
                                    setData(field.name, event.target.value)
                                }
                                className="h-9 border-[#242424] bg-black text-sm text-neutral-100 placeholder:text-neutral-600 focus-visible:border-primary focus-visible:ring-primary/40 focus-visible:ring-offset-0"
                            />
                            {errors[field.name] && (
                                <p className="mt-1 text-xs text-red-400">
                                    {errors[field.name]}
                                </p>
                            )}
                        </div>
                    ))}

                    <button
                        type="submit"
                        disabled={processing}
                        className="h-[34px] w-full rounded-md bg-[#858585] px-4 text-xs font-medium text-black transition-colors hover:bg-[#a1a1a1] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {processing ? "Memproses..." : "Lanjutkan"}
                    </button>
                </form>

                <div className="my-4 flex items-center gap-3 text-xs text-neutral-500">
                    <span className="h-px flex-1 bg-[#222]" />
                    <span>Atau</span>
                    <span className="h-px flex-1 bg-[#222]" />
                </div>
                <p className="text-xs text-neutral-500">
                    Sudah punya akun?{" "}
                    <Link
                        href={route("login")}
                        className="font-medium text-primary hover:text-blue-300"
                    >
                        Masuk
                    </Link>
                </p>
            </AuthSplitLayout>
        </>
    );
}
