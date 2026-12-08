import test from 'node:test';
import assert from 'node:assert/strict';
import { projectEmail } from '../lib/inquiry-email.ts';
import { EMAIL, WHATSAPP_URL } from '../lib/content.ts';

const inquiry = { email: 'visitor@example.com' };

test('email and Gmail drafts keep the email and service in matching fields', () => {
  const links = projectEmail(inquiry, EMAIL, 'Design & video');
  const mail = new URL(links.mailto);
  const gmail = new URL(links.gmail);
  assert.equal(mail.pathname, 'info@tieropdigital.com');
  assert.equal(gmail.searchParams.get('to'), mail.pathname);
  assert.equal(gmail.searchParams.get('su'), mail.searchParams.get('subject'));
  assert.equal(gmail.searchParams.get('body'), mail.searchParams.get('body'));
  const body = mail.searchParams.get('body');
  for (const detail of [inquiry.email, 'free call or meeting', 'Service: Design & video']) assert.ok(body.includes(detail));
});

test('service text cannot create extra mail headers or URL parameters', () => {
  const links = projectEmail(inquiry, EMAIL, 'Discuss #ideas &bcc=other@example.com?');
  const mail = new URL(links.mailto);
  assert.deepEqual([...mail.searchParams.keys()], ['subject', 'body']);
  assert.equal(mail.hash, '');
  assert.ok(mail.searchParams.get('body').includes('Service: Discuss #ideas &bcc=other@example.com?'));
  assert.ok(!new URL(projectEmail(inquiry, EMAIL).mailto).searchParams.get('body').includes('Service:'));
});

test('project idea drafts carry the name, need and idea', () => {
  const links = projectEmail({ email: 'visitor@example.com', name: 'Ali Raza', need: 'Game or 3D world', budget: '$1,500 to $5,000', idea: 'A cricket game for my school.' }, EMAIL);
  const mail = new URL(links.mailto);
  assert.equal(mail.searchParams.get('subject'), 'Project idea: Game or 3D world');
  const body = mail.searchParams.get('body');
  for (const detail of ['Name: Ali Raza', 'Email: visitor@example.com', 'I need: Game or 3D world', 'Budget: $1,500 to $5,000', 'A cricket game for my school.']) assert.ok(body.includes(detail));
});

test('WhatsApp uses the supplied Pakistan number in international wa.me format', () => {
  const whatsapp = new URL(WHATSAPP_URL);
  assert.equal(whatsapp.hostname, 'wa.me');
  assert.equal(whatsapp.pathname, '/923127204408');
});
