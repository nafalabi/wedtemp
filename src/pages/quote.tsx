import { motion } from 'framer-motion'

interface QuotePageProps {
	groomName: string;
	brideName: string;
}

const QuotePage = ({ groomName, brideName }: QuotePageProps) => {
	// Generate monogram from first letters
	const monogram = `${groomName.charAt(0).toUpperCase()}${brideName.charAt(0).toUpperCase()}`

	return (
		<div className="flex flex-col items-center justify-center h-full text-center space-y-8 z-10 relative">

			{/* Monogram with elegant styling */}
			<motion.div
				initial={{ opacity: 0, scale: 0.8 }}
				animate={{ opacity: 1, scale: 1 }}
				transition={{ duration: 1, ease: "easeOut" }}
				className="relative"
			>
				<div className="border border-[#e2c799] rounded-t-full rounded-b-full px-8 py-12 flex items-center justify-center">
					<span className="font-serif text-6xl italic text-[#e2c799]">{monogram}</span>
				</div>
			</motion.div>

			{/* Quote Content */}
			<motion.div
				initial={{ opacity: 0, y: 30 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
				className="max-w-xl space-y-6"
			>
				<p className="font-serif text-lg leading-loose text-gray-200 tracking-wide">
					"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri,
					supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang."
				</p>

				<p className="font-serif text-lg leading-loose text-gray-200 tracking-wide">
					"Sesungguhnya pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berfikir."
				</p>

				<div className="pt-4">
					<p className="text-[#e2c799] text-sm tracking-[0.2em] uppercase font-light">
						(Ar-Rum: 21)
					</p>
				</div>
			</motion.div>

			{/* Decorative Element (Peacock Feather Hint) */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 0.2 }}
				transition={{ delay: 0.8, duration: 1.5 }}
				className="absolute bottom-0 right-0 pointer-events-none"
			>
				{/* Placeholder for a subtle feather or floral element if available, 
             otherwise relying on the main app background ornaments */}
			</motion.div>
		</div>
	)
}

export default QuotePage;
