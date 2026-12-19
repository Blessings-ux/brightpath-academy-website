<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use App\Models\Message;
use App\Models\Notice;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    public function enquiries()
    {
        return Enquiry::latest()->get();
    }

    public function messages()
    {
        return Message::latest()->get();
    }

    public function storeNotice(Request $request)
    {
        $data = $request->validate([
            'notice_date' => 'required|date',
            'category'    => 'required|in:Admission,Event,Academic',
            'title'       => 'required|string|max:255',
            'body'        => 'required|string|max:255',
        ]);

        return response()->json(Notice::create($data), 201);
    }

    public function destroyNotice(Notice $notice)
    {
        $notice->delete();

        return response()->noContent();
    }
}