// ================== QUESTION DATA ==================

const CODING_QUESTIONS = {
	easy: [
		{
			question_text:
				"Write a function that takes an array of numbers and returns the sum of all even numbers in the array.",
			expected_approach:
				"Iterate through the array, check if each number is even using modulo operator, and sum the even numbers.",
			test_cases: [
				{ input: "[1, 2, 3, 4, 5, 6]", expected_output: "12" },
				{ input: "[10, 15, 20, 25]", expected_output: "30" },
			],
		},
		{
			question_text:
				"Implement a function that reverses a string without using built-in reverse methods.",
			expected_approach:
				"Use two-pointer approach or iterate from end to beginning, building a new string.",
			test_cases: [
				{ input: "'hello'", expected_output: "'olleh'" },
				{ input: "'JavaScript'", expected_output: "'tpircSavaJ'" },
			],
		},
		{
			question_text:
				"Write a function to check if a given string is a palindrome (reads the same forwards and backwards).",
			expected_approach:
				"Compare the string with its reverse or use two pointers from both ends.",
			test_cases: [
				{ input: "'racecar'", expected_output: "true" },
				{ input: "'hello'", expected_output: "false" },
			],
		},
	],
	medium: [
		{
			question_text:
				"Implement a function to find the first non-repeating character in a string.",
			expected_approach: "Use a hash map to count character frequencies.",
			test_cases: [
				{ input: "'leetcode'", expected_output: "'l'" },
				{ input: "'aabbcc'", expected_output: "null" },
			],
		},
		{
			question_text:
				"Write a function that takes two sorted arrays and merges them into a single sorted array.",
			expected_approach:
				"Use two pointers to compare elements from both arrays.",
			test_cases: [
				{
					input: "[1, 3, 5], [2, 4, 6]",
					expected_output: "[1, 2, 3, 4, 5, 6]",
				},
			],
		},
	],
	hard: [
		{
			question_text:
				"Implement a function to find the longest substring without repeating characters.",
			expected_approach: "Use sliding window technique with a hash set.",
			test_cases: [
				{ input: "'abcabcbb'", expected_output: "'abc' (length 3)" },
				{ input: "'pwwkew'", expected_output: "'wke' (length 3)" },
			],
		},
	],
};

const CONCEPTUAL_QUESTIONS = {
	easy: [
		"What is the difference between let, const, and var in JavaScript?",
		"What is Big O notation?",
	],
	medium: ["Explain the event loop in JavaScript."],
	hard: ["Explain the CAP theorem."],
};

const BEHAVIORAL_QUESTIONS = {
	easy: ["Tell me about a time you had to learn a new technology quickly."],
	medium: ["Tell me about a technical disagreement with a teammate."],
	hard: ["Describe a critical architectural decision you made."],
};

// ================== GENERATE QUESTION ==================

export function generateQuestion(type, difficulty) {
	if (type === "coding") {
		const questions = CODING_QUESTIONS[difficulty];
		const q = questions[Math.floor(Math.random() * questions.length)];

		return {
			question_text: q.question_text,
			question_type: "coding",
			difficulty,
			expected_approach: q.expected_approach,
			test_cases: q.test_cases,
		};
	}

	if (type === "conceptual") {
		const questions = CONCEPTUAL_QUESTIONS[difficulty];
		const q = questions[Math.floor(Math.random() * questions.length)];

		return {
			question_text: q,
			question_type: "conceptual",
			difficulty,
		};
	}

	const questions = BEHAVIORAL_QUESTIONS[difficulty];
	const q = questions[Math.floor(Math.random() * questions.length)];

	return {
		question_text: q,
		question_type: "behavioral",
		difficulty,
	};
}

// ================== EVALUATE RESPONSE ==================

export function evaluateResponse(question, answer) {
	let correctness_score = 0;
	let clarity_score = 0;
	let efficiency_score = 0;
	let readability_score = 0;
	let conciseness_score = 0;

	const strengths = [];
	const improvements = [];

	const answerLength = answer.trim().length;
	const wordCount = answer.trim().split(/\s+/).length;

	if (question.question_type === "coding") {
		correctness_score = answerLength > 50 ? 80 : 50;
		clarity_score = answer.includes("function") ? 80 : 60;
		efficiency_score = answer.includes("for") ? 75 : 60;
		readability_score = 70;
		conciseness_score = answerLength < 300 ? 80 : 60;
	}

	if (question.question_type === "conceptual") {
		correctness_score = wordCount > 40 ? 75 : 55;
		clarity_score = 70;
		efficiency_score = 65;
		readability_score = 70;
		conciseness_score = wordCount < 150 ? 80 : 60;
	}

	if (question.question_type === "behavioral") {
		correctness_score = wordCount > 50 ? 75 : 55;
		clarity_score = 70;
		efficiency_score = 65;
		readability_score = 70;
		conciseness_score = 75;
	}

	const overall_score =
		correctness_score * 0.3 +
		clarity_score * 0.2 +
		efficiency_score * 0.2 +
		readability_score * 0.15 +
		conciseness_score * 0.15;

	return {
		correctness_score: Math.round(correctness_score),
		clarity_score: Math.round(clarity_score),
		efficiency_score: Math.round(efficiency_score),
		readability_score: Math.round(readability_score),
		conciseness_score: Math.round(conciseness_score),
		overall_score: Math.round(overall_score),
		ai_feedback: `Your response scored ${overall_score.toFixed(1)}/100.`,
		strengths,
		improvements,
	};
}

// ================== DIFFICULTY PROGRESSION ==================

export function getNextDifficulty(currentDifficulty, score) {
	if (score >= 80) {
		if (currentDifficulty === "easy") return "medium";
		if (currentDifficulty === "medium") return "hard";
	}

	if (score < 50) {
		if (currentDifficulty === "hard") return "medium";
		if (currentDifficulty === "medium") return "easy";
	}

	return currentDifficulty;
}
