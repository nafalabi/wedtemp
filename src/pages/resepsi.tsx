import { motion } from 'framer-motion'

const ResepsiPage = () => {
	return (
		<div className="flex flex-col items-center justify-center h-full text-center space-y-8 z-10 relative px-8">

			<motion.h1
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="text-4xl font-serif font-bold text-[#e2c799] tracking-widest uppercase border-b-2 border-[#e2c799] pb-2"
			>
				Resepsi
			</motion.h1>

			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.3, duration: 0.8 }}
				className="space-y-2"
			>
				<p className="text-2xl text-white font-serif uppercase tracking-widest">Minggu</p>
				<div className="flex items-center justify-center space-x-4">
					<span className="text-8xl font-serif text-[#e2c799] font-bold">15</span>
				</div>
				<p className="text-2xl text-white font-serif uppercase tracking-widest">Oktober 2023</p>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.5, duration: 0.8 }}
				className="space-y-4"
			>
				<div className="space-y-1">
					<p className="text-xs text-gray-400 uppercase tracking-widest">Pukul</p>
					<p className="text-xl text-white font-medium">08.30 WIB - 11.00 WIB</p>
				</div>

				<div className="w-16 h-1 bg-[#e2c799] mx-auto rounded-full"></div>

				<div className="space-y-1">
					<p className="text-xs text-gray-400 uppercase tracking-widest">Lokasi Acara</p>
					<h3 className="text-xl text-[#e2c799] font-bold">SWISS-BELINN BOGOR</h3>
					<p className="text-sm text-gray-300 max-w-xs mx-auto">
						Jl. Pajajaran Indah V, Baranangsiang, Kota Bogor
					</p>
				</div>
			</motion.div>

		</div>
	)
}

export default ResepsiPage;
