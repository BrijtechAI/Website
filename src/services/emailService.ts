// Form delivery via a Cloudflare Worker that sends through Resend.
// The worker holds the Resend API key as a secret; submissions land in
// support@brijtech.in with reply-to set to the visitor.
const FORM_ENDPOINT = 'https://brijtech-forms.crimson-silence-c874.workers.dev/';

export interface ProjectFormData {
  name: string;
  email: string;
  company: string;
  phone?: string;
  message: string;
  service: string;
  budget?: string;
  timeline?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
  service: string;
}

export interface NewsletterSignupData {
  email: string;
  source?: 'footer' | 'blog' | 'audit';
}

async function submitToInbox(fields: Record<string, string>): Promise<boolean> {
  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        subject: fields._subject,
        replyTo: fields._replyto,
        autoresponse: fields._autoresponse,
        fields: Object.fromEntries(
          Object.entries(fields).filter(([k]) => !k.startsWith('_'))
        ),
      }),
    });
    if (!response.ok) return false;
    const data = (await response.json().catch(() => null)) as
      | { success?: string | boolean }
      | null;
    return data?.success === true || data?.success === 'true';
  } catch (error) {
    console.error('Form submission failed:', error);
    return false;
  }
}

class EmailService {
  static async processProjectForm(formData: ProjectFormData): Promise<{
    success: boolean;
    message: string;
  }> {
    const sent = await submitToInbox({
      _subject: `Project request from ${formData.name} (${formData.company})`,
      _replyto: formData.email,
      _autoresponse:
        'Thank you for contacting BrijTech. We have received your project request and will reply within 1 business day. If your matter is urgent, write to support@brijtech.in.',
      Name: formData.name,
      Email: formData.email,
      Company: formData.company,
      Phone: formData.phone || 'Not provided',
      Service: formData.service,
      Budget: formData.budget || 'Not specified',
      Timeline: formData.timeline || 'Not specified',
      Message: formData.message,
    });
    return sent
      ? {
          success: true,
          message:
            'Thank you! We have received your project request. Our team will review your details and get back to you within 1 business day.',
        }
      : {
          success: false,
          message:
            'There was an error sending your request. Please try again or contact us directly at support@brijtech.in',
        };
  }

  static async processContactForm(formData: ContactFormData): Promise<{
    success: boolean;
    message: string;
  }> {
    const sent = await submitToInbox({
      _subject: `Contact form from ${formData.name} (${formData.company})`,
      _replyto: formData.email,
      _autoresponse:
        'Thank you for contacting BrijTech. We have received your message and will reply within 1 business day. If your matter is urgent, write to support@brijtech.in.',
      Name: formData.name,
      Email: formData.email,
      Company: formData.company,
      Service: formData.service,
      Message: formData.message,
    });
    return sent
      ? {
          success: true,
          message:
            'Thank you! We have received your message. Our team will review your details and get back to you within 1 business day.',
        }
      : {
          success: false,
          message:
            'There was an error sending your message. Please try again or contact us directly at support@brijtech.in',
        };
  }

  static async processNewsletterSignup(data: NewsletterSignupData): Promise<{
    success: boolean;
    message: string;
  }> {
    const email = data.email.trim();
    if (!email) {
      return { success: false, message: 'Please enter a valid email address.' };
    }
    const sent = await submitToInbox({
      _subject: `Newsletter signup (${data.source || 'site'})`,
      _replyto: email,
      Email: email,
      Source: data.source || 'site',
      Message: 'New newsletter subscription.',
    });
    return sent
      ? { success: true, message: "You're subscribed! We'll keep you posted." }
      : {
          success: false,
          message:
            'Could not complete signup. Please try again or email support@brijtech.in',
        };
  }
}

export default EmailService;
