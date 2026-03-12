import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { renderQueue } from '@/lib/queue';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { titleText, titleColor, durationInFrames } = body;

        const inputProps = {
            titleText: titleText || "Next-Gen AI Video Studio",
            titleColor: titleColor || "#3b82f6",
            logoUrl: "",
            durationInFrames: durationInFrames || 150
        };

        // 1. Insert a 'Queued' record into Supabase
        const { data, error } = await supabase
            .from('renders')
            .insert({
                title: inputProps.titleText,
                status: 'Queued',
                time_label: 'Just now'
            })
            .select()
            .single();

        if (error) {
            console.error('Supabase insert error:', error);
            return NextResponse.json({ error: 'Failed to create database record' }, { status: 500 });
        }

        const fallbackJobId = `job_${Date.now()}`;

        // 2. Add job to BullMQ
        try {
            await renderQueue.add('render-video', {
                recordId: data ? data.id : fallbackJobId,
                inputProps,
            });
        } catch (queueErr) {
            console.warn('Queue explicitly failed (Redis might be down).', queueErr);
        }

        return NextResponse.json({
            success: true,
            status: 'Queued',
            recordId: data ? data.id : fallbackJobId
        });

    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error('API Error:', error);
        return NextResponse.json(
            { error: 'Failed to queue render', details: message },
            { status: 500 }
        );
    }
}
