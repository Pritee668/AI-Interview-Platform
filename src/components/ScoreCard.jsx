import { CheckCircle, AlertCircle, TrendingUp } from "lucide-react";
import "./ScoreCard.css";

export default function ScoreCard({ evaluation, onNext }) {
	const scores = [
		{
			label: "Correctness",
			value: evaluation.correctness_score,
			color: "green",
		},
		{ label: "Clarity", value: evaluation.clarity_score, color: "blue" },
		{
			label: "Efficiency",
			value: evaluation.efficiency_score,
			color: "yellow",
		},
		{
			label: "Readability",
			value: evaluation.readability_score,
			color: "purple",
		},
		{
			label: "Conciseness",
			value: evaluation.conciseness_score,
			color: "pink",
		},
	];

	const getScoreColor = (score) => {
		if (score >= 80) return "score-good";
		if (score >= 60) return "score-medium";
		return "score-bad";
	};

	return (
		<div className="scorecard">
			{/* Header */}
			<div className="scorecard-header">
				<div className="scorecard-title">
					<TrendingUp size={32} />
					<h2>Your Score</h2>
				</div>

				<div
					className={`scorecard-total ${getScoreColor(
						evaluation.overall_score
					)}`}>
					<span className="score">{evaluation.overall_score}</span>
					<span className="outof">/100</span>
				</div>
			</div>

			{/* Body */}
			<div className="scorecard-body">
				{/* Breakdown */}
				<section className="score-section">
					<h3>Score Breakdown</h3>

					{scores.map((s) => (
						<div
							key={s.label}
							className="score-row">
							<div className="score-row-header">
								<span>{s.label}</span>
								<span className={getScoreColor(s.value)}>{s.value}/100</span>
							</div>

							<div className="progress">
								<div
									className={`progress-bar ${s.color}`}
									style={{ width: `${s.value}%` }}
								/>
							</div>
						</div>
					))}
				</section>

				{/* AI Feedback */}
				<section className="score-section">
					<h3>AI Feedback</h3>
					<p className="feedback">{evaluation.ai_feedback}</p>
				</section>

				{/* Strengths */}
				{evaluation.strengths?.length > 0 && (
					<section className="score-section">
						<div className="section-title success">
							<CheckCircle />
							<h3>Strengths</h3>
						</div>

						<ul>
							{evaluation.strengths.map((item, i) => (
								<li key={i}>{item}</li>
							))}
						</ul>
					</section>
				)}

				{/* Improvements */}
				{evaluation.improvements?.length > 0 && (
					<section className="score-section">
						<div className="section-title warning">
							<AlertCircle />
							<h3>Areas for Improvement</h3>
						</div>

						<ul>
							{evaluation.improvements.map((item, i) => (
								<li key={i}>{item}</li>
							))}
						</ul>
					</section>
				)}

				{/* Next */}
				<div className="scorecard-footer">
					<button onClick={onNext}>Next Question</button>
				</div>
			</div>
		</div>
	);
}
