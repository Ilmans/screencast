import InputError from "@/Components/InputError";
import { Button } from "@/Components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/Components/ui/dialog";
import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/Components/ui/select";
import { useForm } from "@inertiajs/react";
import MDEditor from "@uiw/react-md-editor";

import "@uiw/react-md-editor/markdown-editor.css";
import "./../../../../../css/md-custom.css";

import React from "react";

function ModalAddVideo({ serie, openModal, setOpenModal }) {
    const { data, setData, processing, errors, post } = useForm({
        series_id: serie.id,
        title: "",
        description: "",
        external_id: "",
        access_level: "premium",
    });

    const onChange = (e) => {
        const key = e.target.name;
        const value = e.target.value;
        setData({ ...data, [key]: value });
    };

    const submit = (e) => {
        e.preventDefault();
        post(route("admin.videos.store"));
    };
    return (
        <Dialog open={openModal}>
            <DialogContent setOpen={setOpenModal} className="">
                <DialogHeader>
                    <DialogTitle>Edit Video</DialogTitle>
                </DialogHeader>
                <form onSubmit={submit}>
                    <div className="space-y-1">
                        <Label className="text-sm">Judul Video</Label>
                        <Input
                            value={data.title}
                            onChange={onChange}
                            type="text"
                            name="title"
                            id="title"
                            className="w-full"
                        />
                        <InputError errors={errors} fieldName={"title"} />
                    </div>
                    <div className="space-y-1">
                        <Label className="text-sm">Youtube Video ID</Label>
                        <Input
                            value={data.external_id}
                            onChange={onChange}
                            type="text"
                            name="external_id"
                            id="external_id"
                            className="w-full"
                        />
                        <InputError errors={errors} fieldName={"external_id"} />
                    </div>
                    <div className="space-y-1">
                        <Label className="text-sm">Jenis Video</Label>
                        <Select
                            onValueChange={(value) => {
                                setData({ ...data, access_level: value });
                            }}
                            defaultValue={data.access_level}
                        >
                            <SelectTrigger>
                                {data.access_level === "free" ? "Free" : "Premium"}
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="free">Free</SelectItem>
                                <SelectItem value="premium">Premium</SelectItem>
                            </SelectContent>
                        </Select>
                        <InputError errors={errors} fieldName={"access_level"} />
                    </div>
                    
                    <div className="space-y-1 ">
                        <Label className="text-sm">Deskripsi Video</Label>
                        <MDEditor
                            preview={"edit"}
                            className=""
                            value={data.description}
                            onChange={(value) =>
                                setData({ ...data, description: value })
                            }
                        />
                        <InputError errors={errors} fieldName={"description"} />
                    </div>
                    <div className="mt-4">
                        <Button
                            type="submit"
                            size="sm"
                            disabled={processing}
                            variant="secondary"
                        >
                           {processing ? "Loading..." : "Simpan"}
                        </Button>
                    </div>
                </form>
            </DialogContent>
        </Dialog>
    );
}

export default ModalAddVideo;
