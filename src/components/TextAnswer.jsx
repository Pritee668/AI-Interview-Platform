import { useState } from "react";
import { Send } from "lucide-react";
import "./TextAnswer.css";

export default function TextAnswer({
	onSubmit,
	disabled = false,
	placeholder = "Type your answer here...",
}) {
	const [answer, setAnswer] = useState("");

	const handleSubmit = () => {
		if (answer.trim()) {
			onSubmit(answer);
			setAnswer("");
		}
	};

	return (
		<div className="text-answer">
			<textarea
				value={answer}
				onChange={(e) => setAnswer(e.target.value)}
				placeholder={placeholder}
				disabled={disabled}
			/>

			<div className="text-answer-footer">
				<button
					onClick={handleSubmit}
					disabled={disabled || !answer.trim()}>
					<Send size={16} />
					Submit Answer
				</button>
			</div>
		</div>
	);
}
