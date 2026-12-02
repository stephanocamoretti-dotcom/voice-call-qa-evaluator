import { GoogleGenAI } from '@google/genai';
import {
  CALL_QA_JSON_SCHEMA,
  type CallEvaluationRequest,
  type CallQaScorecard,
} from '../schemas/qaScorecard.js';

export async function evaluateVoiceCall(
  req: CallEvaluationRequest,
  apiKey?: string,
  model = 'gemini-4-argon'
): Promise<{ mode: 'gemini_live_qa' | 'dry_run'; model: string; scorecard: CallQaScorecard }> {
  if (!apiKey) {
    return {
      mode: 'dry_run',
      model: 'local-heuristic-fallback',
      scorecard: buildHeuristicFallback(req),
    };
  }

  const ai = new GoogleGenAI({ apiKey });
  const formattedTranscript = req.transcript
    .map((m, idx) => {
      const barge = m.interrupted ? ' [INTERRUPTED_BARGE_IN]' : '';
      return `${idx + 1}. ${m.role.toUpperCase()}${barge}: ${m.text}`;
    })
    .join('\n');

  const prompt = [
    `Evaluate this AI Voice Agent call (${req.channel}, callId: ${req.callId}).`,
    `Target Goal: ${req.targetGoal}`,
    '',
    'Transcript:',
    formattedTranscript,
  ].join('\n');

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      systemInstruction:
        'You are a Principal Voice AI QA Auditor. Grade naturalness, barge-in recovery, objection handling, and goal completion strictly according to the JSON schema.',
      responseMimeType: 'application/json',
      responseJsonSchema: CALL_QA_JSON_SCHEMA,
    },
  });

  const rawText = response.text ?? '{}';
  const scorecard = JSON.parse(rawText) as CallQaScorecard;

  return {
    mode: 'gemini_live_qa',
    model,
    scorecard,
  };
}

function buildHeuristicFallback(req: CallEvaluationRequest): CallQaScorecard {
  const interruptions = req.transcript.filter((t) => t.interrupted).length;
  const priceMention = req.transcript.find((t) =>
    /price|expensive|cost|budget|caro|precio/i.test(t.text)
  );

  return {
    overallScore: 84,
    bargeInRecoveryScore: interruptions > 0 ? 88 : 95,
    objectionHandlingScore: priceMention ? 79 : 90,
    scriptAdherenceScore: 85,
    detectedObjections: priceMention
      ? [
          {
            category: 'price',
            callerQuote: priceMention.text,
            handledWell: true,
            coachingTip: 'Anchor ROI payback before quoting monthly pricing.',
          },
        ]
      : [],
    recommendedNextAction: 'send_whatsapp_followup',
    summary: `Dry-run QA completed for ${req.callId} (${req.transcript.length} turns). Provide GEMINI_API_KEY for full Gemini 4 Argon structured evaluation.`,
  };
}
