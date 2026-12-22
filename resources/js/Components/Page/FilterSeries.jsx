import SelectFiltering from "../SelectFiltering";
import Searching from "../Searching";

const filterOptions = [
    {
        name: "Terbaru",
        value: "newest",
    },
    {
        name: "Terlama",
        value: "oldest",
    },
    // most videos
    {
        name: "Terbanyak Video",
        value: "most_videos",
    },
    // least videos
    {
        name: "Tersedikit Video",
        value: "least_videos",
    },
    //most time
    {
        name: "Durasi Terlama",
        value: "most_time",
    },
    //least time
    {
        name: "Durasi Terpendek",
        value: "least_time",
    },
];

function FilterSeries() {
    return (
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
            <SelectFiltering
                name="sort"
                label="Urutkan"
                filterOptions={filterOptions}
                disabledDefault={true}
                preserveScroll={true}
            />
            <div className="w-full sm:w-64">
                <Searching
                    placeholder="Cari judul seri..."
                    preserveScroll={true}
                />
            </div>
        </div>
    );
}

export default FilterSeries;
