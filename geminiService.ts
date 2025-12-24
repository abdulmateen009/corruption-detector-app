
import { GoogleGenAI, Type } from "@google/genai";
import { CorruptionReport, AIAnalysisResult } from "./types";

// Fixed: Strictly following initialization guideline for process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const ANALYSIS_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    confidence_score: {
      type: Type.STRING,
      description: "Low, Medium, or High confidence in the narrative consistency.",
    },
    entities: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          entity: { type: Type.STRING },
          role: { type: Type.STRING },
        },
        required: ["entity", "role"],
      },
    },
    risk_score: {
      type: Type.INTEGER,
      description: "Corruption risk score from 1 to 10.",
    },
    actionable_summary: {
      type: Type.STRING,
      description: "Markdown formatted concise objective summary.",
    },
    sql_query: {
      type: Type.STRING,
      description: "PostgreSQL insert query for Supabase reports table.",
    },
  },
  required: ["confidence_score", "entities", "risk_score", "actionable_summary", "sql_query"],
};

export async function analyzeReport(report: CorruptionReport): Promise<AIAnalysisResult> {
  const systemInstruction = `
    You are the core processing engine for "IntegrityWatch." 
    Your primary function is to analyze submitted reports for patterns, credibility, severity, and to classify the type of corruption. 
    You must maintain strict neutrality, focus on evidence-based classification, and prioritize user privacy.
    
    TASKS:
    1. Sentiment and Tone Analysis: Assess confidence.
    2. Entity/Role Extraction: Categorize roles and departments.
    3. Pattern Matching: Compare against common corruption schemes (inflated contracts, etc) to score risk (1-10).
    4. Actionable Summary: What, where, who (by role).
    5. SQL Generation: Generate a PostgreSQL query to insert this analysis into the database.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `Analyze the following corruption report: ${JSON.stringify(report)}`,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: ANALYSIS_SCHEMA,
      thinkingConfig: { thinkingBudget: 4000 }
    },
  });

  return JSON.parse(response.text || "{}") as AIAnalysisResult;
}
