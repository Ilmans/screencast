import SelectFiltering from "../SelectFiltering";
import Searching from "../Searching";

const filterOptions = [
    {
        name: "Terbaru",
        value: "newest",
    },
    {
        name: "Terbanyak Video",
        value: "most_videos",
    },
    {
        name: "Durasi Terlama",
        value: "most_time",
    },
    {
        name: "Terlama",
        value: "oldest",
    },
    {
        name: "Tersedikit Video",
        value: "least_videos",
    },
    {
        name: "Durasi Terpendek",
        value: "least_time",
    },
];

function FilterSeries() {
    return (
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <div className="order-1 w-full sm:order-2 sm:w-64">
                <Searching
                    placeholder="Cari judul seri..."
                    inputClassName="h-10 rounded-lg border-border/70 bg-background/70 pl-10 text-foreground placeholder:text-muted-foreground/80"
                    preserveScroll
                />
            </div>
            <SelectFiltering
                name="sort"
                label="Urutkan"
                filterOptions={filterOptions}
                disabledDefault={true}
                triggerClassName="h-10 rounded-lg border-border/70 bg-background/70 sm:w-40"
                preserveScroll
            />
        </div>
    );
}

export default FilterSeries;
