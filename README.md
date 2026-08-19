# orders-api

Minimal Cloudflare Worker returning order records.

`GET /orders/:id` → `{ id, status, total, currency }`

Consumed by [orders-client](../orders-client).
