import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useAuth } from "../contexts/AuthContext";
import {
	generateQuestion,
	evaluateResponse,
	getNextDifficulty,
} from "../services/aiService";
import CodeEditor from "./CodeEditor";
import TextAnswer from "./TextAnswer";
import ScoreCard from "./ScoreCard";
import { Clock, AlertCircle } from "lucide-react";
import "./InterviewSession.css";

export default function InterviewSession({ interviewType, onComplete }) {
	const { user, refreshProfile } = useAuth();

	const [interview, setInterview] = useState(null);
	const [currentQuestion, setCurrentQuestion] = useState(null);
	const [currentQuestionId, setCurrentQuestionId] = useState(null);
	const [state, setState] = useState("question");
	const [evaluation, setEvaluation] = useState(null);
	const [questionNumber, setQuestionNumber] = useState(1);
	const [difficulty, setDifficulty] = useState("easy");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState(null);
	const [elapsedTime, setElapsedTime] = useState(0);

	useEffect(() => {
		if (user) initializeInterview();
		// eslint-disable-next-line
	}, [user]);

	useEffect(() => {
		const timer = setInterval(() => {
			setElapsedTime((t) => t + 1);
		}, 1000);
		return () => clearInterval(timer);
	}, []);

	const initializeInterview = async () => {
		try {
			const { data, error } = await supabase
				.from("interviews")
				.insert({
					user_id: user.id,
					interview_type: interviewType,
					difficulty: "easy",
					status: "in_progress",
					total_questions: 5,
				})
				.select()
				.single();

			if (error) throw error;
			setInterview(data);
			generateNewQuestion(data.id, "easy");
		} catch (err) {
			setError(err.message);
		}
	};

	const generateNewQuestion = async (interviewId, currentDifficulty) => {
		try {
			let questionType;

			if (interviewType === "technical") {
				questionType = Math.random() > 0.5 ? "coding" : "conceptual";
			} else if (interviewType === "behavioral") {
				questionType = "behavioral";
			} else {
				const rand = Math.random();
				questionType =
					rand < 0.4 ? "coding" : rand < 0.7 ? "conceptual" : "behavioral";
			}

			const question = generateQuestion(questionType, currentDifficulty);
			setCurrentQuestion(question);

			const { data, error } = await supabase
				.from("questions")
				.insert({
					interview_id: interviewId,
					question_text: question.question_text,
					question_type: question.question_type,
					difficulty: question.difficulty,
					language: question.language,
					expected_approach: question.expected_approach,
					test_cases: question.test_cases,
					order_index: questionNumber,
				})
				.select()
				.single();

			if (error) throw error;
			setCurrentQuestionId(data.id);
		} catch (err) {
			setError(err.message);
		}
	};

	const handleSubmitAnswer = async (answer, language) => {
		if (!currentQuestion || !currentQuestionId) return;

		setLoading(true);
		try {
			const result = evaluateResponse(currentQuestion, answer, language);
			setEvaluation(result);

			await supabase.from("responses").insert({
				question_id: currentQuestionId,
				user_id: user.id,
				answer_text: answer,
				code_language: language,
				...result,
				evaluated_at: new Date().toISOString(),
			});

			await supabase
				.from("interviews")
				.update({ answered_questions: questionNumber })
				.eq("id", interview.id);

			setState("evaluation");
		} catch (err) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	const handleNextQuestion = async () => {
		if (questionNumber >= 5) return completeInterview();

		const newDifficulty = evaluation
			? getNextDifficulty(difficulty, evaluation.overall_score)
			: difficulty;

		setDifficulty(newDifficulty);
		setQuestionNumber((q) => q + 1);
		setState("question");
		setEvaluation(null);

		await generateNewQuestion(interview.id, newDifficulty);
	};

	const completeInterview = async () => {
		try {
			await refreshProfile();
			onComplete();
		} catch (err) {
			setError(err.message);
		}
	};

	const formatTime = (seconds) => {
		const m = Math.floor(seconds / 60);
		const s = seconds % 60;
		return `${m}:${s.toString().padStart(2, "0")}`;
	};

	if (error) {
		return (
			<div className="session-error">
				<AlertCircle />
				<p>{error}</p>
			</div>
		);
	}

	if (!currentQuestion) {
		return (
			<div className="session-loader">
				<div className="spinner" />
				<p>Preparing your interview...</p>
			</div>
		);
	}

	return (
		<div className="session">
			{/* Header */}
			<div className="session-header">
				<div>
					<span>Question</span>
					<strong>{questionNumber} / 5</strong>
				</div>

				<div className={`difficulty ${difficulty}`}>
					{difficulty.toUpperCase()}
				</div>

				<div className="timer">
					<Clock size={18} />
					{formatTime(elapsedTime)}
				</div>
			</div>

			{state === "question" && (
				<div className="question-card">
					<span className="question-type">
						{currentQuestion.question_type.toUpperCase()}
					</span>

					<h2>{currentQuestion.question_text}</h2>

					{currentQuestion.question_type === "coding" ? (
						<CodeEditor
							onSubmit={(c, l) => handleSubmitAnswer(c, l)}
							disabled={loading}
						/>
					) : (
						<TextAnswer
							onSubmit={(a) => handleSubmitAnswer(a)}
							disabled={loading}
							placeholder="Write your answer here..."
						/>
					)}
				</div>
			)}

			{state === "evaluation" && evaluation && (
				<ScoreCard
					evaluation={evaluation}
					onNext={handleNextQuestion}
				/>
			)}
		</div>
	);
}
