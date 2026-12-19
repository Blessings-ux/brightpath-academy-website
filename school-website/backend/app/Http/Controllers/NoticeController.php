<?php

namespace App\Http\Controllers;

use App\Models\Notice;

class NoticeController extends Controller
{
    // GET /api/notices -> list of notices, oldest date first
    public function index()
    {
        return Notice::orderBy('notice_date')->get(['id', 'notice_date', 'category', 'title', 'body']);
    }
}
