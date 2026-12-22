import { Link } from "@inertiajs/react";
import React from "react";

function Logo({ className = "" }) {
    return (
        <Link
            href="/"
            aria-label="CodingAsik, halaman utama"
            className={`inline-flex items-center text-lg font-semibold tracking-tight text-foreground ${className}`}
        >
            CodingAsik
            <span className="ml-1 text-primary" aria-hidden="true">
                .
            </span>
        </Link>
    );
}

export default Logo;
