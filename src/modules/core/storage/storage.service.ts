// NestJS
import { Injectable, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { File as MulterFile } from '@nest-lab/fastify-multer'

// AWS
import { getSignedUrl } from '@aws-sdk/s3-request-presigner'
import {
    GetObjectCommand,
    GetObjectCommandOutput,
    PutObjectCommand,
    PutObjectCommandOutput,
    S3Client,
} from '@aws-sdk/client-s3'

// NodeJS
import { createS3FileKey } from '../../../utils/common'

@Injectable()
export class StorageService {
    s3Client: S3Client
    bucketName: string
    region: string

    constructor(configService: ConfigService) {
        // Take ENV vars
        const accessKeyId = configService.get<string>('aws.accessKeyId') || ''
        const secretAccessKey = configService.get<string>('aws.secretAccessKey') || ''
        const region = configService.get<string>('aws.region') || ''

        // Init S3 Client
        this.s3Client = new S3Client({
            region,
            credentials: {
                accessKeyId,
                secretAccessKey,
            },
        })

        // Init bucket name
        this.bucketName = configService.get<string>('aws.s3BucketName') || ''
        if (!this.bucketName) {
            Logger.error('[Storage Service] [S3] [Constructor] Bucket Name is required')
        }

        // Init region
        this.region = configService.get<string>('aws.region') || ''
        if (!this.region) {
            Logger.error('[Storage Service] [S3] [Constructor] Region is required')
        }
    }

    /**
     * @description ### Upload file to S3 (Creates Object in S3 Bucket)
     * @param {MulterFile} file
     */
    private async sendFile(file: MulterFile): Promise<{ key: string; url: string; data: PutObjectCommandOutput }> {
        const key = createS3FileKey(file.originalname)

        console.log('Put Object Command: ', {
            key,
            bucket: this.bucketName,
            file: file,
        })

        const createFileCommand = new PutObjectCommand({
            Bucket: this.bucketName,
            Key: key,
            Body: file.buffer,
            ContentType: file.mimetype,
        })

        const data = await this.s3Client.send(createFileCommand)

        const url = `https://${this.bucketName}.s3.${this.region}.amazonaws.com/${key}`

        return {
            key,
            url,
            data,
        }
    }

    /**
     * @description ### Upload multiple files to S3
     * @param {Array<MulterFile>} files
     * @returns {Promise<{ key: string; data: PutObjectCommandOutput }>[]} filesPromises
     * @private
     */
    private sendFiles(files: Array<MulterFile>): Promise<{ key: string; data: PutObjectCommandOutput; url: string }>[] {
        return files.map(async f => {
            const key = createS3FileKey(f.originalname)

            const createFileCommand = new PutObjectCommand({
                Bucket: this.bucketName,
                Key: key,
                Body: f.buffer,
                ContentType: f.mimetype,
            })

            return {
                key,
                url: `https://${this.bucketName}.s3.${this.region}.amazonaws.com/${key}`,
                data: await this.s3Client.send(createFileCommand),
            }
        })
    }

    /**
     * @description ### Gets file/object from S3 Bucket
     * @param {string} name
     */
    private async getFile(name: string): Promise<GetObjectCommandOutput> {
        const getFileCommand = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: name,
        })

        return this.s3Client.send(getFileCommand)
    }

    /**
     * @description ### Get signed URL of an Object from S3
     * @param {string} name Key of the object
     * @param {number} expiresIn Number of seconds to expire, default is 100 years.
     * @private
     */
    private async getSignedURLOf(name: string, expiresIn?: number): Promise<string> {
        const getObjectCommand = new GetObjectCommand({
            Bucket: this.bucketName,
            Key: name,
        })

        const ONE_DAY = 60 * 60 * 24
        const ONE_WEEK = ONE_DAY * 7 // Max expiry limit by S3

        return getSignedUrl(this.s3Client, getObjectCommand, {
            expiresIn: expiresIn || ONE_WEEK,
        })
    }

    /**
     * @description ### Uploads a file to S3 and get Sign URL in return
     * @param {MulterFile} file
     * @returns {Promise<{name: string, eTag: string, versionId: string, url: string, key: string}>}
     */
    async addFile(file: MulterFile): Promise<{
        name: string
        url: string
        key: string
    }> {
        const { key, url } = await this.sendFile(file)

        return {
            name: file.originalname,
            key,
            url,
        }
    }

    /**
     * @description ### Uploads multiple files to S3 at once, and returns Signed URLs for all uploaded files.
     * @param {Array<File>} files
     */
    async addMultipleFiles(files: Array<MulterFile>): Promise<{
        totalFilesCount: number
        uploadedFilesCount: number
        URLsCount: number
        URLs: string[]
    }> {
        console.time('[StorageService][addMultipleFiles][ExecutionTime]')
        const filesUploadedPromises = this.sendFiles(files)

        const filesUploaded = await Promise.allSettled(filesUploadedPromises)

        const urls = filesUploaded
            .map(f => {
                if (f.status === 'fulfilled') {
                    return f.value.url
                } else {
                    return null
                }
            })
            .filter(url => url !== null)

        Logger.log(`Files Uploaded: ${filesUploaded.length},\nURLs:`, urls)

        console.timeEnd('[StorageService][addMultipleFiles][ExecutionTime]')

        return {
            totalFilesCount: files.length,
            uploadedFilesCount: filesUploaded.length,
            URLsCount: urls.length,
            URLs: urls,
        }
    }
}
