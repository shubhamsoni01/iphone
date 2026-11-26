import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Razorpay from 'razorpay';
import { CATALOG, calculateAuthoritativeOrder } from './catalog.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ORDERS_FILE = path.join(__dirname, 'orders.json');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

function getRazorpayCredentials() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim() || '';
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
  return { keyId, keySecret, configured: Boolean(keyId && keySecret) };
}

function validateCustomer(customer) {
  if (!customer || typeof customer !== 'object') {
    return 'Customer details are required.';
  }
  const { fullName, mobile, email, address, city, state, pinCode } = customer;
  if (!fullName || fullName.trim().length < 2) return 'Please enter a valid full name.';
  if (!/^[6-9]\d{9}$/.test(String(mobile || '').trim())) {
    return 'Please enter a valid 10-digit Indian mobile number.';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())) {
    return 'Please enter a valid email address.';
  }
  if (!address || address.trim().length < 8) return 'Please enter your complete delivery address.';
  if (!city || city.trim().length < 2) return 'Please enter a valid city.';
  if (!state || state.trim().length < 2) return 'Please enter a valid state.';
  if (!/^\d{6}$/.test(String(pinCode || '').trim())) {
    return 'Please enter a valid 6-digit PIN code.';
  }
  return null;
}

function persistOrder(order) {
  let existing = [];
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      existing = JSON.parse(fs.readFileSync(ORDERS_FILE, 'utf-8'));
    }
  } catch {
    existing = [];
  }
  existing.unshift(order);
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(existing, null, 2), 'utf-8');
}

app.get('/api/health', (req, res) => {
  const { configured } = getRazorpayCredentials();
  res.json({
    ok: true,
    razorpayConfigured: configured,
    mode: 'test',
  });
});

app.get('/api/products', (req, res) => {
  res.json({ products: CATALOG });
});

app.post('/api/payments/create-order', async (req, res) => {
  try {
    const { keyId, keySecret, configured } = getRazorpayCredentials();
    if (!configured) {
      return res.status(503).json({
        error:
          'Razorpay Test Mode keys are not configured on the server. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your .env file to process payments.',
      });
    }

    const { customer, items } = req.body;
    const customerError = validateCustomer(customer);
    if (customerError) {
      return res.status(400).json({ error: customerError });
    }

    const calc = calculateAuthoritativeOrder(items);
    if (calc.error) {
      return res.status(400).json({ error: calc.error });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const receipt = `rcpt_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`;

    const rzpOrder = await razorpay.orders.create({
      amount: calc.total * 100, // Razorpay expects amount in paise
      currency: 'INR',
      receipt,
      notes: {
        customerName: customer.fullName.trim(),
        customerEmail: customer.email.trim(),
        customerMobile: customer.mobile.trim(),
      },
    });

    res.json({
      keyId,
      razorpayOrderId: rzpOrder.id,
      amount: rzpOrder.amount,
      currency: rzpOrder.currency,
      summary: calc,
    });
  } catch (err) {
    console.error('Razorpay order creation failed:', err);
    res.status(500).json({
      error: err?.error?.description || 'Unable to initiate payment order. Please try again.',
    });
  }
});

app.post('/api/payments/verify', (req, res) => {
  try {
    const { keySecret, configured } = getRazorpayCredentials();
    if (!configured) {
      return res.status(503).json({
        verified: false,
        error: 'Razorpay credentials are not configured on the server.',
      });
    }

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      customer,
      items,
    } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        verified: false,
        error: 'Missing Razorpay payment verification parameters.',
      });
    }

    const customerError = validateCustomer(customer);
    if (customerError) {
      return res.status(400).json({ verified: false, error: customerError });
    }

    const calc = calculateAuthoritativeOrder(items);
    if (calc.error) {
      return res.status(400).json({ verified: false, error: calc.error });
    }

    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const sigBuffer = Buffer.from(String(razorpay_signature), 'utf8');
    const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

    const isAuthentic =
      sigBuffer.length === expectedBuffer.length &&
      crypto.timingSafeEqual(sigBuffer, expectedBuffer);

    if (!isAuthentic) {
      return res.status(400).json({
        verified: false,
        error: 'Payment signature verification failed. Order was not created.',
      });
    }

    const dateStamp = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const orderNumber = `IPH-${dateStamp}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    const verifiedOrder = {
      orderId: orderNumber,
      razorpayOrderId: razorpay_order_id,
      razorpayPaymentId: razorpay_payment_id,
      status: 'PAID_AND_VERIFIED',
      createdAt: new Date().toISOString(),
      customer: {
        fullName: customer.fullName.trim(),
        mobile: customer.mobile.trim(),
        email: customer.email.trim(),
        address: customer.address.trim(),
        city: customer.city.trim(),
        state: customer.state.trim(),
        pinCode: customer.pinCode.trim(),
      },
      items: calc.items,
      subtotal: calc.subtotal,
      shipping: calc.shipping,
      total: calc.total,
      currency: 'INR',
    };

    persistOrder(verifiedOrder);

    res.json({
      verified: true,
      order: verifiedOrder,
    });
  } catch (err) {
    console.error('Payment verification error:', err);
    res.status(500).json({
      verified: false,
      error: 'Internal error during payment verification.',
    });
  }
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || name.trim().length < 2) {
    return res.status(400).json({ error: 'Please enter your name.' });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }
  if (!message || message.trim().length < 5) {
    return res.status(400).json({ error: 'Please enter a message (at least 5 characters).' });
  }

  res.json({
    ok: true,
    ticketId: `SUP-${crypto.randomBytes(3).toString('hex').toUpperCase()}`,
    message: 'Thank you for reaching out. Our support team will respond shortly.',
  });
});

app.listen(PORT, () => {
  console.log(`iPhone Store API server running on http://localhost:${PORT}`);
});
