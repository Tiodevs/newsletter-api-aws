const { SQSClient, SendMessageCommand } = require('@aws-sdk/client-sqs');

const isOffline = process.env.IS_OFFLINE === 'true';
const sqsClient = new SQSClient({ 
  region: process.env.AWS_REGION || 'us-east-1',
  ...(isOffline && { endpoint: 'http://localhost:9324' })
});

class QueueService {
  async sendMessage(queueUrl, messageBody) {
    const params = {
      QueueUrl: queueUrl,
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