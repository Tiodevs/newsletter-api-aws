const emailService = require('../services/emailService');
const storageService = require('../services/storageService');

exports.handler = async (event) => {
  try {
    for (const record of event.Records) {
      const { email } = JSON.parse(record.body);

      // Enviar email de boas-vindas
      await emailService.sendWelcomeEmail(email);

      // Salvar log no S3
      const bucketName = process.env.S3_BUCKET_NAME;
      const key = `logs/${Date.now()}-${email}.json`;
      const logData = {
        email,
        action: 'welcome_email_sent',
        timestamp: new Date().toISOString(),
      };
      await storageService.saveLog(bucketName, key, logData);

      console.log(`Processed subscription for ${email}`);
    }
  } catch (error) {
    console.error('Error in email worker:', error);
    throw error;
  }
};