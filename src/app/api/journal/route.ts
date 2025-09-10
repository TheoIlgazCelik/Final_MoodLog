import { NextRequest, NextResponse } from 'next/server';
import pool from '@/db';

export async function GET(req: NextRequest) {
    try {
        const res = await pool.query('SELECT entry_id, email, title, entry_text, date_created FROM journal ORDER BY date_created DESC');
        return NextResponse.json(res.rows);
    } catch (err) {
        console.error(err);
        return NextResponse.json({ error: 'Failed to fetch journal entries' }, { status: 500 });
    }
}

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { email, title, content } = body;

        const result = await pool.query(
            'INSERT INTO journal (email, title, entry_text, date_created) VALUES ($1, $2, $3, CURRENT_DATE) RETURNING entry_id, date_created',
            [email, title, content]
        );

        return NextResponse.json({ success: true, entry: result.rows[0] });
    } catch (err: any) {
        // Log full error details
        console.error('Error saving journal entry:', err.message, err.detail, err.code);
        return NextResponse.json({ 
            error: 'Failed to save journal entry', 
            detail: err.message || err 
        }, { status: 500 });
    }

}
