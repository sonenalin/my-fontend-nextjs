import { FaFacebook, FaWhatsapp, FaInstagram, FaTiktok } from "react-icons/fa";

export default function Footer() {
	return (
		<footer className="bg-gray-100 text-center py-4 shadow-inner mt-auto">
			<div className="flex flex-col items-center space-y-2">
				<h3 className="text-gray-700 font-semibold">
					Wlaodev Sole Co., Ltd
				</h3>
				<p className="text-sm text-gray-500 font-bold">
					Saysetta, Vientiane, Laos. © 2025 All rights reserved
				</p>

				{/* Social icons */}
				<div className="flex space-x-4 mt-2">
					<a className="text-blue-600 hover:text-blue-800" href="#">
						<FaFacebook size={24} />
					</a>
					<a className="text-green-500 hover:text-green-700" href="#">
						<FaWhatsapp size={24} />
					</a>
					<a className="text-pink-500 hover:text-pink-700" href="#">
						<FaInstagram size={24} />
					</a>
					<a className="text-pink-500 hover:text-pink-700" href="#">
						<FaTiktok size={24} />
					</a>
				</div>
			</div>
		</footer>
	);
}
