import { NextResponse } from 'next/server'
import { headers } from 'next/headers'

export async function GET (request) {
  return NextResponse.json({ message: 'Hello World' })
}

export async function POST (request) {
  const body = await request.json()
  const headersList = headers()

  const UserToken = headersList.get('x-auth-token')
  const ServerToken = headersList.get('x-auth-token-server')

  return NextResponse.json({
    message: 'Hello World Post',
    body,
    headersList
  })
}
