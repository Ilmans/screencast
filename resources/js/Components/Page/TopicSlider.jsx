import ListTopics from "@/Components/Item/ListTopics";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useCallback, useEffect, useRef, useState } from "react";

function TopicSlider({ topics }) {
    const sliderRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    const updateScrollState = useCallback(() => {
        const slider = sliderRef.current;

        if (!slider) {
            return;
        }

        setCanScrollLeft(slider.scrollLeft > 0);
        setCanScrollRight(
            slider.scrollLeft + slider.clientWidth < slider.scrollWidth - 1
        );
    }, []);

    useEffect(() => {
        const slider = sliderRef.current;

        if (!slider) {
            return;
        }

        const activeTopic = slider.querySelector('[aria-current="page"]');

        if (activeTopic) {
            const sliderBounds = slider.getBoundingClientRect();
            const topicBounds = activeTopic.getBoundingClientRect();

            if (
                topicBounds.left < sliderBounds.left ||
                topicBounds.right > sliderBounds.right
            ) {
                slider.scrollLeft +=
                    topicBounds.left -
                    sliderBounds.left -
                    (slider.clientWidth - activeTopic.clientWidth) / 2;
            }
        }

        updateScrollState();

        const observer = new ResizeObserver(updateScrollState);
        observer.observe(slider);

        return () => observer.disconnect();
    }, [topics, updateScrollState]);

    function scrollTopics(direction) {
        const slider = sliderRef.current;

        slider?.scrollBy({
            left: direction * slider.clientWidth * 0.75,
            behavior: "smooth",
        });
    }

    const buttonClass =
        "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted/70 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-30";

    return (
        <nav
            aria-label="Topik pembelajaran"
            className="mt-4 flex items-center gap-1.5 sm:mt-5 sm:gap-2"
        >
            <button
                type="button"
                aria-label="Topik sebelumnya"
                aria-controls="series-topic-slider"
                className={buttonClass}
                disabled={!canScrollLeft}
                onClick={() => scrollTopics(-1)}
            >
                <IconChevronLeft aria-hidden="true" size={17} />
            </button>
            <div
                id="series-topic-slider"
                ref={sliderRef}
                onScroll={updateScrollState}
                className="min-w-0 flex-1 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
                <div                 className="flex w-max gap-1 px-0.5 sm:gap-1.5">
                    <ListTopics topics={topics} />
                </div>
            </div>
            <button
                type="button"
                aria-label="Topik berikutnya"
                aria-controls="series-topic-slider"
                className={buttonClass}
                disabled={!canScrollRight}
                onClick={() => scrollTopics(1)}
            >
                <IconChevronRight aria-hidden="true" size={17} />
            </button>
        </nav>
    );
}

export default TopicSlider;
