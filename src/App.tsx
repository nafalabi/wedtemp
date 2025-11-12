import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'

function App() {
  const [count, setCount] = useState(0)

  // Example React Query usage
  const { data, isLoading } = useQuery({
    queryKey: ['welcome'],
    queryFn: async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      return { message: 'Welcome to your React + TypeScript project!' }
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full"
      >
        <motion.h1
          className="text-4xl font-bold text-gray-800 mb-4 text-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          React + TypeScript
        </motion.h1>

        {isLoading ? (
          <div className="text-center text-gray-600 mb-6">Loading...</div>
        ) : (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-600 mb-6"
          >
            {data?.message}
          </motion.p>
        )}

        <div className="space-y-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCount((count) => count + 1)}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-colors"
          >
            Count: {count}
          </motion.button>

          <div className="bg-gray-50 rounded-lg p-4">
            <h2 className="font-semibold text-gray-700 mb-2">Stack:</h2>
            <ul className="space-y-1 text-sm text-gray-600">
              <li>✅ React 18</li>
              <li>✅ TypeScript</li>
              <li>✅ Tailwind CSS</li>
              <li>✅ React Query</li>
              <li>✅ Framer Motion</li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default App
