import PublicLayout from "@/Layouts/PublicLayout";
import SeriesCatalog from "@/Components/Page/SeriesCatalog";
import { Head } from "@inertiajs/react";

function Index({ topics, series }) {
    return (
        <>
            <Head title="Seri" />
            <SeriesCatalog
                title={
                    <>
                        Pilihan{" "}
                        <span className="text-primary">video</span> pemrograman
                    </>
                }
                topics={topics}
                series={series}
            />
        </>
    );
}

export default Index;

Index.layout = (page) => <PublicLayout children={page} />;
