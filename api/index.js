/**
 * Vercel serverless entry for Angular SSR.
 * Routes HTML requests through the Express `reqHandler` so RESPONSE_INIT
 * (true HTTP 404) and edge 301 middleware run in production.
 *
 * Prefers the slim `ssr-bundle` (no assets/img) from prepare-vercel-function.mjs.
 * Falls back to full `dist/Travelwebsite/server` for local SSR.
 *
 * Safety net: any crash while rendering an unknown URL answers with a real
 * HTTP 404 (never FUNCTION_INVOCATION_FAILED / 500, which Google reads as an outage).
 */
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const slim = join(root, 'dist/Travelwebsite/ssr-bundle/server/server.mjs');
const full = join(root, 'dist/Travelwebsite/server/server.mjs');
const entry = existsSync(slim) ? slim : full;

const NOT_FOUND_HTML =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex, follow"><title>Not Found</title></head><body><h1>404</h1><p>Not Found</p></body></html>';

// A late async error must never take the whole function down.
process.on('unhandledRejection', (err) => console.error('[unhandledRejection]', err));
process.on('uncaughtException', (err) => console.error('[uncaughtException]', err));

const handlerPromise = import(entry).then((module) => module.reqHandler);

function send404(res) {
  if (res.headersSent || res.writableEnded) return;
  res.statusCode = 404;
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(NOT_FOUND_HTML);
}

export default async function handler(req, res) {
  try {
    const reqHandler = await handlerPromise;
    await new Promise((resolve) => {
      res.once('close', resolve);
      res.once('finish', resolve);
      try {
        const result = reqHandler(req, res, (err) => {
          if (err) console.error('[api]', req.url, err);
          send404(res);
          resolve();
        });
        if (result && typeof result.catch === 'function') {
          result.catch((err) => {
            console.error('[api]', req.url, err);
            send404(res);
            resolve();
          });
        }
      } catch (err) {
        console.error('[api]', req.url, err);
        send404(res);
        resolve();
      }
    });
  } catch (err) {
    console.error('[api] fatal', req.url, err);
    send404(res);
  }
}
