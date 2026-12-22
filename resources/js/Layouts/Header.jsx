import Logo from "@/Components/Logo";
import ThemeProvider from "@/Components/ThemeProvider";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from "@/Components/ui/dialog";
import { Link, router, usePage } from "@inertiajs/react";
import {
    IconMenu2,
    IconSearch,
    IconUserCircle,
    IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";

const navigation = [
    { label: "Seri", href: "/topics" },
    { label: "Artikel", href: "/articles" },
    { label: "Premium", href: "/pricing" },
];

function Header() {
    const { props, url } = usePage();
    const user = props.auth?.user;
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchValue, setSearchValue] = useState("");
    const currentPath = url.split("?")[0];

    useEffect(() => {
        setMenuOpen(false);
    }, [currentPath]);

    useEffect(() => {
        function handleShortcut(event) {
            if (
                (event.metaKey || event.ctrlKey) &&
                event.key.toLowerCase() === "k"
            ) {
                event.preventDefault();
                setSearchOpen(true);
            }
        }

        window.addEventListener("keydown", handleShortcut);
        return () => window.removeEventListener("keydown", handleShortcut);
    }, []);

    function searchSeries(event) {
        event.preventDefault();
        const search = searchValue.trim();

        if (!search) {
            return;
        }

        setSearchOpen(false);
        router.get("/topics", { search });
    }

    function isActive(href) {
        return href === "/"
            ? currentPath === "/"
            : currentPath === href || currentPath.startsWith(`${href}/`);
    }

    function linkClass(href) {
        return `whitespace-nowrap py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            isActive(href)
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
        }`;
    }

    return (
        <header className="sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur">
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-3 px-4 font-sans sm:gap-5 sm:px-6 lg:px-8"
            >
                <div className="flex min-w-0 items-center">
                    <Logo className="shrink-0 text-[21px] font-semibold tracking-[-0.04em]" />
                    <span
                        aria-hidden="true"
                        className="mx-5 hidden h-5 w-px bg-border md:block"
                    />
                    <div className="hidden items-center gap-6 md:flex">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={linkClass(item.href)}
                                aria-current={
                                    isActive(item.href) ? "page" : undefined
                                }
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-1 sm:gap-2">
                    <button
                        type="button"
                        aria-label="Cari seri"
                        onClick={() => setSearchOpen(true)}
                        className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border px-2.5 text-[13px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <IconSearch aria-hidden="true" size={16} />
                        <span className="hidden md:inline">Search...</span>
                        <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-sans text-[10px] leading-none text-muted-foreground sm:inline">
                            ⌘ K
                        </kbd>
                    </button>
                    <ThemeProvider />
                    <Link
                        href={user ? route("dashboard") : route("login")}
                        aria-label={user ? "Buka dashboard" : "Masuk ke akun"}
                        title={user ? "Dashboard" : "Masuk"}
                        className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <IconUserCircle aria-hidden="true" size={18} />
                    </Link>
                    <button
                        type="button"
                        className="inline-flex size-9 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
                        aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-navigation"
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        {menuOpen ? (
                            <IconX aria-hidden="true" size={20} />
                        ) : (
                            <IconMenu2 aria-hidden="true" size={20} />
                        )}
                    </button>
                </div>
            </nav>
            {menuOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-border/70 bg-background px-4 py-3 md:hidden"
                >
                    <div className="mx-auto flex max-w-7xl flex-col gap-1">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={linkClass(item.href)}
                                aria-current={
                                    isActive(item.href) ? "page" : undefined
                                }
                            >
                                {item.label}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
            <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
                <DialogContent
                    setOpen={setSearchOpen}
                    className="top-[20%] max-w-xl translate-y-0 gap-0 border-border bg-background p-0 sm:rounded-lg"
                >
                    <div className="border-b border-border p-5">
                        <DialogTitle className="text-base font-medium">
                            Cari seri pembelajaran
                        </DialogTitle>
                        <DialogDescription className="mt-1">
                            Temukan seri berdasarkan judul atau topik.
                        </DialogDescription>
                    </div>
                    <form
                        onSubmit={searchSeries}
                        className="flex items-center gap-3 p-4"
                    >
                        <IconSearch
                            aria-hidden="true"
                            size={18}
                            className="shrink-0 text-muted-foreground"
                        />
                        <input
                            autoFocus
                            type="search"
                            value={searchValue}
                            onChange={(event) =>
                                setSearchValue(event.target.value)
                            }
                            placeholder="Cari seri..."
                            aria-label="Cari seri pembelajaran"
                            className="h-10 min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                        />
                        <button
                            type="submit"
                            className="rounded-md bg-primary px-3 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                        >
                            Cari
                        </button>
                    </form>
                    <div className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
                        Tekan Enter untuk mencari
                    </div>
                </DialogContent>
            </Dialog>
        </header>
    );
}

export default Header;
