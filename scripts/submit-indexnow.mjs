import { readFileSync } from 'node:fs';

const HOST = 'www.dronebugtech.shop';
const KEY = '63fb37c7-fb65-4cc1-b9c5-7e0ab503c258';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);

if (!urls.length) throw new Error('No URLs found in public/sitemap.xml');

console.log(`Submitting ${urls.length} URLs to IndexNow (Bing, Yandex and other participating engines)...`);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});

const body = await response.text();
console.log(`HTTP ${response.status} ${response.statusText}`);
if (body) console.log(body.slice(0, 1000));
if (!response.ok) process.exitCode = 1;
