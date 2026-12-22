import Logo from "@/Components/Logo";

function AuthSplitLayout({ title, children }) {
    return (
        <main className="min-h-svh bg-black font-sans text-neutral-100">
            <section className="flex min-h-svh items-center justify-center px-6 py-10 lg:w-1/2">
                <div className="w-full max-w-[328px]">
                    <Logo className="mb-5 text-base font-semibold text-neutral-100" />
                    <h1 className="mb-8 text-xl font-medium tracking-tight">
                        {title}
                    </h1>
                    {children}
                </div>
            </section>

            <aside className="fixed inset-y-0 right-0 hidden w-1/2 items-center justify-center border-l border-white/[0.04] bg-[#0e0e0f] px-12 lg:flex xl:px-20">
                <blockquote className="max-w-xl">
                    <p className="text-3xl font-medium leading-[1.55] tracking-[-0.035em] text-neutral-100 xl:text-[34px]">
                        “Everyone should learn how to program a computer because
                        it teaches you how to think.”
                    </p>
                    <footer className="mt-6 text-sm text-neutral-500">
                        — Steve Jobs
                    </footer>
                </blockquote>
            </aside>
        </main>
    );
}

export default AuthSplitLayout;
