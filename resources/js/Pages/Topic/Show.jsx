import PublicLayout from "@/Layouts/PublicLayout";
import SeriesCatalog from "@/Components/Page/SeriesCatalog";
import { Head } from "@inertiajs/react";

function Show({ currentTopic, topics, series }) {
    return (
        <>
            <Head title={currentTopic.name} />
            <SeriesCatalog
                topics={topics}
                series={series}
            />
        </>
    );
}

export default Show;
Show.layout = (page) => <PublicLayout children={page} />;
