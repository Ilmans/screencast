import React from "react";
import { UserIcon } from "../../../lib/Icon";
import { convertSecondsToMinutes } from "../../../lib/Helper";
import { Link, usePage } from "@inertiajs/react";
import PlayerIcon from "../Icons/PlayerIcon";

function FakeVideoPlayer({ video, setPlay }) {
    const { isUserSubscribed } = usePage().props;
    const { user } = usePage().props.auth;
    const disabledPlay =
        !user ||
        (!user.is_admin &&
            video.access_level === "premium" &&
            !isUserSubscribed);
    return (
        <div
            className="z-20 overflow-hidden rounded-md bg-muted ring-1 ring-input"
            style={{ position: "absolute", inset: 0 }}
        >
            <div className="flex   h-full flex-col justify-between bg-background">
                <div className="relative flex h-full flex-1 items-center justify-center">
                    <div className="z-10 max-w-xl space-y-4">
                        {disabledPlay && (
                            <>
                                <div className="flex flex-col p-0">
                                    <h3 className="text-xl font-semibold leading-6 tracking-tighter">
                                        {!user
                                            ? "Perlu Login"
                                            : "Konten Premium"}
                                    </h3>
                                    <p className="mt-1.5 text-sm text-muted-foreground">
                                        Nikmati semua video berbayar dengan
                                        menjadi member premium. Kami menyediakan
                                        lebih dari 1000 video dan artikel
                                        premium yang bisa kamu nikmati.
                                    </p>
                                </div>
                                <div>
                                    <Link
                                        className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 bg-black dark:bg-foreground text-primary hover:bg-primary/90 h-10 px-4 py-2"
                                        href={
                                            user
                                                ? route("pricing")
                                                : route("login")
                                        }
                                    >
                                        <UserIcon className="w-4 h-4" />
                                        {!user ? "Login" : "Langganan "}
                                    </Link>
                                </div>
                            </>
                        )}
                    </div>

                    {!disabledPlay && (
                        <button
                            onClick={() => {
                                setPlay(true);
                            }}
                            className="items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 bg-primary  px-4 py-2 size-12 overflow-hidden grid group place-content-center rounded-full z-10 shadow-md shadow-background/20"
                        >
                            <PlayerIcon className="w-12 h-12" />
                        </button>
                    )}
                </div>
                <div className="flex items-center border-t justify-between gap-x-4 p-2 lg:p-4">
                    <div className="text-sm text-muted-foreground">
                        {convertSecondsToMinutes(video.duration_seconds)}
                    </div>
                    <div className="h-1 sm:h-3 bg-foreground/20 w-full rounded-full overflow-hidden">
                        <div className="w-20 sm:w-32 bg-foreground h-full" />
                    </div>
                    <div className="sm:flex hidden items-center [&_svg]:!text-foreground gap-x-1">
                        <button
                            onClick={() => {
                                if (disabledPlay) return false;
                                setPlay(true);
                            }}
                            className="inline-flex items-center justify-center whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 bg-secondary border dark:border-zinc-700 text-secondary-foreground hover:bg-secondary/80 size-9 rounded-full"
                        >
                            <PlayerIcon className="h-6 w-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export { FakeVideoPlayer };
