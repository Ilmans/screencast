import Logo from "@/Components/Logo";
import GlobalSearchDialog from "@/Components/GlobalSearchDialog";
import ThemeProvider from "@/Components/ThemeProvider";
import { Link, usePage } from "@inertiajs/react";
import {
    IconMenu2,
    IconSearch,
    IconUserCircle,
    IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";

const navigation = [
    { label: "Beranda", href: "/" },
    { label: "Seri", href: "/topics" },
    { label: "Artikel", href: "/articles" },
    { label: "Premium", href: "/pricing" },
];

function Header() {
    const { props, url } = usePage();
    const user = props.auth?.user;
    const [menuOpen, setMenuOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const currentPath = url.split("?")[0];
    const isHome = currentPath === "/";
    const isSeriesPage =
        currentPath === "/topics" || currentPath.startsWith("/topic/");
    const isOverlay = isHome || isSeriesPage;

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

    function isActive(href) {
        if (href === "/") {
            return currentPath === "/";
        }

        if (href === "/topics") {
            return isSeriesPage;
        }

        return currentPath === href || currentPath.startsWith(`${href}/`);
    }

    function linkClass(href) {
        return `whitespace-nowrap py-2 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            isActive(href)
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
        }`;
    }

    return (
        <header
            className={
                isOverlay
                    ? "absolute inset-x-0 top-0 z-40 bg-transparent"
                    : "sticky top-0 z-40 border-b border-border/70 bg-background/95 backdrop-blur"
            }
        >
            <nav
                aria-label="Navigasi utama"
                className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-6 px-4 font-sans sm:gap-8 sm:px-6 lg:gap-12 lg:px-8"
            >
                <div className="flex min-w-0 items-center">
                    <Logo className="shrink-0 text-[21px] font-semibold tracking-[-0.04em]" />
                    {!isOverlay && (
                        <span
                            aria-hidden="true"
                            className="mx-5 hidden h-5 w-px bg-border md:block"
                        />
                    )}
                    <div
                        className={`hidden items-center gap-6 md:flex ${
                            isOverlay ? "md:ml-7" : ""
                        }`}
                    >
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

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                    <button
                        type="button"
                        aria-label="Buka pencarian global"
                        onClick={() => setSearchOpen(true)}
                        className={`inline-flex h-9 items-center justify-center gap-2 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isOverlay
                                ? "border border-border/50 bg-background/30 hover:border-primary/60 hover:bg-background/70 hover:text-foreground"
                                : "border border-border hover:border-primary/60 hover:text-foreground"
                        }`}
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
                        className={`inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            isOverlay
                                ? "border border-border/50 bg-background/30 hover:border-primary/60 hover:bg-background/70 hover:text-primary"
                                : "border border-border hover:border-primary/60 hover:text-primary"
                        }`}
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
            <GlobalSearchDialog
                open={searchOpen}
                onOpenChange={setSearchOpen}
            />
        </header>
    );
}

export default Header;
