<?php

namespace App\Http\Controllers\Blogs;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    /**
     * Show the blogs page.
     */
    public function index(Request $request): Response
    {
        // Here you can fetch blogs from the database or any other source
        // For now, we will just return a static response

        return Inertia::render('blogs/news/Index', [
            'blogs' => [], // Replace with actual blogs data
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('blogs/news/Create', [
            'form_type' => 'create',
        ]);
    }

    public function store(Request $request): Response
    {
        // Validate and store the category
        return redirect()->route('blogs.news.index');
    }
}
