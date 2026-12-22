import Logo from "@/Components/Logo";
import { Link, usePage } from "@inertiajs/react";

const navigation = [
    { label: "Seri", href: "/topics" },
    { label: "Artikel", href: "/articles" },
    { label: "Premium", href: "/pricing" },
];

function Footer() {
    const website = usePage().props.website;
    const socialSettings = website?.socials
        ? typeof website.socials === "string"
            ? JSON.parse(website.socials)
            : website.socials
        : {};
    const socials = Object.entries(socialSettings).filter(
        ([, href]) => typeof href === "string" && href.length > 0
    );

    return (
        <footer className="border-t border-border/70 bg-background">
            <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_.8fr_.8fr] lg:px-8">
                <div className="max-w-sm">
                    <Logo />
                    <p className="mt-4 text-sm leading-6 text-muted-foreground">
                        {website?.about ||
                            "Belajar web development lewat seri, video, dan artikel."}
                    </p>
                    {socials.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                            {socials.map(([name, href]) => (
                                <a
                                    key={name}
                                    href={href}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                                >
                                    {name.charAt(0).toUpperCase() +
                                        name.slice(1)}
                                </a>
                            ))}
                        </div>
                    )}
                </div>

                <FooterLinks title="Jelajahi" links={navigation} />
                <FooterLinks
                    title="Informasi"
                    links={[
                        { label: "Privasi", href: "/privacy" },
                        { label: "Ketentuan", href: "/terms" },
                        { label: "Dashboard", href: "/dashboard" },
                    ]}
                />
            </div>
            <div className="border-t border-border/70">
                <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
                    <p>CodingAsik — belajar pemrograman lewat praktik.</p>
                    <p>© {new Date().getFullYear()} CodingAsik</p>
                </div>
            </div>
        </footer>
    );
}

function FooterLinks({ title, links }) {
    return (
        <div>
            <h2 className="text-sm font-semibold text-foreground">{title}</h2>
            <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-sm text-muted-foreground transition-colors hover:text-primary"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default Footer;
