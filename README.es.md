<p align="right">
  <a href="./README.md">🇺🇸 Read in English</a>
</p>

<p align="center">
  <img src="./assets/banner.svg" alt="Banner de Voice Call QA Evaluator" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Gemini_4-Argon_Structured_JSON-38BDF8?style=for-the-badge&logo=google&logoColor=white" alt="Gemini 4 Argon" />
  <img src="https://img.shields.io/badge/Voice_AI-QA_&_Objeciones-34D399?style=for-the-badge" alt="Voice AI QA" />
  <img src="https://img.shields.io/badge/TypeScript-Hono_API-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript Hono" />
  <img src="https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge" alt="Licencia MIT" />
</p>

# voice-call-qa-evaluator

Motor de **evaluación QA y calificación de objeciones para agentes de voz IA** construido con **TypeScript**, **Hono** y **Structured Outputs de Gemini 4 Argon** (`@google/genai`). Diseñado como complemento de observabilidad para `aureum-voice-ai` y `gemini-live-voice-starter`, convierte transcripciones de llamadas de WhatsApp, SIP o WebRTC en *scorecards* JSON estrictos: recuperación de *barge-in*, manejo de objeciones, adherencia al objetivo y siguiente acción recomendada.

---

## Por qué importa el QA estructurado post-llamada

<p align="center">
  <img src="./assets/qa-scoring-pipeline.svg" alt="Pipeline de Evaluación QA" width="100%" />
</p>

---

## Arquitectura

```mermaid
flowchart LR
    Call["Llamada WhatsApp / SIP / Gemini Live"] --> API["POST /v1/evaluate-call"]
    API --> Engine["Gemini 4 Argon + JSON Schema"]
    Engine --> Score["Scorecard QA en JSON"]
    Score --> CRM["Siguiente Acción CRM y Coaching"]
```

---

## Inicio rápido

```bash
git clone https://github.com/stephanocamoretti-dotcom/voice-call-qa-evaluator.git
cd voice-call-qa-evaluator
npm install
cp .env.example .env
# Agrega GEMINI_API_KEY (o déjalo vacío para modo dry-run local)
npm run dev
```

---

## Ideas de escalado para producción

1. **Evolución automática de prompts**: Agrupa los `coachingTip` con menor puntaje cada semana para reforzar el *system prompt* de tu agente de voz frente a objeciones repetidas.
2. **Sincronización con Data Warehouse**: Envía cada `CallQaScorecard` a BigQuery o ClickHouse para medir la evolución de `bargeInRecoveryScore` entre versiones de Gemini Live.
3. **Escalamiento inmediato a humano**: Dispara una alerta a Slack o WhatsApp cuando `recommendedNextAction === "escalate_human"` o `overallScore < 60`.

---

## Referencias

- [Gemini API — Structured Outputs (`@google/genai`)](https://ai.google.dev/gemini-api/docs/structured-output)
- [Google AI Studio — Guía de Structured Outputs y JSON Schema](https://aistudio.google.com/docs/structured-output)
- [Referencia Gemini API — SDK TypeScript](https://ai.google.dev/api)
