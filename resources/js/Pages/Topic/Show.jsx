import PublicLayout from "@/Layouts/PublicLayout";
import SeriesCatalog from "@/Components/Page/SeriesCatalog";
import { Head } from "@inertiajs/react";

function Show({ currentTopic, topics, series }) {
    return (
        <>
            <Head title={`Belajar ${currentTopic.name}`} />
            <SeriesCatalog
                title={
                    <>
                        Belajar pemrograman{" "}
                        <span className="text-primary">
                            {currentTopic.name}
                        </span>
                    </>
                }
                topics={topics}
                series={series}
            />
        </>
    );
}

export default Show;
Show.layout = (page) => <PublicLayout children={page} />;
