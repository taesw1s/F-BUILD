'use strict';
const express = require('express');
const path = require('path');
require('dotenv').config();
const app = express();
const PORT = Number(process.env.PORT) || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

app.disable('x-powered-by');
app.use(express.json({ limit: '20kb' }));
app.use(express.static(path.join(__dirname), { extensions: ['html'] }));

const clean = (value, max) => String(value || '').trim().slice(0, max);
app.post('/api/request', async (req, res) => {
  const order = clean(req.body.order, 300);
  const quantity = clean(req.body.quantity, 80);
  const phone = clean(req.body.phone, 30);
  const comment = clean(req.body.comment, 1000);
  if (!order || !phone) return res.status(400).json({ error: 'Укажите задачу и телефон.' });
  if (!BOT_TOKEN || !CHAT_ID) {
    console.error('Telegram integration is not configured.');
    return res.status(503).json({ error: 'Приём заявок временно недоступен. Попробуйте позже.' });
  }
  const message = [
    '🟢 <b>Новая заявка F-BUILD</b>',
    '',
    `<b>Запрос:</b> ${escapeHtml(order)}`,
    quantity ? `<b>Объём:</b> ${escapeHtml(quantity)}` : '',
    `<b>Телефон:</b> ${escapeHtml(phone)}`,
    comment ? `<b>Комментарий:</b> ${escapeHtml(comment)}` : '',
    '',
    '<i>Стоимость и наличие не заявлены — требуется уточнение.</i>'
  ].filter(Boolean).join('\n');
  try {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'HTML' })
    });
    if (!telegramResponse.ok) {
      console.error('Telegram API returned status:', telegramResponse.status);
      return res.status(502).json({ error: 'Не удалось передать заявку. Попробуйте позже.' });
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Telegram delivery failed:', error.message);
    return res.status(502).json({ error: 'Ошибка отправки заявки. Попробуйте позже.' });
  }
});
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}
app.get('/health', (_req, res) => res.json({ ok: true }));
app.listen(PORT, () => console.log(`F-BUILD server listening on ${PORT}`));
