import { ApplicationStatus } from './schema';

interface EmailNotification {
  to: string;
  subject: string;
  body: string;
  sentAt: Date;
}

// Mock email service - logs to console
export function sendStatusChangeEmail(
  candidateEmail: string,
  candidateName: string,
  jobTitle: string,
  oldStatus: ApplicationStatus | null,
  newStatus: ApplicationStatus,
  notes?: string
): void {
  const email: EmailNotification = {
    to: candidateEmail,
    subject: `Application Status Update: ${jobTitle}`,
    body: generateEmailBody(candidateName, jobTitle, oldStatus, newStatus, notes),
    sentAt: new Date(),
  };

  // Mock: Log email to console
  console.log('========== EMAIL NOTIFICATION ==========');
  console.log(`To: ${email.to}`);
  console.log(`Subject: ${email.subject}`);
  console.log(`Sent At: ${email.sentAt.toISOString()}`);
  console.log('----------------------------------------');
  console.log(email.body);
  console.log('========================================\n');
}

function generateEmailBody(
  candidateName: string,
  jobTitle: string,
  oldStatus: ApplicationStatus | null,
  newStatus: ApplicationStatus,
  notes?: string
): string {
  let body = `Dear ${candidateName},\n\n`;

  if (!oldStatus) {
    body += `Thank you for applying to the position of ${jobTitle}.\n\n`;
    body += `Your application has been received and is currently under review.\n\n`;
  } else {
    body += `We wanted to update you on the status of your application for ${jobTitle}.\n\n`;
    body += `Your application status has been updated from "${oldStatus}" to "${newStatus}".\n\n`;
  }

  if (notes) {
    body += `Additional Information:\n${notes}\n\n`;
  }

  switch (newStatus) {
    case 'Screening':
      body += 'Your application is being reviewed by our hiring team.\n';
      break;
    case 'Interview Scheduled':
      body += 'Congratulations! We would like to schedule an interview with you.\n';
      break;
    case 'Interview Completed':
      body += 'Thank you for taking the time to interview with us.\n';
      break;
    case 'Offered':
      body += 'Congratulations! We are pleased to extend an offer to you.\n';
      break;
    case 'Rejected':
      body += 'After careful consideration, we have decided to move forward with other candidates.\n';
      body += 'We appreciate your interest and wish you the best in your job search.\n';
      break;
  }

  body += '\nBest regards,\nThe Hiring Team';

  return body;
}
