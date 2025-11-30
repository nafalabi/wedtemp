import { motion } from 'framer-motion'

const GalleryPage = () => {
	return (
		<div className="flex flex-col items-center h-full z-10 relative px-6 pt-20 pb-32 overflow-y-auto no-scrollbar w-full"
			style={{ transform: `scale(${0.75})`, transformOrigin: 'center' }}
		>

			<motion.h1
				initial={{ opacity: 0, y: -20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className="text-5xl font-serif italic text-[#e2c799] mb-8"
			>
				Our Memories
			</motion.h1>

			<div className="grid grid-cols-2 gap-4 w-full">
				<motion.div
					className="flex flex-col gap-4"
					initial={{ opacity: 0, x: -20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.2, duration: 0.8 }}
				>
					{/* Column 1 */}
					<div className="bg-gray-700 rounded-lg h-48 w-full overflow-hidden relative group">
						<img src="https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding 1" className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
					</div>
					<div className="bg-gray-700 rounded-lg h-64 w-full overflow-hidden relative group">
						<img src="https://images.unsplash.com/photo-1511285560982-1356c11d4606?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding 2" className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
					</div>
					<div className="bg-gray-700 rounded-lg h-40 w-full overflow-hidden relative group">
						<img src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding 3" className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
					</div>
				</motion.div>

				<motion.div
					className="flex flex-col gap-4"
					initial={{ opacity: 0, x: 20 }}
					animate={{ opacity: 1, x: 0 }}
					transition={{ delay: 0.4, duration: 0.8 }}
				>
					{/* Column 2 */}
					<div className="bg-gray-700 rounded-lg h-56 w-full overflow-hidden relative group">
						<img src="https://images.unsplash.com/photo-1520854221256-17451cc330e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding 4" className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
					</div>
					<div className="bg-gray-700 rounded-lg h-48 w-full overflow-hidden relative group">
						<img src="https://images.unsplash.com/photo-1522673607200-1645062cd958?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding 5" className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
					</div>
					<div className="bg-gray-700 rounded-lg h-52 w-full overflow-hidden relative group">
						<img src="https://images.unsplash.com/photo-1606800052052-a08af7148866?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Wedding 6" className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-500" />
					</div>
				</motion.div>
			</div>

		</div>
	)
}

export default GalleryPage;
