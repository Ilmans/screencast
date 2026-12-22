import { Input } from "@/Components/ui/input";
import { Label } from "@/Components/ui/label";
import MDeditor from "@uiw/react-md-editor";
import "@uiw/react-md-editor/markdown-editor.css";
import "./../../../../css/md-custom.css";
import Select from "react-select";

import { Textarea } from "@/Components/ui/textarea";
import { router, useForm, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import { Button } from "@/Components/ui/button";
import InputError from "@/Components/InputError";
import InputImage from "@/Components/InputImage";

function FormEditArticle({ article }) {
    // convert topic to options,there is value and lable
    const topic = usePage().props.topic;
    const options = topic.articles.map((topic) => ({
        value: topic.id,
        label: topic.name,
    }));

    //convert selected topic in articles to array of object (only ID)
    const selectedTopicIds = article.topics.map((topic) => topic.id);
   

    const { data, setData, processing, errors, post, recentlySuccessful } =
        useForm({
            topic: selectedTopicIds,
            image: null,
            title: article.title,
            synopsis: article.synopsis,
            body: article.body,
            image: null,
        });
    const onChange = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };

    const onSubmit = (e) => {
        e.preventDefault();
        post(`/article/${article.slug}`, {
            preserveScroll: true,
        });
    };

    return (
        <form onSubmit={onSubmit} action="" className="space-y-6">
            <div className="space-y-1">
                <Label htmlFor="title" value="">
                    Judul
                </Label>
                <Input
                    placeholder={"Judul artikel"}
                    name="title"
                    onChange={onChange}
                    value={data.title}
                />
                <InputError errors={errors} fieldName={"title"} />
            </div>
            <div>
                <InputImage
                    data={data}
                    setData={setData}
                    errors={errors}
                    width={720}
                    height={480}
                    name="image"
                    label="Image"
                    defaultimage={"/images/articles/" + article.image}
                />
            </div>
            <div className="space-y-1">
                <Label htmlFor="synopsis" value="">
                    Sinopsis
                </Label>
                <Textarea
                    placeholder={"Sinopsis artikel"}
                    name="synopsis"
                    onChange={onChange}
                    value={data.synopsis}
                />
                <InputError errors={errors} fieldName={"synopsis"} />
            </div>
            <div className="space-y-1 ">
                <Label htmlFor="topic" value="">
                    Topik Artikel
                </Label>
                <Select
                    value={options.filter((option) => data.topic.includes(option.value)).map((option) => ({value: option.value, label: option.label }))}
                    onChange={(value) => {
                        const newValue = value.map((value) => value.value);
                        setData({ ...data, topic: newValue });
                    }}
                    placeholder="Pilih topik"
                    name="topic"
                    isClearable={true}
                    className="items-center justify-between w-full h-10 text-sm bg-transparent border rounded-md border-input ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    isMulti={true}
                    options={options}
                />
                <InputError errors={errors} fieldName={"topic"} />
            </div>
            <div className="space-y-1">
                <Label htmlFor="body" value="">
                    {" "}
                    Konten utama{" "}
                </Label>
                <MDeditor
                    className="w-full h-96 "
                    value={data.body}
                    onChange={(value) => setData({ ...data, body: value })}
                />
                <InputError errors={errors} fieldName={"body"} />
            </div>
            <div className="space-y-1">
                <Button type="submit" size="lg">
                    {processing ? "Loading..." : "Update Artikel"}
                </Button>
                {recentlySuccessful && (
                    <span className="ml-1 text-muted-foreground">
                        Berhasil diupdate
                    </span>
                )}
            </div>
        </form>
    );
}

export default FormEditArticle;
