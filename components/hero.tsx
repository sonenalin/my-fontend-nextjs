import Bg from "@/public/banner1.jpg";
import Image from "next/image";

export default function Hero() {
	return (
		<div className="flex w-full bg-blue-200">
			<div className="relative w-full h-[700px]">
				<Image src={Bg} alt="Background Image" fill  className="object-cover" />
				<div className="absolute inset-0 bg-gradient-to-b from-blue-400/50 to-blue-700/70 flex justify-center items-center">
					<div>
						<p className="text-white text-2xl font-bold ">Hello Developers ຮຽນຮູ້ການສ້າງເວັບໄຊດ້ວຍ</p>
						<h1 className="text-white text-8xl font-bold"> NextJs</h1>
					</div>
				</div>
			</div>
		</div>
	);
}
