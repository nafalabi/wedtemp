import { motion } from 'framer-motion'

interface IntroPageProps {
	onOpen: () => void;
	groomName: string;
	brideName: string;
}

const IntroPage = ({ onOpen, groomName, brideName }: IntroPageProps) => {
	return (
		<div className="flex flex-col items-center justify-center h-full text-center text-white space-y-6 z-10 relative">
			<motion.p
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2, duration: 0.8 }}
				className="uppercase tracking-[0.2em] text-sm font-light"
			>
				The Wedding of
			</motion.p>

			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.4, duration: 0.8 }}
				className="flex flex-col items-center space-y-4 py-4"
			>
				<h1 className="text-6xl font-serif italic text-[#e2c799]">{groomName}</h1>
				<span className="text-3xl font-serif italic text-[#e2c799]">&</span>
				<h1 className="text-6xl font-serif italic text-[#e2c799]">{brideName}</h1>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.6, duration: 0.8 }}
				className="mt-8 space-y-2"
			>
				<p className="text-sm tracking-wide">Kepada Yth.</p>
				<p className="text-sm tracking-wide">Bapak/Ibu/Saudara/i</p>
				<h2 className="text-2xl font-bold mt-3 tracking-wide">Guest Name</h2>
			</motion.div>

			<motion.button
				onClick={onOpen}
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.8, duration: 0.8 }}
				className="mt-10 px-8 py-3 bg-[#e2c799] text-[#091016] rounded-full hover:bg-white transition-all duration-300 flex items-center gap-2 font-medium tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-1"
			>
				<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
					<path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
				</svg>
				Buka Undangan
			</motion.button>
		</div>
	)
}

export default IntroPage;