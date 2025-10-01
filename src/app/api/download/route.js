import fs from 'fs'
import path from 'path'
import { NextResponse } from 'next/server'

export async function GET() {
    try {
        const filePath = path.join(
            process.cwd(),
            'public',
            'customers_sample.csv'
        )

        if (!fs.existsSync(filePath)) {
            return NextResponse.json(
                { error: 'File not found' },
                { status: 404 }
            )
        }

        const fileStream = fs.createReadStream(filePath)
        const headers = new Headers()
        headers.append('Content-Type', 'text/csv')
        headers.append(
            'Content-Disposition',
            'attachment; filename="customers_sample.csv"'
        )

        return new Response(fileStream, { headers })
    } catch (error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 })
    }
}
