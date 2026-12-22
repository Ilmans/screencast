import ConfirmDelete from "@/Components/ConfirmDelete";
import { Button } from "@/Components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/Components/ui/card";
import UserLayout from "@/Layouts/UserLayout";
import { Head, Link } from "@inertiajs/react";
import { IconEye, IconTrash } from "@tabler/icons-react";
import React, { useState } from "react";

function Index({ watchLater }) {
    const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    return (
        <div className="max-w-4xl">
            <Head title="Watch Later" />

            <Card className="md:p-6 space-y-6 border-none">
                <CardHeader>
                    <CardTitle>Tonton Nanti</CardTitle>
                    <CardDescription>
                        Video yang kamu simpan untuk ditonton nanti akan muncul di sini.
                    </CardDescription>
                </CardHeader>
            </Card>

            <ConfirmDelete
                text={`Apakah kamu yakin ingin menghapus serie ini dari daftar tontonan kamu?`}
                urlDelete={`watch_later/${selectedId}`}
                openConfirmDelete={openConfirmDelete}
                setOpenConfirmDelete={setOpenConfirmDelete}
            />

            <div className="mt-6 grid md:grid-cols-3 gap-4">
                {watchLater.data.map((savedVideo) => (
                    <Card key={savedVideo.id} className="p-4 ">
                        <CardHeader>
                            <CardTitle className="text-xs   font-medium">
                                {savedVideo.video.title}
                            </CardTitle>
                            <CardDescription className="text-xs  ">
                                {savedVideo.video.serie.title} · Ditambahkan {savedVideo.created_at}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex gap-x-2">
                            <Link
                                href={route("serie.watch", [
                                    savedVideo.video.serie.slug,
                                    savedVideo.video.id,
                                ])}
                                size="lg"
                                className="rounded-full py-0.5 text-xs flex w-fit items-center bg-muted px-4 hover:bg-accent justify-between gap-x-2"
                            >
                                <IconEye size={18} />
                                Tonton Sekarang
                            </Link>
                            <button
                                onClick={() => {
                                    setSelectedId(savedVideo.id);
                                    setOpenConfirmDelete(true);
                                }}
                                size="lg"
                                className="rounded-full py-0.5 text-xs flex w-fit items-center text-red-500 px-4 hover:bg-accent justify-between gap-x-2"
                            >
                                <IconTrash size={18} />
                                Hapus
                            </button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

export default Index;
Index.layout = (page) => <UserLayout children={page} needFull={true} />;
