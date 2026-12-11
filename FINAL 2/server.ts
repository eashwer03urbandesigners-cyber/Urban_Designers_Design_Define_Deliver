
import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { Resend } from 'resend';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_SERVICES = new Set([
  'Website Development',
  'Mobile App Development',
  'UI/UX Design',
  'Page Handling',
  'Webpage Handling',
  'Social Media Handling',
  'UI/UX & Product Design',
  'Web Engineering',
  'Mobile Apps (iOS & Android)',
  'Design Systems',
  'Full Product Partnership',
]);

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface StoredInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  receivedAt: string;
}

const recentInquiries: StoredInquiry[] = [];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();
  const recipient =
    process.env.CONTACT_RECIPIENT_EMAIL?.trim() ||
    'urbandesignerscontact@gmail.com';

  const resend = apiKey ? new Resend(apiKey) : null;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'urban-designers-web',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/contact', async (req, res) => {
    const body = req.body;

    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    const rawName = typeof body.name === 'string' ? body.name.trim() : '';
    const rawEmail = typeof body.email === 'string' ? body.email.trim() : '';
    const rawPhone = typeof body.phone === 'string' ? body.phone.trim() : '';
    const rawService = typeof body.service === 'string' ? body.service.trim() : '';
    const rawBudgetInput = typeof body.budget === 'string' ? body.budget.trim() : '';
    const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';

    if (rawName.length < 2 || rawName.length > 100) {
      res.status(400).json({ ok: false, error: 'Please provide your name (2–100 characters).' });
      return;
    }

    if (!EMAIL_PATTERN.test(rawEmail) || rawEmail.length > 160) {
      res.status(400).json({ ok: false, error: 'Please provide a valid work email address.' });
      return;
    }
    const phoneDigits = rawPhone.replace(/\D/g, '');

    if (
  !/^\+?[\d\s().-]+$/.test(rawPhone) ||
  phoneDigits.length < 7 ||
  phoneDigits.length > 15 ||
  rawPhone.length > 25
) {
  res.status(400).json({
    ok: false,
    error: 'Please provide a valid phone number.',
  });
  return;
}

    if (!ALLOWED_SERVICES.has(rawService)) {
      res.status(400).json({ ok: false, error: 'Please select a valid service discipline.' });
      return;
    }

    if (rawBudgetInput.length > 100) {
      res.status(400).json({ ok: false, error: 'Budget input must be 100 characters or fewer.' });
      return;
    }

    const rawBudget = rawBudgetInput || 'Not specified';

    if (rawMessage.length < 15 || rawMessage.length > 2000) {
      res.status(400).json({
        ok: false,
        error: 'Please share a brief project overview (15–2,000 characters).',
      });
      return;
    }

    const inquiryId = `UD-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const receivedAt = new Date().toISOString();

    const inquiry: StoredInquiry = {
      id: inquiryId,
      name: rawName,
      email: rawEmail,
      phone: rawPhone,
      service: rawService,
      budget: rawBudget,
      message: rawMessage,
      receivedAt,
    };

    recentInquiries.unshift(inquiry);

    if (recentInquiries.length > 100) {
      recentInquiries.length = 100;
    }

    let delivery: 'email' | 'recorded' = 'recorded';

    if (resend && fromEmail && recipient) {
      try {
        const { data, error } = await resend.emails.send({
          from: fromEmail,
          to: [recipient],
          replyTo: rawEmail,
          subject: `[${inquiryId}] New Project Brief: ${rawService} (${rawBudget})`,
          text: [
            `Inquiry ID: ${inquiryId}`,
            `Name: ${rawName}`,
            `Email: ${rawEmail}`,
            `Phone: ${rawPhone}`,
            `Service: ${rawService}`,
            `Budget: ${rawBudget}`,
            `Received: ${receivedAt}`,
            '',
            'Project Brief:',
            rawMessage,
          ].join('\n'),
          html: `
            <div style="font-family: Arial, sans-serif; color: #0F1F45; line-height: 1.6; max-width: 650px; margin: auto;">
              <h2>URBAN DESIGNERS - New Project Inquiry</h2>
              <p><strong>Inquiry ID:</strong> ${escapeHtml(inquiryId)}</p>
              <p><strong>Name:</strong> ${escapeHtml(rawName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(rawEmail)}</p>
              <p><strong>Phone:</strong> ${escapeHtml(rawPhone)}</p>
              <p><strong>Service:</strong> ${escapeHtml(rawService)}</p>
              <p><strong>Budget:</strong> ${escapeHtml(rawBudget)}</p>
              <p><strong>Received:</strong> ${escapeHtml(receivedAt)}</p>
              <hr />
              <h3>Project Brief</h3>
              <p style="white-space: pre-wrap;">${escapeHtml(rawMessage)}</p>
            </div>
          `,
        });

        if (error) {
          throw new Error(error.message);
        }

        delivery = 'email';
        console.log('Resend email sent successfully:', data?.id);
      } catch (err) {
        console.error(
          'Resend email delivery failed:',
          err instanceof Error ? err.message : 'Unknown error'
        );
      }
    } else {
      console.warn('Resend configuration is incomplete. Email not sent.');
    }

    res.status(200).json({
      ok: true,
      inquiryId,
      delivery,
      receivedAt,
      summary: {
        name: rawName,
        service: rawService,
        budget: rawBudget,
      },
    });
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');

    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');

    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));

      app.get('*', (req, res, next) => {
        if (req.path.startsWith('/api/')) {
          next();
          return;
        }

        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`URBAN DESIGNERS server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
