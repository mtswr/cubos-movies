import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getS3Client, buildPublicS3Url } from '@/lib/s3'
import { createPresignedPost } from '@aws-sdk/s3-presigned-post'
import { PutObjectCommand } from '@aws-sdk/client-s3'
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import { randomUUID } from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { type, contentType, size } = await request.json()
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowed.includes(contentType)) {
      return NextResponse.json({ error: 'Invalid content type' }, { status: 400 })
    }
    const maxSize = 5 * 1024 * 1024
    if (size && size > maxSize) {
      return NextResponse.json({ error: 'File too large' }, { status: 400 })
    }

    const bucket = process.env.S3_BUCKET as string
    if (!bucket) return NextResponse.json({ error: 'Missing S3_BUCKET' }, { status: 500 })

    const ext = contentType === 'image/png' ? 'png' : contentType === 'image/webp' ? 'webp' : 'jpg'
    const key = `uploads/${(session.user as { id: string }).id}/${type || 'image'}-${randomUUID()}.${ext}`

    const client = getS3Client()
    if (request.nextUrl.searchParams.get('method') === 'put') {
      const cmd = new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        ContentType: contentType,
      })
      const signedUrl = await getSignedUrl(client, cmd, { expiresIn: 60 })
      const publicUrlBase = process.env.NEXT_PUBLIC_S3_BASE_URL
      const publicUrl = publicUrlBase ? `${publicUrlBase.replace(/\/$/, '/')}${key}` : buildPublicS3Url(key)
      return NextResponse.json({ method: 'PUT', url: signedUrl, key, publicUrl })
    }

    const { url, fields } = await createPresignedPost(client, {
      Bucket: bucket,
      Key: key,
      Conditions: [
        ['content-length-range', 0, maxSize],
        ['starts-with', '$Content-Type', 'image/'],
        ['starts-with', '$key', 'uploads/']
      ],
      Fields: {
        'Content-Type': contentType,
        'success_action_status': '201'
      },
      Expires: 60,
    })

    const rawBase = process.env.NEXT_PUBLIC_S3_BASE_URL || ''
    const baseNoSlash = rawBase.replace(/\/+$/, '')
    const normalizedBase = baseNoSlash && !/^https?:\/\//i.test(baseNoSlash)
      ? `https://${baseNoSlash}`
      : baseNoSlash
    const publicUrl = normalizedBase
      ? `${normalizedBase}/${key}`
      : buildPublicS3Url(key)

    return NextResponse.json({ url, fields, key, publicUrl })
  } catch (_e) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}


