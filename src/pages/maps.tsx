import { motion } from 'framer-motion'
import mapsImage from '../assets/maps.png'

const MapsPage = () => {
	return (
		<div className="flex flex-col items-center justify-center h-full text-center space-y-6 z-10 relative px-8">

			<motion.h1
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="text-5xl font-serif italic text-[#e2c799]"
			>
				Maps
			</motion.h1>

			<motion.div
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ delay: 0.3, duration: 0.8 }}
				className="w-full max-w-sm aspect-video bg-gray-800 rounded-2xl border-4 border-[#e2c799] overflow-hidden relative shadow-2xl"
			>
				<img
					src={mapsImage}
					alt="Map Location"
					className="w-full h-full object-cover"
				/>
			</motion.div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.5, duration: 0.8 }}
				className="space-y-4"
			>
				<div className="space-y-1">
					<h3 className="text-xl text-[#e2c799] font-bold uppercase tracking-wide">SWISS-BELINN BOGOR</h3>
					<p className="text-sm text-gray-300 max-w-xs mx-auto italic">
						Jl. Pajajaran Indah V, Baranangsiang, Kota Bogor
					</p>
				</div>

				<button
					className="px-8 py-3 bg-[#e2c799] text-[#091016] rounded-full hover:bg-white transition-all duration-300 font-bold tracking-wide shadow-lg hover:shadow-xl transform hover:-translate-y-1"
					onClick={() => window.open('https://goo.gl/maps/Lk4Kd5axFRDYMwNQ9', '_blank')}
				>
					Petunjuk Ke Lokasi
				</button>
			</motion.div>

		</div>
	)
}

export default MapsPage;
