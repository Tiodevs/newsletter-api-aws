const { Resend } = require('resend');

const resend = new Resend(process.env.RESEND_API_KEY);

class EmailService {
  async sendWelcomeEmail(email) {
    try {
      const data = await resend.emails.send({
        from: 'noreply@mefelipe.com.br', // Substitua pelo seu domínio verificado
        to: email,
        subject: 'Bem-vindo à nossa Newsletter!',
        html: '<p>Obrigado por se inscrever!</p>',
      });
      return data;
    } catch (error) {
      console.error('Error sending email:', error);
      throw error;
    }
  }
}

module.exports = new EmailService();