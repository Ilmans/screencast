import React from "react";

function ListVideoSidebar({
    children,
    showInMobile,
    setShowInMobile,
    title,
    description,
}) {
    if (!showInMobile) {
        return null;
    }

    return (
        <>
            <button
                type="button"
                aria-label="Tutup daftar episode"
                onClick={() => setShowInMobile(false)}
                className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <aside
                role="dialog"
                aria-modal="true"
                aria-labelledby="mobile-playlist-title"
                className="fixed inset-y-0 left-0 z-50 flex w-[min(88vw,360px)] flex-col border-r border-border bg-background shadow-2xl lg:hidden"
            >
                <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-5">
                    <div className="min-w-0">
                        <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                            Seri pembelajaran
                        </p>
                        <h2
                            id="mobile-playlist-title"
                            className="mt-2 text-base font-semibold leading-6"
                        >
                            {title}
                        </h2>
                        <p className="mt-1 text-xs text-muted-foreground">
                            {description}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowInMobile(false)}
                        aria-label="Tutup daftar episode"
                        className="inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                        <svg
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            width={18}
                            height={18}
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeWidth={2}
                                d="m5 5 14 14m0-14L5 19"
                            />
                        </svg>
                    </button>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto py-3">
                    {children}
                </div>
            </aside>
        </>
    );
}

export default ListVideoSidebar;
