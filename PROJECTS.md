[← Profile](https://github.com/pratapsisodiya)  ·  [Projects](./PROJECTS.md)  ·  [Experience](./EXPERIENCE.md)  ·  [Skills & certifications](./SKILLS.md)

# Selected projects

## [InvozenBilling](https://github.com/pratapsisodiya/invozen-gst) · GST invoicing and payments

**10,000+ businesses served** · **60% less time spent following up on payments**

I built an offline-capable billing app for Indian businesses. It calculates CGST, SGST and IGST, exports GSTR-1 and GSTR-3B reports, and gives staff different permissions for each business.

The part I focused on was what happens *after* an invoice goes out. A customer can pay through a Razorpay UPI link. A webhook updates the invoice status, so the business can see which invoices still need a WhatsApp reminder.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/billing-still.svg">
  <img width="100%" src="./assets/billing.svg" alt="An invoice generates a Razorpay payment link. A payment webhook updates the invoice status.">
</picture>

`Next.js` `TypeScript` `PostgreSQL` `Razorpay` `WhatsApp API`

[Live app ↗](https://invozen-gst.vercel.app/) · [Payment integration](https://github.com/pratapsisodiya/invozen-gst/blob/main/backend/src/lib/payments/razorpay.ts)

## [RAG Nest](https://github.com/pratapsisodiya/rag-nest) · Document search across team workspaces

A search for a product code needs an exact match. A question about a policy might use completely different words from the document. I built a search pipeline that handles both cases.

- **Indexing** — Celery processes documents in the background. Search queries only consider indexed passages from the requesting organization and, when specified, the selected collection.
- **Retrieval** — PostgreSQL full-text search finds keyword matches. A second search uses pgvector to find passages with similar meaning.
- **Ranking** — Reciprocal rank fusion combines the two lists using each passage’s position. This avoids comparing a text relevance score directly with a vector distance.
- **Delivery** — Server-sent events stream the answer to the web interface as it’s generated.

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/retrieval-still.svg">
  <img width="100%" src="./assets/retrieval.svg" alt="The same scoped query goes to keyword and vector search. Reciprocal rank fusion merges the results into one ranked list.">
</picture>

`Python` `Django` `PostgreSQL` `pgvector` `Celery` `Redis` `Next.js`

[Read the ranking code](https://github.com/pratapsisodiya/rag-nest/blob/main/rag_platform/apps/search/hybrid.py) · [Explore the tests](https://github.com/pratapsisodiya/rag-nest/tree/main/rag_platform/tests)

## [CureQ](https://github.com/pratapsisodiya/Cureq) · Live clinic queues

Patients can check in remotely and follow their position in line. Staff can switch between doctors, see who’s on a break, and call the next patient while saving the previous consultation.

I used two kinds of Socket.IO rooms. A branch room carries queue updates for the clinic display. A token room carries updates for an individual patient. This lets the two screens follow the same queue at different levels of detail.

`Next.js` `Socket.IO` `Prisma` `PostgreSQL`

[Live app ↗](https://cureq.vercel.app/) · [Socket events](https://github.com/pratapsisodiya/Cureq/blob/main/backend/src/features/queue/queue.socket.ts) · [Queue tests](https://github.com/pratapsisodiya/Cureq/blob/main/backend/src/features/queue/queue.routes.test.ts)

## MeteorBot · Searchable meeting notes

**100+ hours of searchable transcripts** · **70% less post-meeting work**

I connected Google Calendar to a meeting assistant that transcribes conversations with Whisper and turns them into summaries and action items. A vector index lets teammates ask questions across past meetings, even when they can’t remember which call a decision came from.

`Next.js` `Whisper` `LangChain` `RAG` `Google Calendar API`

[Project overview ↗](https://pratap-sisodiya-dev.vercel.app/#projects)

## [SQLingo](https://github.com/pratapsisodiya/SQLingo) · SQL practice in the browser

Learners can inspect a schema, write SQL in Monaco, and run queries against cricket, healthcare, and e-commerce datasets. SQLite runs locally through WebAssembly. The React hook initializes the dataset, executes queries, reads table metadata, and resets the database so learners can experiment freely.

`React` `TypeScript` `sql.js` `WebAssembly` `Monaco`

[Try a query ↗](https://sq-lingo.vercel.app/) · [Database hook](https://github.com/pratapsisodiya/SQLingo/blob/main/src/hooks/use-sql.ts)

## [mkagent](https://github.com/pratapsisodiya/mkagent) · Developer tooling

I built a CLI to capture project conventions for AI coding assistants. It inspects dependencies and configuration files, detects tools such as TypeScript, ESLint, and Prettier, and generates guidance in files such as `AGENTS.md`. Developers can sync that guidance when the project changes.

`Node.js` `TypeScript` `Commander` `Clack`

[Documentation ↗](https://mkagent-docs.vercel.app/) · [Stack detection](https://github.com/pratapsisodiya/mkagent/blob/main/packages/mkagent/src/core/detect.ts) · [Sync command](https://github.com/pratapsisodiya/mkagent/blob/main/packages/mkagent/src/commands/sync.ts)

<details>
<summary><strong>More work in mobile, collaboration, and data engineering</strong></summary>

| Repository | What to explore |
| --- | --- |
| [Resumint](https://github.com/pratapsisodiya/Resumint) | A React Native and Expo résumé builder with writing suggestions, templates, and PDF export. |
| [Collaborative whiteboard](https://github.com/pratapsisodiya/whiteboard-dashboard) | A shared drawing surface with live cursors, chat, and video calls. |
| [Breathe ESG](https://github.com/pratapsisodiya/breathe-esg-data-ingestion) | A Django REST and React prototype for normalizing emissions data while preserving each source row and an audit history. |

[Browse all repositories](https://github.com/pratapsisodiya?tab=repositories)

</details>
