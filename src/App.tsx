import { useState, useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'

function App() {
  // const [count, setCount] = useState(0)

  // Example React Query usage
  // const { data, isLoading } = useQuery({
  //   queryKey: ['welcome'],
  //   queryFn: async () => {
  //     // Simulate API call
  //     await new Promise((resolve) => setTimeout(resolve, 1000))
  //     return { message: 'Welcome to your React + TypeScript project!' }
  //   },
  // })

  const [scale, setScale] = useState(1)

  useEffect(() => {
    const handleResize = () => {
      const windowWidth = window.innerWidth
      const windowHeight = window.innerHeight
      const targetWidth = 1123
      const targetHeight = 1587

      const scaleX = windowWidth / targetWidth
      const scaleY = windowHeight / targetHeight

      // Use Math.max for 'cover' effect
      const newScale = Math.min(scaleX, scaleY)

      setScale(newScale)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div className='h-screen w-screen bg-[#091016] flex items-center justify-center overflow-hidden'>
      <div
        className='bg-[#091016] h-[1587px] w-[1123px] overflow-hidden fixed'
        style={{ transform: `scale(${scale})` }}
      >
        {/* Top Left Ornament */}
        <motion.img
          src="src/assets/ornaments/ornament-tl.png"
          alt="Top Left Ornament"
          className="absolute top-0 left-0"
          initial={{ opacity: 0, x: -50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Top Right Ornament */}
        <motion.img
          src="src/assets/ornaments/ornament-tr.png"
          alt="Top Right Ornament"
          className="absolute top-0 right-0"
          initial={{ opacity: 0, x: 50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Bottom Left Ornament */}
        <motion.img
          src="src/assets/ornaments/ornament-bl.png"
          alt="Bottom Left Ornament"
          className="absolute bottom-0 left-0"
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Bottom Right Ornament */}
        <motion.img
          src="src/assets/ornaments/ornament-br.png"
          alt="Bottom Right Ornament"
          className="absolute bottom-0 right-0"
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.img
          src="src/assets/ornaments/frame-t.png"
          alt="Frame"
          className="absolute top-0 left-0"
          initial={{ opacity: 0, x: 0, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.img
          src="src/assets/ornaments/frame-b.png"
          alt="Frame"
          className="absolute bottom-0 left-0"
          initial={{ opacity: 0, x: 0, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
    </div>
  )
}

export default App
