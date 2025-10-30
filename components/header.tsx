
"use client";
import { useRouter } from "next/navigation";
import { useCallback } from "react";
import Image from "next/image";
import Logo from "@/public/logo.png";

export default function Header() {
	const router = useRouter();

	const handleSmoothScroll = useCallback((targetId: string) => {
		if (targetId === "/") {
			window.scrollTo({ top: 0, behavior: "smooth" });
		} else {
			const targetElement = document.querySelector(targetId);
			if (targetElement) {
				targetElement.scrollIntoView({ behavior: "smooth" });
			}
		}
	}, []);

	return (
		<header className="w-full shadow-md bg-white sticky top-0 z-50">
			<nav className="flex justify-between items-center p-6">
				<div
					onClick={() => handleSmoothScroll("/")}
					className="flex items-center cursor-pointer"
				>
					<Image src={Logo} alt="Logo" width={50} height={50} />
				</div>

				<div className="flex space-x-6">
					<button onClick={() => handleSmoothScroll("#about")} className="hover:text-blue-600">
						About
					</button>
					<button onClick={() => handleSmoothScroll("#services")} className="hover:text-blue-600">
						Services
					</button>
					<button onClick={() => handleSmoothScroll("#contact")} className="hover:text-blue-600">
						Contact
					</button>
					<button
						onClick={() => router.push("/login")}
						className="hover:text-blue-600"
					>
						Login
					</button>
				</div>
			</nav>
		</header>
	);
}
