interface EmailOptions {
  to: string;
  subject: string;
  body: string;
}

class MockEmailTransport {
  async send(options: EmailOptions): Promise<void> {
    console.log('='.repeat(60));
    console.log('📧 MOCK EMAIL SENT');
    console.log('='.repeat(60));
    console.log(`To: ${options.to}`);
    console.log(`Subject: ${options.subject}`);
    console.log('-'.repeat(60));
    console.log(options.body);
    console.log('='.repeat(60));
  }
}

class EmailService {
  private transport: MockEmailTransport;

  constructor() {
    this.transport = new MockEmailTransport();
  }

  async sendReminderEmail(email: string, sessionData: { category: string; scheduledTime: string }): Promise<void> {
    const formattedDate = new Date(sessionData.scheduledTime).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    await this.transport.send({
      to: email,
      subject: '🔔 Time to reflect on your session',
      body: `
Hi there!

You had a ${sessionData.category} session scheduled on ${formattedDate}.

How did it go? Take a moment to log your outcome and reflect on the experience.

Log your outcome now: [Link to outcome form]

Best regards,
Your Outcome Dashboard Team
      `.trim()
    });
  }

  async sendWelcomeEmail(email: string): Promise<void> {
    await this.transport.send({
      to: email,
      subject: '👋 Welcome to Outcome Dashboard',
      body: `
Hi there!

Welcome to Outcome Dashboard! We're excited to help you track and reflect on your sessions.

You can now:
- Schedule sessions
- Set up notification preferences
- Log outcomes after each session
- View your analytics and progress

Get started: [Link to dashboard]

Best regards,
Your Outcome Dashboard Team
      `.trim()
    });
  }
}

export default new EmailService();
