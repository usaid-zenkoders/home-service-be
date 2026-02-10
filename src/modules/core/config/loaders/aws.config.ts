import { registerAs } from '@nestjs/config'
import { Logger } from '@nestjs/common'

export default registerAs('aws', () => {
    const aws = {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        region: process.env.AWS_REGION,
        s3BucketName: process.env.S3_BUCKET_NAME,
    }

    Logger.log(`AWS CONFIG:
AWS Region: ${aws.region}
S3 Bucket Name: ${aws.s3BucketName}
    `)

    return aws
})
