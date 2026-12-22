import { usePage } from "@inertiajs/react";
import ArticleBody from "./ArticleBody";
import { ArticleTopics } from "@/Components/Item/ArticleCard";

function ArticleSection({ article }) {
    const user = usePage().props.auth?.user;

    return (
        <article className="mx-auto max-w-3xl">
            <div className="flex flex-col gap-5">
                <ArticleTopics topics={article.topics} />
                <div className="space-y-4">
                    <h1 className="text-3xl font-semibold leading-tight tracking-[-0.04em] text-foreground sm:text-5xl">
                        {article.title}
                        {!article.published &&
                            (user?.id === article.user_id ||
                                user?.is_admin) && (
                                <span className="ml-3 inline-flex rounded-full border border-border px-2.5 py-1 align-middle text-xs font-medium text-muted-foreground">
                                    Preview Mode
                                </span>
                            )}
                    </h1>
                    {article.synopsis && (
                        <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                            {article.synopsis}
                        </p>
                    )}
                    <p className="text-sm text-muted-foreground">
                        Ditulis oleh{" "}
                        <span className="font-medium text-foreground">
                            {article.user?.name}
                        </span>
                        {article.created_at && (
                            <span> · {article.created_at}</span>
                        )}
                    </p>
                </div>
            </div>
            {article.image && (
                <img
                    className="mt-8 max-h-[28rem] w-full rounded-2xl border border-border/70 object-cover"
                    src={
                        article.image.startsWith("http")
                            ? article.image
                            : `/images/articles/${article.image}`
                    }
                    alt={article.title}
                    loading="lazy"
                />
            )}
            <div className="mt-10 border-t border-border/70 pt-8">
                <ArticleBody
                    markdown={article.body ?? ""}
                    className="space-y-6 text-base leading-8 text-foreground"
                />
            </div>
        </article>
    );
}

export default ArticleSection;
