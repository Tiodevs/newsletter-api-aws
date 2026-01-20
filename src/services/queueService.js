const { SQSClient, SendMessageCommand } = require('@aws-sdk/client-sqs');

const path = require('path');
// Load local .env for developer overrides (LOCAL_SQS_URL)
try { require('dotenv').config({ path: path.resolve(process.cwd(), '.env') }); } catch (e) { /* ignore */ }

const isOffline = process.env.IS_OFFLINE === 'true';
const sqsClient = new SQSClient({ 
  region: process.env.AWS_REGION || 'us-east-1',
  ...(isOffline && { endpoint: 'http://localhost:9324' })
});

class QueueService {
  async sendMessage(queueUrl, messageBody) {
    // Resolve effective queue URL. In local dev prefer LOCAL_SQS_URL to avoid
    // CloudFormation Ref objects being injected into environment variables.
    let effectiveQueueUrl = queueUrl;
    if (isOffline) {
      effectiveQueueUrl = process.env.LOCAL_SQS_URL || process.env.SQS_QUEUE_URL || 'http://localhost:9324/queue/newsletter-queue';
      if (typeof effectiveQueueUrl !== 'string' || effectiveQueueUrl.trim() === '[object Object]') {
        effectiveQueueUrl = 'http://localhost:9324/queue/newsletter-queue';
      }
    } else {
      if (!effectiveQueueUrl || typeof effectiveQueueUrl !== 'string' || effectiveQueueUrl.trim() === '[object Object]') {
        throw new Error(`Invalid queueUrl: ${JSON.stringify(effectiveQueueUrl)}`);
      }
    }

    const params = {
      QueueUrl: effectiveQueueUrl,
      MessageBody: JSON.stringify(messageBody),
    };

    try {
      const command = new SendMessageCommand(params);
      const result = await sqsClient.send(command);
      return result;
    } catch (error) {
      console.error('Error sending message to SQS:', error);
      throw error;
    }
  }
}

module.exports = new QueueService();