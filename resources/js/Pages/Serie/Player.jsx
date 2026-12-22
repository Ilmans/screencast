import React, { useCallback, useEffect, useState } from "react";
import ReactPlayer from "react-player";
import { FakeVideoPlayer } from "@/Components/Page/FakeVideoPlayer";
import { usePage } from "@inertiajs/react";
import axios from "axios";

function Player({ video }) {
    const { user } = usePage().props.auth;
    const [play, setPlay] = useState(false);
    const [prevWatchTime, setPrevWatchTime] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);

    const saveWatchTime = useCallback(
        (time) => {
            if (user?.is_admin) {
                return;
            }
            setPrevWatchTime(time);

            axios
                .post("/save-watch-progress", {
                    video_id: video.id,
                    position_seconds: Math.floor(time),
                })
                .catch((error) => {
                    console.error("Could not save video progress.", error);
                });
        },
        [user?.is_admin, video.id]
    );

    useEffect(() => {
        if (currentTime - prevWatchTime > 10 && play) {
            saveWatchTime(currentTime);
        }
    }, [currentTime, play, prevWatchTime, saveWatchTime]);

    useEffect(() => {
        setPlay(false);
        setCurrentTime(0);
        setPrevWatchTime(0);
    }, [video.id]);

    function handleContextMenu(event) {
        event.preventDefault();
    }

    return (
        <div className="relative aspect-video w-full overflow-hidden bg-black">
            {!play ? (
                <FakeVideoPlayer video={video} setPlay={setPlay} />
            ) : (
                <div
                    onContextMenu={handleContextMenu}
                    className="absolute inset-0 z-20 overflow-hidden bg-black"
                >
                    <ReactPlayer
                        onTimeUpdate={(event) => {
                            setCurrentTime(event.currentTarget.currentTime);
                        }}
                        controls
                        height="100%"
                        width="100%"
                        src={`https://www.youtube.com/watch?v=${video.external_id}`}
                        playing={play}
                    />
                </div>
            )}
        </div>
    );
}

export default Player;
