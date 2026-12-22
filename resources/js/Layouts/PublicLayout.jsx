import React from "react";
import Header from "./Header";
import Footer from "./Footer";

function PublicLayout({ children, header = true, footer = true }) {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <a
                href="#page-content"
                className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
            >
                Lewati ke konten
            </a>
            {header && <Header />}
            <div id="page-content">{children}</div>
            {footer && <Footer />}
        </div>
    );
}

export default PublicLayout;
