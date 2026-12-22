<?php

namespace App\Http\Controllers;

use App\Models\Page;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class PageController extends Controller
{
    
    public function index ()
    {
        $pages = Page::all();
        return inertia('Admin/Page/Index',compact('pages'));
    }

    public function show (Page $page)
    {
        return inertia('Page/Show',compact('page'));
    }

    public function store (Request $request) {
        $request->merge([
            'slug' => Str::slug($request->input('title', '')),
        ]);

        $data = $request->validate([
            'title' => ['required', 'string', 'min:5', 'max:30'],
            'content' => ['required', 'string', 'min:50'],
            'slug' => ['required', 'string', 'unique:pages,slug'],
        ]);

        Page::create($data);

        return back()->with('success', 'Page created successfully');
    }


    public function destroy (Page $page)
    {
        $page->delete();
        return back()->with('success','Page deleted successfully');
    }
}
