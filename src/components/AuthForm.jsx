import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Target, Mail, Lock, User, AlertCircle } from "lucide-react";
import "./AuthForm.css";

export default function AuthForm() {
	const { signIn, signUp } = useAuth();

	const [isSignUp, setIsSignUp] = useState(false);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [fullName, setFullName] = useState("");
	const [error, setError] = useState(null);
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e) => {
		e.preventDefault();
		setError(null);
		setLoading(true);

		try {
			if (isSignUp) {
				if (!fullName.trim()) {
					setError("Please enter your full name");
					setLoading(false);
					return;
				}
				await signUp(email, password, fullName);
			} else {
				await signIn(email, password);
			}
		} catch (err) {
			setError(err?.message || "An error occurred");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="auth-container">
			<div className="auth-wrapper">
				{/* Header */}
				<div className="auth-header">
					<div className="auth-logo">
						<Target size={40} />
					</div>
					<h1>Interview AI</h1>
					<p>Master your interview skills with AI-powered practice</p>
				</div>

				{/* Card */}
				<div className="auth-card">
					<h2>{isSignUp ? "Create Account" : "Welcome Back"}</h2>
					<p className="subtitle">
						{isSignUp
							? "Start your interview journey"
							: "Continue your practice"}
					</p>

					{error && (
						<div className="auth-error">
							<AlertCircle size={18} />
							<span>{error}</span>
						</div>
					)}

					<form onSubmit={handleSubmit}>
						{isSignUp && (
							<div className="form-group">
								<label>Full Name</label>
								<div className="input-wrapper">
									<User size={18} />
									<input
										type="text"
										value={fullName}
										onChange={(e) => setFullName(e.target.value)}
										placeholder="John Doe"
										required
									/>
								</div>
							</div>
						)}

						<div className="form-group">
							<label>Email</label>
							<div className="input-wrapper">
								<Mail size={18} />
								<input
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									placeholder="you@example.com"
									required
								/>
							</div>
						</div>

						<div className="form-group">
							<label>Password</label>
							<div className="input-wrapper">
								<Lock size={18} />
								<input
									type="password"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									placeholder="••••••••"
									minLength={6}
									required
								/>
							</div>
						</div>

						<button
							type="submit"
							className="auth-btn"
							disabled={loading}>
							{loading
								? "Please wait..."
								: isSignUp
								? "Create Account"
								: "Sign In"}
						</button>
					</form>

					<button
						className="auth-toggle"
						onClick={() => {
							setIsSignUp(!isSignUp);
							setError(null);
						}}>
						{isSignUp
							? "Already have an account? Sign in"
							: "Don't have an account? Sign up"}
					</button>
				</div>

				<p className="auth-footer">
					Practice coding, conceptual, and behavioral interviews
				</p>
			</div>
		</div>
	);
}
