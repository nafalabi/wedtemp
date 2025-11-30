import { motion } from 'framer-motion'

interface MempelaiPageProps {
	groomName: string;
	brideName: string;
}

const MempelaiPage = ({ groomName, brideName }: MempelaiPageProps) => {
	return (
		<div className="flex flex-col items-center justify-center h-full text-center space-y-6 z-10 relative px-8 overflow-y-auto no-scrollbar">

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="space-y-4"
			>
				<p className="font-serif italic text-[#e2c799] text-lg">Bismillahirrahmanirrahim</p>
				<p className="text-gray-200 text-sm leading-relaxed max-w-md mx-auto">
					Dengan memohon Rahmat dan Ridho Allah Subhanahu wa ta'ala kami bermaksud menyelenggarakan Akad & Resepsi Pernikahan Putra-Putri kami
				</p>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.3, duration: 0.8 }}
				className="space-y-2 mt-4"
			>
				<h2 className="text-4xl font-serif italic text-[#e2c799]">{brideName}</h2>
				<p className="text-xs text-gray-300 uppercase tracking-widest">Putri Ke-... dari</p>
				<p className="text-sm text-white">Bapak ... & Ibu ...</p>
			</motion.div>

			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 0.5, duration: 0.8 }}
				className="py-2"
			>
				<span className="font-serif italic text-2xl text-[#e2c799]">dengan</span>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.7, duration: 0.8 }}
				className="space-y-2"
			>
				<h2 className="text-4xl font-serif italic text-[#e2c799]">{groomName}</h2>
				<p className="text-xs text-gray-300 uppercase tracking-widest">Putra Ke-... dari</p>
				<p className="text-sm text-white">Bapak ... & Ibu ...</p>
			</motion.div>

		</div>
	)
}

export default MempelaiPage;
