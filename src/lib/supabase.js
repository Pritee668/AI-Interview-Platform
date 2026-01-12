import { createClient } from "@supabase/supabase-js";

// ================== SUPABASE CLIENT ==================

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
	throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ================== DATA SHAPE REFERENCES ==================
// (JS does not support types — these are comments for clarity)

/*
Profile:
{
  id: string,
  email: string,
  full_name: string | null,
  total_interviews: number,
  average_score: number,
  level: string,
  points: number,
  created_at: string,
  updated_at: string
}

Interview:
{
  id: string,
  user_id: string,
  interview_type: "technical" | "behavioral" | "mixed",
  difficulty: "easy" | "medium" | "hard",
  status: "in_progress" | "completed" | "abandoned",
  total_questions: number,
  answered_questions: number,
  overall_score: number,
  started_at: string,
  completed_at: string | null,
  created_at: string
}

Question:
{
  id: string,
  interview_id: string,
  question_text: string,
  question_type: "coding" | "conceptual" | "behavioral",
  difficulty: "easy" | "medium" | "hard",
  language: string | null,
  expected_approach: string | null,
  test_cases: any | null,
  order_index: number,
  created_at: string
}

Response:
{
  id: string,
  question_id: string,
  user_id: string,
  answer_text: string,
  code_language: string | null,
  correctness_score: number,
  clarity_score: number,
  efficiency_score: number,
  readability_score: number,
  conciseness_score: number,
  overall_score: number,
  ai_feedback: string | null,
  strengths: string[] | null,
  improvements: string[] | null,
  submitted_at: string,
  evaluated_at: string | null,
  created_at: string
}

Badge:
{
  id: string,
  user_id: string,
  badge_type: string,
  badge_name: string,
  badge_description: string,
  earned_at: string
}
*/
