import { useState } from "react";
import { Code, Play } from "lucide-react";
import "./CodeEditor.css";

const LANGUAGES = [
	{ value: "javascript", label: "JavaScript" },
	{ value: "python", label: "Python" },
	{ value: "java", label: "Java" },
	{ value: "cpp", label: "C++" },
];

export default function CodeEditor({ onSubmit, disabled = false }) {
	const [code, setCode] = useState("");
	const [language, setLanguage] = useState("javascript");

	const handleSubmit = () => {
		if (code.trim()) {
			onSubmit(code, language);
		}
	};

	return (
		<div className="code-editor">
			{/* Header */}
			<div className="code-editor-header">
				<div className="editor-title">
					<Code size={16} />
					<span>Code Editor</span>
				</div>

				<select
					value={language}
					onChange={(e) => setLanguage(e.target.value)}
					disabled={disabled}>
					{LANGUAGES.map((lang) => (
						<option
							key={lang.value}
							value={lang.value}>
							{lang.label}
						</option>
					))}
				</select>
			</div>

			{/* Textarea */}
			<textarea
				value={code}
				onChange={(e) => setCode(e.target.value)}
				placeholder="// Write your code here..."
				disabled={disabled}
				spellCheck={false}
			/>

			{/* Footer */}
			<div className="code-editor-footer">
				<button
					onClick={handleSubmit}
					disabled={disabled || !code.trim()}>
					<Play size={16} />
					Submit Code
				</button>
			</div>
		</div>
	);
}
