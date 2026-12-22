import React from "react";

function TitleSection({ title, desc }) {
    return (
        <div className="relative mb-8 pt-12">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {title}
            </h2>
            {desc && (
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
                    {desc}
                </p>
            )}
        </div>
    );
}

export default TitleSection;
