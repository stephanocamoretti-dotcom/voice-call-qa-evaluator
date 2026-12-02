export interface TranscriptMessage {
  role: 'caller' | 'agent';
  text: string;
  interrupted?: boolean;
}

export interface CallEvaluationRequest {
  callId: string;
  channel: 'whatsapp_cloud' | 'sip_trunk' | 'webrtc_web';
  targetGoal: string;
  transcript: TranscriptMessage[];
}

export interface ObjectionItem {
  category: 'price' | 'timing' | 'trust' | 'competitor' | 'other';
  callerQuote: string;
  handledWell: boolean;
  coachingTip: string;
}

export interface CallQaScorecard {
  overallScore: number;
  bargeInRecoveryScore: number;
  objectionHandlingScore: number;
  scriptAdherenceScore: number;
  detectedObjections: ObjectionItem[];
  recommendedNextAction: 'book_demo' | 'send_whatsapp_followup' | 'escalate_human' | 'nurture' | 'closed_lost';
  summary: string;
}

/**
 * JSON Schema passed to Gemini 4 Argon Structured Outputs (responseJsonSchema).
 */
export const CALL_QA_JSON_SCHEMA = {
  type: 'object',
  properties: {
    overallScore: {
      type: 'number',
      description: 'Weighted overall call quality score from 0 to 100.',
    },
    bargeInRecoveryScore: {
      type: 'number',
      description: 'How smoothly the voice agent recovered from caller interruptions (0 to 100).',
    },
    objectionHandlingScore: {
      type: 'number',
      description: 'Effectiveness at addressing caller objections without sounding robotic (0 to 100).',
    },
    scriptAdherenceScore: {
      type: 'number',
      description: 'Alignment with the targetGoal (0 to 100).',
    },
    detectedObjections: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['price', 'timing', 'trust', 'competitor', 'other'],
          },
          callerQuote: { type: 'string' },
          handledWell: { type: 'boolean' },
          coachingTip: { type: 'string' },
        },
        required: ['category', 'callerQuote', 'handledWell', 'coachingTip'],
      },
    },
    recommendedNextAction: {
      type: 'string',
      enum: ['book_demo', 'send_whatsapp_followup', 'escalate_human', 'nurture', 'closed_lost'],
    },
    summary: {
      type: 'string',
      description: 'Concise 2-sentence executive QA summary.',
    },
  },
  required: [
    'overallScore',
    'bargeInRecoveryScore',
    'objectionHandlingScore',
    'scriptAdherenceScore',
    'detectedObjections',
    'recommendedNextAction',
    'summary',
  ],
} as const;
