<?php

namespace App\Http\Controllers;

use App\Models\Enquiry;
use Illuminate\Http\Request;

class EnquiryController extends Controller
{
    // POST /api/enquiries -> saves the admissions form
    public function store(Request $request)
    {
        $data = $request->validate([
            'parent_name'    => 'required|string|max:255',
            'phone'          => 'required|string|max:30',
            'email'          => 'required|email|max:255',
            'class_applying' => 'required|string|max:60',
        ]);

        return response()->json(Enquiry::create($data), 201);
    }
}
