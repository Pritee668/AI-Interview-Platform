import { useState, useEffect } from "react";
import { useAuth } from "../contexts/AuthContext";
import { supabase } from "../lib/supabase";
import {
	Trophy,
	TrendingUp,
	Award,
	Calendar,
	Target,
	Star,
	BarChart3,
} from "lucide-react";
import "./Dashboard.css";

export default function Dashboard({ onStartInterview }) {
	const { profile, signOut } = useAuth();

	const [interviews, setInterviews] = useState([]);
	const [badges, setBadges] = useState([]);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (profile) fetchData();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [profile]);

	const fetchData = async () => {
		try {
			const [interviewsRes, badgesRes] = await Promise.all([
				supabase
					.from("interviews")
					.select("*")
					.eq("user_id", profile.id)
					.order("created_at", { ascending: false })
					.limit(5),

				supabase
					.from("badges")
					.select("*")
					.eq("user_id", profile.id)
					.order("earned_at", { ascending: false }),
			]);

			if (interviewsRes.data) setInterviews(interviewsRes.data);
			if (badgesRes.data) setBadges(badgesRes.data);
		} catch (err) {
			console.error("Error fetching dashboard data:", err);
		} finally {
			setLoading(false);
		}
	};

	if (loading) {
		return (
			<div className="dashboard-loader">
				<div className="spinner" />
			</div>
		);
	}

	return (
		<div className="dashboard">
			{/* Header */}
			<header className="dashboard-header">
				<div className="header-left">
					<div className="logo-box">
						<Target size={22} />
					</div>
					<h1>Interview AI</h1>
				</div>
				<button
					onClick={signOut}
					className="signout-btn">
					Sign Out
				</button>
			</header>

			<main className="dashboard-content">
				{/* Welcome */}
				<section className="welcome">
					<h2>Welcome back, {profile?.full_name || "Candidate"}!</h2>
					<p>Ready to practice your interview skills?</p>
				</section>

				{/* Stats */}
				<section className="stats-grid">
					<div className="stat-card blue">
						<TrendingUp />
						<div>
							<span>{profile?.average_score?.toFixed(0)}</span>
							<p>Average Score</p>
						</div>
					</div>

					<div className="stat-card green">
						<Calendar />
						<div>
							<span>{profile?.total_interviews}</span>
							<p>Total Interviews</p>
						</div>
					</div>

					<div className="stat-card yellow">
						<Star />
						<div>
							<span>{profile?.points}</span>
							<p>Total Points</p>
						</div>
					</div>

					<div className="stat-card gradient">
						<Trophy />
						<div>
							<span>{profile?.level}</span>
							<p>Current Level</p>
						</div>
					</div>
				</section>

				{/* Start Interview */}
				<section className="interview-actions">
					<button onClick={() => onStartInterview("technical")}>
						<BarChart3 />
						<h3>Technical Interview</h3>
						<p>Coding & conceptual questions</p>
					</button>

					<button onClick={() => onStartInterview("behavioral")}>
						<Award />
						<h3>Behavioral Interview</h3>
						<p>Experience-based questions</p>
					</button>

					<button onClick={() => onStartInterview("mixed")}>
						<Trophy />
						<h3>Mixed Interview</h3>
						<p>Technical + behavioral</p>
					</button>
				</section>

				{/* Lists */}
				<section className="lists">
					{/* Interviews */}
					<div className="list-card">
						<h3>
							<Calendar size={18} /> Recent Interviews
						</h3>

						{interviews.length === 0 ? (
							<p className="empty">No interviews yet.</p>
						) : (
							interviews.map((interview) => (
								<div
									key={interview.id}
									className="list-item">
									<div>
										<strong className="capitalize">
											{interview.interview_type} Interview
										</strong>
										<span>
											{new Date(interview.created_at).toLocaleDateString()}
										</span>
									</div>
									<div className="score">
										{interview.overall_score?.toFixed(0)}
									</div>
								</div>
							))
						)}
					</div>

					{/* Badges */}
					<div className="list-card">
						<h3>
							<Award size={18} /> Badges Earned
						</h3>

						{badges.length === 0 ? (
							<p className="empty">No badges earned yet.</p>
						) : (
							<div className="badge-grid">
								{badges.map((badge) => (
									<div
										key={badge.id}
										className="badge">
										<Trophy />
										<strong>{badge.badge_name}</strong>
										<p>{badge.badge_description}</p>
									</div>
								))}
							</div>
						)}
					</div>
				</section>
			</main>
		</div>
	);
}
