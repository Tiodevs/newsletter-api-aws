const queueService = require('../services/queueService');

class SubscriptionController {
  async subscribe(req, res) {
    try {
      const { email } = req.body;

      if (!email) {
        return res.status(400).json({ error: 'Email is required' });
      }

      // Enviar para fila SQS
      const queueUrl = process.env.SQS_QUEUE_URL;
      await queueService.sendMessage(queueUrl, { email });

      res.status(200).json({ message: 'Subscription request queued successfully' });
    } catch (error) {
      console.error('Error in subscription:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}

module.exports = new SubscriptionController();