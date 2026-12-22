import InputWithIcon from "@/Components/InputWithIcon";
import { Button } from "@/Components/ui/button";
import { router, usePage } from "@inertiajs/react";
import React, { useEffect, useRef } from "react";
import { SearchIcon } from "../../../../lib/Icon";

function FormFilterLazy({ setListArticles }) {
    const topics = usePage().props.topic?.articles ?? [];
    const params = new URLSearchParams(window.location.search);
    const searchParams = params.get("search");
    const topicParams = params.get("topic");
    const firstRenderRef = useRef(true);
    const [selectedTopic, setSelectedTopic] = React.useState(topicParams || "");
    const [search, setSearch] = React.useState(searchParams || "");

    const handleFilter = () => {
        router.reload({
            preserveScroll: true,
            preserveState: true,
            data: { topic: selectedTopic, search, page: 1 },
            only: ["articles"],
            onSuccess: ({ props }) => {
                setListArticles(props.articles);
            },
        });
    };

    useEffect(() => {
        if (firstRenderRef.current) {
            firstRenderRef.current = false;
            return;
        }

        const debounce = setTimeout(() => {
            handleFilter();
        }, 300);
        return () => {
            clearTimeout(debounce);
        };
    }, [selectedTopic, search]);

    return (
        <div className="space-y-5 rounded-2xl border border-border/70 bg-card/35 p-5">
            <h2 className="text-base font-semibold text-foreground">
                Filter artikel
            </h2>
            <div className="flex flex-wrap gap-2">
                {topics.map((topic) => (
                    <Button
                        type="button"
                        onClick={() => {
                            setSelectedTopic((selected) =>
                                selected === topic.slug ? "" : topic.slug
                            );
                        }}
                        aria-pressed={selectedTopic === topic.slug}
                        className={`h-8 rounded-full px-3 text-xs ${
                            selectedTopic === topic.slug
                                ? "border-primary/50 bg-primary/10 text-primary hover:bg-primary/15"
                                : "border-border/80 bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                        variant="outline"
                        size="sm"
                        key={topic.id}
                    >
                        {topic.name}
                    </Button>
                ))}
            </div>
            <div className="space-y-2">
                <label
                    htmlFor="article-search"
                    className="text-sm font-medium text-foreground"
                >
                    Cari
                </label>
                <InputWithIcon
                    id="article-search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Cari artikel"
                    icon={<SearchIcon className="size-4" />}
                    className="h-10 rounded-lg border-border/70 bg-background/70 pl-10 text-foreground placeholder:text-muted-foreground/80"
                />
            </div>
        </div>
    );
}

export default FormFilterLazy;
