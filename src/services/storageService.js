const { S3Client, PutObjectCommand } = require('@aws-sdk/client-s3');

const s3Client = new S3Client({ region: process.env.AWS_REGION || 'us-east-1' });

class StorageService {
  async saveLog(bucketName, key, logData) {
    const params = {
      Bucket: bucketName,
      Key: key,
      Body: JSON.stringify(logData),
      ContentType: 'application/json',
    };

    try {
      const command = new PutObjectCommand(params);
      const result = await s3Client.send(command);
      return result;
    } catch (error) {
      console.error('Error saving log to S3:', error);
      throw error;
    }
  }
}

module.exports = new StorageService();