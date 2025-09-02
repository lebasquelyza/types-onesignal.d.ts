import { NextResponse } from 'next/server'
export const dynamic='force-dynamic'
export async function GET(){const id=process.env.STRAVA_CLIENT_ID;const red=process.env.STRAVA_REDIRECT_URI;const url=`https://www.strava.com/oauth/authorize?client_id=${id}&response_type=code&redirect_uri=${encodeURIComponent(red!)}&scope=read,activity:read_all`;return NextResponse.redirect(url)}