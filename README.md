<p align="right">
  <a href="./README.es.md">🇪🇸 Leer en Español</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Voice Call QA Evaluator Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Gemini_4-Argon_Structured_JSON-38BDF8?style=for-the-badge&logo=google&logoColor=white" alt="Gemini 4 Argon" />
  <img src="https://img.shields.io/badge/Voice_AI-QA_&_Objections-34D399?style=for-the-badge" alt="Voice AI QA" />
  <img src="https://img.shields.io/badge/TypeScript-Hono_API-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Hono" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="MIT License" />
</p>

# voice-call-qa-evaluator

A post-call **Voice AI Quality Assurance & Objection Scoring Engine** built with **TypeScript**, **Hono**, and **Gemini 4 Argon Structured Outputs** (`@google/genai`). Designed as the observability companion for `aureum-voice-ai` and `gemini-live-voice-starter`, it turns raw WhatsApp, SIP, or WebRTC call transcripts into strict JSON scorecards—grading **barge-in recovery**, **objection handling**, **script adherence**, and **next-best-action**.

---

## Why Structured Post-Call QA Matters

<p align="center">
  <img src="./assets/qa-scoring-pipeline.svg" alt="Structured Post-Call QA Pipeline" width="100%" />
</p>

---

## Architecture

```mermaid
flowchart LR
    Call["WhatsApp / SIP / Gemini Live Call"] --> API["POST /v1/evaluate-call"]
    API --> Engine["Gemini 4 Argon + JSON Schema"]
    Engine --> Score["QA Scorecard JSON"]
    Score --> CRM["CRM Next Action &amp; Coaching"]
```

---

## Quick Start

```bash
git clone https://github.com/stephanocamoretti-dotcom/voice-call-qa-evaluator.git
cd voice-call-qa-evaluator
npm install
cp .env.example .env
# Add GEMINI_API_KEY (or leave blank for deterministic dry-run mode)
npm run dev
```

Evaluate a sample call transcript:

```bash
curl -X POST http://localhost:8790/v1/evaluate-call \
  -H "Content-Type: application/json" \
  -d '{
    "callId": "call_wa_9041",
    "channel": "whatsapp_cloud",
    "targetGoal": "Qualify e-commerce founder and book a 15-min Voice AI demo",
    "transcript": [
      { "role": "agent", "text": "Hi! Thanks for calling Aureum Voice AI. How can I help?" },
      { "role": "caller", "text": "Sounds cool, but honestly it seems expensive for a small team.", "interrupted": true },
      { "role": "agent", "text": "Totally fair—most teams start on our starter tier and recover the cost in 3 booked calls." }
    ]
  }'
```

---

## Scaling Ideas for Production

1. **Automated Prompt Evolution**: Feed low-scoring `coachingTip` clusters back into your voice agent's system prompt weekly so the agent self-improves on recurring price/trust objections.
2. **Warehouse & Looker/Metabase Sync**: Stream every `CallQaScorecard` into BigQuery or ClickHouse to track `bargeInRecoveryScore` across Gemini Live model releases.
3. **Instant Human Escalation**: Trigger a Slack or WhatsApp alert to a human closer whenever `recommendedNextAction === "escalate_human"` or `overallScore < 60`.

---

## References

- [Gemini API — Structured Outputs (`@google/genai`)](https://ai.google.dev/gemini-api/docs/structured-output)
- [Google AI Studio — Structured Outputs & JSON Schema Guide](https://aistudio.google.com/docs/structured-output)
- [Gemini API Reference — TypeScript SDK](https://ai.google.dev/api)
