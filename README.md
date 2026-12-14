[![Pratap Singh Sisodiya — Full Stack & AI Engineer](./banner.svg)](https://pratap-sisodiya-dev.vercel.app/)

<p align="center">
  <strong><a href="https://pratap-sisodiya-dev.vercel.app/">Portfolio</a></strong> &nbsp; · &nbsp;
  <a href="https://drive.google.com/file/d/14RSwLaDIdpYEM08YSKKkO3La0UJJ9JmS/view">Résumé</a> &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/pratap-singh-sisodiya/">LinkedIn</a> &nbsp; · &nbsp;
  <a href="mailto:pratap.09082005@gmail.com">Email</a>
</p>

I’m **Pratap**, a full-stack and AI engineer from Rajasthan, India. I build web and mobile apps, the APIs behind them, and the systems that keep them running. I’m open to **full-stack, backend, and AI engineering roles**.

I like problems where a small engineering decision changes what someone can do. With InvozenBilling, a shopkeeper can issue an invoice during an internet outage. With SQLingo, a learner can run their first SQL query without installing a database.

[Projects](#selected-projects) · [Experience](#experience) · [Skills](#technical-skills) · [Certifications](#certifications) · [Education](#education-and-practice)

## Selected projects

### [InvozenBilling](https://github.com/pratapsisodiya/invozen-gst) · GST invoicing and payments

**10,000+ businesses served** · **60% less time spent following up on payments**

I built an offline-capable billing app for Indian businesses. It calculates CGST, SGST and IGST, exports GSTR-1 and GSTR-3B reports, and gives staff different permissions for each business.

The part I focused on was what happens *after* an invoice goes out. A customer can pay through a Razorpay UPI link. A webhook updates the invoice status, so the business can see which invoices still need a WhatsApp reminder.

![An invoice generates a Razorpay payment link. A payment webhook updates the invoice status.](./assets/billing.svg)

`Next.js` `TypeScript` `PostgreSQL` `Razorpay` `WhatsApp API`

[Live app ↗](https://invozen-gst.vercel.app/) · [Payment integration](https://github.com/pratapsisodiya/invozen-gst/blob/main/backend/src/lib/payments/razorpay.ts)

### [RAG Nest](https://github.com/pratapsisodiya/rag-nest) · Document search across team workspaces

A search for a product code needs an exact match. A question about a policy might use completely different words from the document. I built a search pipeline that handles both cases.

- **Indexing** — Celery processes documents in the background. Search queries only consider indexed passages from the requesting organization and, when specified, the selected collection.
- **Retrieval** — PostgreSQL full-text search finds keyword matches. A second search uses pgvector to find passages with similar meaning.
- **Ranking** — Reciprocal rank fusion combines the two lists using each passage’s position. This avoids comparing a text relevance score directly with a vector distance.
- **Delivery** — Server-sent events stream the answer to the web interface as it’s generated.

![The same scoped query goes to keyword and vector search. Reciprocal rank fusion merges the results into one ranked list.](./assets/retrieval.svg)

`Python` `Django` `PostgreSQL` `pgvector` `Celery` `Redis` `Next.js`

[Read the ranking code](https://github.com/pratapsisodiya/rag-nest/blob/main/rag_platform/apps/search/hybrid.py) · [Explore the tests](https://github.com/pratapsisodiya/rag-nest/tree/main/rag_platform/tests)

### [CureQ](https://github.com/pratapsisodiya/Cureq) · Live clinic queues

Patients can check in remotely and follow their position in line. Staff can switch between doctors, see who’s on a break, and call the next patient while saving the previous consultation.

I used two kinds of Socket.IO rooms. A branch room carries queue updates for the clinic display. A token room carries updates for an individual patient. This lets the two screens follow the same queue at different levels of detail.

`Next.js` `Socket.IO` `Prisma` `PostgreSQL`

[Live app ↗](https://cureq.vercel.app/) · [Socket events](https://github.com/pratapsisodiya/Cureq/blob/main/backend/src/features/queue/queue.socket.ts) · [Queue tests](https://github.com/pratapsisodiya/Cureq/blob/main/backend/src/features/queue/queue.routes.test.ts)

### MeteorBot · Searchable meeting notes

**100+ hours of searchable transcripts** · **70% less post-meeting work**

I connected Google Calendar to a meeting assistant that transcribes conversations with Whisper and turns them into summaries and action items. A vector index lets teammates ask questions across past meetings, even when they can’t remember which call a decision came from.

`Next.js` `Whisper` `LangChain` `RAG` `Google Calendar API`

[Project overview ↗](https://pratap-sisodiya-dev.vercel.app/#projects)

### [SQLingo](https://github.com/pratapsisodiya/SQLingo) · SQL practice in the browser

Learners can inspect a schema, write SQL in Monaco, and run queries against cricket, healthcare, and e-commerce datasets. SQLite runs locally through WebAssembly. The React hook initializes the dataset, executes queries, reads table metadata, and resets the database so learners can experiment freely.

`React` `TypeScript` `sql.js` `WebAssembly` `Monaco`

[Try a query ↗](https://sq-lingo.vercel.app/) · [Database hook](https://github.com/pratapsisodiya/SQLingo/blob/main/src/hooks/use-sql.ts)

### [mkagent](https://github.com/pratapsisodiya/mkagent) · Developer tooling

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

## Experience

### Krunk AI · Full Stack Engineer Intern
*February – May 2026 · Remote, part-time*

- Built lead qualification and follow-up workflows with LangGraph, LangChain, and FastAPI. Agents could carry state across steps, call tools, and return structured results.
- Added vector search over lead data and improved the Engineered Leads dashboard, including a progressive web app.
- Automated deployments and reduced manual steps by **60%**.

### Axuore Tech · Software Engineer Intern
*November 2025 – February 2026 · Remote*

- Led frontend development for Fixora’s web and mobile interfaces, coordinating a team of **four interns**.
- Integrated LangChain and Azure OpenAI features, reviewed pull requests, and mentored teammates on Git workflows and API integration.

### Yardstick · Full Stack Engineer Intern
*June – August 2025 · Remote, part-time*

- Built an AI education app for web and mobile, packaged it with Docker, and deployed it on AWS ECS.
- Automated releases with GitHub Actions and ECS, shortening release cycles by **40%**.

## Technical skills

| Area | Tools and techniques |
| --- | --- |
| Languages | TypeScript, JavaScript (ES6+), Python, SQL, Bash, Dart |
| Web and mobile | React, Next.js, Vercel AI SDK, Tailwind CSS, React Native, Expo, Flutter |
| APIs and services | Node.js, Express, FastAPI, Django REST Framework, Prisma, Drizzle ORM, REST, WebSockets, server-sent events |
| Data and retrieval | PostgreSQL, pgvector, MongoDB, Redis, SQLite, ChromaDB, FAISS, Pinecone, Qdrant |
| AI applications | LangChain, LangGraph, CrewAI, LlamaIndex, OpenAI Agents SDK, MCP, tool calling, structured outputs, hybrid search, reranking |
| Infrastructure | AWS, Microsoft Azure, GCP, Docker, Kubernetes, Terraform, GitHub Actions, Linux |

<details>
<summary><strong>Model platforms, evaluation, cloud services, and developer tools</strong></summary>

- **Models and providers** · OpenAI API, Azure OpenAI, Anthropic Claude API, Google Gemini API, Hugging Face, vLLM
- **AI engineering** · Multi-agent orchestration, retrieval-augmented generation, prompt and context engineering, LoRA and QLoRA fine-tuning
- **Evaluation and monitoring** · LangSmith, Langfuse, RAGAS, LLM-as-a-judge evaluations, guardrails, MLflow
- **Cloud services** · AWS EC2, ECS, S3, Lambda, Bedrock, SageMaker, Azure AI Foundry, AKS, Vertex AI, Cloud Run
- **Development and testing** · Git, Postman, Jest, Selenium, Codex CLI, Claude Code, Cursor, GitHub Copilot, custom MCP servers, CI/CD

</details>

## Certifications

| Credential | Earned | Verification |
| --- | --- | --- |
| Microsoft Azure Administrator Associate · AZ-104 | Nov 2025 | [Microsoft Learn ↗](https://learn.microsoft.com/en-us/users/pratapsinghsisodiya-1031/credentials/502341d05549647d) |
| Microsoft Azure Fundamentals · AZ-900 | Jun 2025 | [Microsoft Learn ↗](https://learn.microsoft.com/en-us/users/pratapsinghsisodiya-1031/credentials/8dc40c5bd39f9aaa) |
| GitHub Foundations | Apr 2025 | [Credly ↗](https://www.credly.com/badges/a421375a-b160-44e0-9ee4-053415729df1) |
| AWS Certified Solutions Architect – Associate · SAA-C03 | Jul 2024 | [Credly ↗](https://www.credly.com/badges/5628f80c-6f0d-40a5-b4a1-e1d04df13c64) |

## Education and practice

**Indian Institute of Technology Patna** · Master of Computer Applications (MCA)

I’ve worked through **1,500+ data structures and algorithms problems**. I also keep a [collection of frontend and open-source contributions](https://silly-bedbug-6a4.notion.site/Web-Development-Frontend-Contributions-45d2e0f5b6784a2bbd6108490d106687).

---

**Have a role in mind?** [Email me](mailto:pratap.09082005@gmail.com) or [connect on LinkedIn](https://www.linkedin.com/in/pratap-singh-sisodiya/).
