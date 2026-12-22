import React, { useEffect } from "react";

function TablesOfContent({ markdown = "" }) {
    const [toc, setToc] = React.useState([]);

    useEffect(() => {
        const headings = [];

        const lines = markdown.split("\n");
        lines.forEach((line) => {
            if (line.startsWith("## ")) {
                const headingText = line.replace("## ", "");

                headings.push({
                    text: headingText,
                });
            }
        });

        setToc(headings);
    }, [markdown]);

    if (toc.length === 0) {
        return null;
    }

    const handleHeadingClick = (text) => {
        const headingElements = document.querySelectorAll("h2");
        headingElements.forEach((headingElement) => {
            if (headingElement.textContent === text) {
                headingElement.scrollIntoView({ behavior: "smooth" });
            }
        });
    };

    return (
        <nav
            aria-label="Daftar isi artikel"
            className="max-h-[70vh] overflow-y-auto rounded-xl border border-border/70 bg-card/35 p-4"
        >
            <h2 className="text-sm font-semibold text-foreground">
                Daftar isi
            </h2>
            <div className="mt-4 flex flex-col gap-2">
                {toc.map((item) => (
                    <button
                        type="button"
                        onClick={() => handleHeadingClick(item.text)}
                        key={item.text}
                        className="text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        {item.text}
                    </button>
                ))}
            </div>
        </nav>
    );
}

export default TablesOfContent;
