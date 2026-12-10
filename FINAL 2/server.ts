import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import nodemailer from 'nodemailer';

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
      service: rawService,
      budget: rawBudget,
      message: rawMessage,
      receivedAt,
    };

    recentInquiries.unshift(inquiry);
    if (recentInquiries.length > 100) {
      recentInquiries.length = 100;
    }

    const smtpHost = process.env.SMTP_HOST?.trim();
    const smtpUser = process.env.SMTP_USER?.trim();
    const smtpPass = process.env.SMTP_PASS?.trim();
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const recipient =
      process.env.CONTACT_RECIPIENT_EMAIL?.trim() || 'urbandesignerscontact@gmail.com';

    let delivery: 'email' | 'recorded' = 'recorded';

    if (smtpHost && smtpUser && smtpPass && recipient) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        await transporter.sendMail({
          from: `"URBAN DESIGNERS Studio" <${smtpUser}>`,
          to: recipient,
          replyTo: rawEmail,
          subject: `[${inquiryId}] New Project Brief: ${rawService} (${rawBudget})`,
          text: [
            `Inquiry ID: ${inquiryId}`,
            `Name: ${rawName}`,
            `Email: ${rawEmail}`,
            `Service: ${rawService}`,
            `Budget: ${rawBudget}`,
            `Received: ${receivedAt}`,
            '',
            'Project Brief:',
            rawMessage,
          ].join('\n'),
          html: `
            <div style="font-family: sans-serif; color: #0F1F45; line-height: 1.6;">
              <h2 style="margin: 0 0 12px;">New Studio Inquiry (${escapeHtml(inquiryId)})</h2>
              <p><strong>Name:</strong> ${escapeHtml(rawName)}</p>
              <p><strong>Email:</strong> ${escapeHtml(rawEmail)}</p>
              <p><strong>Discipline:</strong> ${escapeHtml(rawService)}</p>
              <p><strong>Budget:</strong> ${escapeHtml(rawBudget)}</p>
              <hr style="border: none; border-top: 1px solid #E2E8F0; margin: 16px 0;" />
              <p style="white-space: pre-wrap;">${escapeHtml(rawMessage)}</p>
            </div>
          `,
        });

        delivery = 'email';
      } catch (err) {
        console.error('SMTP delivery fallback triggered:', err instanceof Error ? err.message : 'Unknown error');
      }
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
