import React from "react";
import { ArticleCard } from "./ArticleCard";
import { Skeleton } from "../ui/skeleton";

function ArticleSkeleton() {
    return [1, 2, 3].map((item) => (
        <ArticleCard key={item}>
            <Skeleton className="aspect-[16/10] w-full shrink-0 rounded-xl sm:aspect-[4/3] sm:w-40" />
            <div className="flex flex-1 flex-col gap-4">
                <Skeleton className="h-4 w-24 rounded-full" />
                <Skeleton className="h-6 w-full rounded-md" />
                <Skeleton className="h-4 w-full rounded-md" />
                <Skeleton className="h-4 w-2/3 rounded-md" />
            </div>
        </ArticleCard>
    ));
}

export default ArticleSkeleton;
