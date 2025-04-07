import { NextResponse } from 'next/server'

const ACCESS_TOKEN = 'EAAThFphJwlwBO55IGAmz2pria4KiDZBvnCSEDFwC1FkOZCkyRB39ZAai392N9VOSijzHv8ZAPUnLo9iy3AyFOj7QzZBQMBUTzPlYrbGZAqEZB6z0wRWswBXdRiPfs7sgZCa0Qi5HZBt6TGIVbu83qoUWe4rVMwmduduwhDipV0sa4AiLEin5OZAnznJZAOPGZChvEy1zbgZDZD' // Replace with your access token
const PIXEL_ID = '8804926739607133' // Replace with your Pixel ID

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventName, eventData } = body

    const response = await fetch(
      `https://graph.facebook.com/v18.0/${PIXEL_ID}/events`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          data: [
            {
              event_name: eventName,
              event_time: Math.floor(Date.now() / 1000),
              user_data: {
                client_ip_address: request.headers.get('x-forwarded-for') || '',
                client_user_agent: request.headers.get('user-agent') || '',
              },
              custom_data: eventData,
            },
          ],
          access_token: ACCESS_TOKEN,
        }),
      }
    )

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error?.message || 'Failed to send event to Facebook')
    }

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error('Conversion API Error:', error)
    return NextResponse.json(
      { error: 'Failed to process conversion event' },
      { status: 500 }
    )
  }
} 