import { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import AuthForm from "./components/AuthForm";
import Dashboard from "./components/Dashboard";
import InterviewSession from "./components/InterviewSession";
import { CheckCircle, X } from "lucide-react";
import "./App.css";

function AppContent() {
	const { user, loading } = useAuth();
	const [currentInterview, setCurrentInterview] = useState(null);
	const [showCompletionMessage, setShowCompletionMessage] = useState(false);

	const handleStartInterview = (type) => {
		setCurrentInterview(type);
		setShowCompletionMessage(false);
	};

	const handleCompleteInterview = () => {
		setCurrentInterview(null);
		setShowCompletionMessage(true);
		setTimeout(() => setShowCompletionMessage(false), 5000);
	};

	if (loading) {
		return (
			<div className="loading-container">
				<div className="loading-box">
					<div className="loader"></div>
					<p>Loading...</p>
				</div>
			</div>
		);
	}

	if (!user) {
		return <AuthForm />;
	}

	if (currentInterview) {
		return (
			<div className="interview-page">
				<header className="interview-header">
					<div className="header-content">
						<h1>{currentInterview} Interview in Progress</h1>
						<button
							className="exit-btn"
							onClick={() => setCurrentInterview(null)}>
							Exit Interview
						</button>
					</div>
				</header>

				<InterviewSession
					interviewType={currentInterview}
					onComplete={handleCompleteInterview}
				/>
			</div>
		);
	}

	return (
		<>
			{showCompletionMessage && (
				<div className="toast-wrapper fade-in">
					<div className="toast">
						<CheckCircle className="toast-icon" />
						<div className="toast-text">
							<p className="toast-title">Interview Complete!</p>
							<p className="toast-subtitle">
								Great job! Check your dashboard for results.
							</p>
						</div>
						<button
							className="toast-close"
							onClick={() => setShowCompletionMessage(false)}>
							<X />
						</button>
					</div>
				</div>
			)}

			<Dashboard onStartInterview={handleStartInterview} />
		</>
	);
}

function App() {
	return (
		<AuthProvider>
			<AppContent />
		</AuthProvider>
	);
}

export default App;
