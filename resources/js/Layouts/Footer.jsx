import Logo from "@/Components/Logo";
import { Link, usePage } from "@inertiajs/react";
import {
    IconBrandFacebook,
    IconBrandGithub,
    IconBrandInstagram,
    IconBrandLinkedin,
    IconBrandX,
    IconBrandYoutube,
} from "@tabler/icons-react";

const navigation = [
    { label: "Seri", href: "/topics" },
    { label: "Artikel", href: "/articles" },
    { label: "Premium", href: "/pricing" },
];

const socialIcons = {
    facebook: IconBrandFacebook,
    github: IconBrandGithub,
    instagram: IconBrandInstagram,
    linkedin: IconBrandLinkedin,
    twitter: IconBrandX,
    x: IconBrandX,
    youtube: IconBrandYoutube,
};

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
    const linkGroups = [
        { title: "Jelajahi", links: navigation },
        {
            title: "Pembelajaran",
            links: [
                { label: "Riwayat tontonan", href: "/watch_histories" },
                { label: "Tonton nanti", href: "/watch_later" },
            ],
        },
        {
            title: "Akun",
            links: [
                { label: "Dashboard", href: "/dashboard" },
                { label: "Profil", href: "/profile" },
            ],
        },
        {
            title: "Informasi",
            links: [
                { label: "Privasi", href: "/privacy" },
                { label: "Ketentuan", href: "/terms" },
            ],
        },
    ];

    return (
        <footer className="border-t border-border/70 bg-background">
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:grid-cols-[minmax(0,1.6fr)_repeat(4,minmax(0,1fr))]">
                    <div className="col-span-2 max-w-sm sm:col-span-4 lg:col-span-1">
                        <Logo />
                        <p className="mt-4 line-clamp-4 text-sm leading-6 text-muted-foreground">
                            {website?.about ||
                                "Belajar web development lewat seri, video, dan artikel."}
                        </p>
                        {socials.length > 0 && (
                            <div className="mt-5 flex items-center gap-2">
                                {socials.map(([name, href]) => {
                                    const SocialIcon =
                                        socialIcons[name.toLowerCase()];

                                    return (
                                        <a
                                            key={name}
                                            href={href}
                                            target="_blank"
                                            rel="noreferrer"
                                            aria-label={name}
                                            title={name}
                                            className="inline-flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                        >
                                            {SocialIcon ? (
                                                <SocialIcon
                                                    aria-hidden="true"
                                                    size={18}
                                                    stroke={1.7}
                                                />
                                            ) : (
                                                <span
                                                    aria-hidden="true"
                                                    className="text-sm font-medium"
                                                >
                                                    {name.charAt(0).toUpperCase()}
                                                </span>
                                            )}
                                        </a>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {linkGroups.map((group) => (
                        <FooterLinks
                            key={group.title}
                            title={group.title}
                            links={group.links}
                        />
                    ))}
                </div>

                <div className="mt-12 border-t border-border/70 pt-6 text-xs text-muted-foreground">
                    <p>
                        © {new Date().getFullYear()} CodingAsik. Semua hak
                        dilindungi.
                    </p>
                </div>
            </div>
        </footer>
    );
}

function FooterLinks({ title, links }) {
    return (
        <div>
            <h2 className="text-sm font-semibold text-foreground">{title}</h2>
            <ul className="mt-5 flex flex-col gap-3">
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
