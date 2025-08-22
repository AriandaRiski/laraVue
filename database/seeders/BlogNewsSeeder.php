<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Carbon\Carbon;


class BlogNewsSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('blog_news')->insert([
            'uuid' => Str::uuid(),
            'title' => 'Contoh Berita',
            'content' => 'Ini adalah konten berita yang dimasukkan melalui seeder.',
            'category_id' => 1,
            'status' => 'published',
            'published_at' => Carbon::now(),
            'created_by' => 1,
            'updated_by' => 1,
            'created_at' => Carbon::now(),
            'updated_at' => Carbon::now(),
        ]);
    }
}
