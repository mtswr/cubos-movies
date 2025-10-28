import { S3Client } from '@aws-sdk/client-s3'

export function getS3Client() {
  const region = process.env.AWS_REGION as string
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID as string
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY as string

  if (!region || !accessKeyId || !secretAccessKey) {
    throw new Error('Missing AWS S3 environment variables')
  }

  return new S3Client({
    region,
    credentials: {
      accessKeyId,
      secretAccessKey,
    },
  })
}

export function buildPublicS3Url(key: string) {
  const base = process.env.S3_PUBLIC_BASE_URL
  if (base) return `${base.replace(/\/$/, '')}/${key}`
  const bucket = process.env.S3_BUCKET
  const region = process.env.AWS_REGION
  if (!bucket || !region) throw new Error('Missing S3 bucket/region')
  return `https://${bucket}.s3.${region}.amazonaws.com/${key}`
}


