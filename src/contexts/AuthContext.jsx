import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

// ================== CONTEXT ==================

const AuthContext = createContext(undefined);

// ================== PROVIDER ==================

export function AuthProvider({ children }) {
	const [user, setUser] = useState(null);
	const [profile, setProfile] = useState(null);
	const [loading, setLoading] = useState(true);

	// ---------- Fetch profile ----------
	const fetchProfile = async (userId) => {
		const { data, error } = await supabase
			.from("profiles")
			.select("*")
			.eq("id", userId)
			.single();

		if (error) {
			console.error("Error fetching profile:", error);
			return null;
		}

		return data;
	};

	// ---------- Refresh profile ----------
	const refreshProfile = async () => {
		if (!user) return;
		const profileData = await fetchProfile(user.id);
		setProfile(profileData);
	};

	// ---------- Auth state listener ----------
	useEffect(() => {
		const initAuth = async () => {
			const { data } = await supabase.auth.getSession();
			const session = data.session;

			setUser(session?.user ?? null);

			if (session?.user) {
				const profileData = await fetchProfile(session.user.id);
				setProfile(profileData);
			}

			setLoading(false);
		};

		initAuth();

		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange(async (_event, session) => {
			setUser(session?.user ?? null);

			if (session?.user) {
				const profileData = await fetchProfile(session.user.id);
				setProfile(profileData);
			} else {
				setProfile(null);
			}

			setLoading(false);
		});

		return () => subscription.unsubscribe();
	}, []);

	// ---------- Sign up ----------
	// ❌ NO profile insert here (handled by DB trigger)
	const signUp = async (email, password, fullName) => {
		const { error } = await supabase.auth.signUp({
			email,
			password,
			options: {
				data: {
					full_name: fullName, // passed to trigger
				},
			},
		});

		if (error) throw error;
	};

	// ---------- Sign in ----------
	const signIn = async (email, password) => {
		const { error } = await supabase.auth.signInWithPassword({
			email,
			password,
		});

		if (error) throw error;
	};

	// ---------- Sign out ----------
	const signOut = async () => {
		const { error } = await supabase.auth.signOut();
		if (error) throw error;

		setUser(null);
		setProfile(null);
	};

	const value = {
		user,
		profile,
		loading,
		signUp,
		signIn,
		signOut,
		refreshProfile,
	};

	return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ================== HOOK ==================

export function useAuth() {
	const context = useContext(AuthContext);

	if (!context) {
		throw new Error("useAuth must be used within an AuthProvider");
	}

	return context;
}
