<?php

namespace Database\Seeders;

use App\Models\Notice;
use Illuminate\Database\Seeder;

class NoticeSeeder extends Seeder
{
    public function run(): void
    {
        $rows = [
            ['2026-12-12', 'Admission', 'Admission open for 2027-2028', 'Applications are now open for all classes.'],
            ['2026-12-18', 'Event', 'Parent–Teacher meeting', 'Saturday, 10:00 am. All parents are invited.'],
            ['2027-01-08', 'Academic', 'Term 1 begins', 'Students return in full uniform.'],
            ['2027-01-20', 'Event', 'Annual sports day', 'Houses compete across track and field.'],
            ['2027-02-05', 'Academic', 'Science fair', 'Student projects open to visitors.'],
            ['2027-02-22', 'Admission', 'Open day and campus tour', 'Meet our teachers and see classes in action.'],
        ];

        foreach ($rows as [$date, $cat, $title, $body]) {
            Notice::firstOrCreate(['title' => $title], ['notice_date' => $date, 'category' => $cat, 'body' => $body]);
        }
    }
}
