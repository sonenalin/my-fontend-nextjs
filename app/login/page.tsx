"use client";

import { useState, useEffect } from "react";
import {
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
	signOut,
	onAuthStateChanged,
	User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
	const [user, setUser] = useState<User | null>(null);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [isRegister, setIsRegister] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
			setUser(currentUser);
		});
		return () => unsubscribe();
	}, []);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");

		try {
			if (isRegister) {
				await createUserWithEmailAndPassword(auth, email, password);
			} else {
				await signInWithEmailAndPassword(auth, email, password);
			}
		} catch (err: any) {
			console.error(err);
			setError(err.message);
		}
	};

	const handleLogout = async () => {
		await signOut(auth);
	};

	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
			{user ? (
				<div className="text-center">
					<h2 className="text-xl font-bold mb-4">👋 Hello, {user.email}</h2>
					<button
						onClick={handleLogout}
						className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
					>
						Logout
					</button>
				</div>
			) : (
				<form
					onSubmit={handleSubmit}
					className="bg-white p-6 rounded-lg shadow-md w-80"
				>
					<h2 className="text-2xl font-semibold text-center mb-4">
						{isRegister ? "Register" : "Login"}
					</h2>

					<input
						type="email"
						placeholder="Email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
						className="w-full border p-2 mb-3 rounded"
						required
					/>

					<input
						type="password"
						placeholder="Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="w-full border p-2 mb-3 rounded"
						required
					/>

					{error && (
						<p className="text-red-500 text-sm mb-3 text-center">{error}</p>
					)}

					<button
						type="submit"
						className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
					>
						{isRegister ? "Register" : "Login"}
					</button>

					<p
						onClick={() => setIsRegister(!isRegister)}
						className="text-center text-blue-600 mt-4 cursor-pointer"
					>
						{isRegister
							? "Already have an account? Login"
							: "Don't have an account? Register"}
					</p>
				</form>
			)}
		</div>
	);
}
