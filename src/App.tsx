import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import IntroPage from './pages/intro'
import QuotePage from './pages/quote'
import MempelaiPage from './pages/mempelai'
import AkadPage from './pages/akad'
import ResepsiPage from './pages/resepsi'
import MapsPage from './pages/maps'
import GalleryPage from './pages/gallery'

// Import assets
import songFile from './assets/song.mp3'
import ornamentTL from './assets/ornaments/ornament-tl.png'
import ornamentTR from './assets/ornaments/ornament-tr.png'
import ornamentBL from './assets/ornaments/ornament-bl.png'
import ornamentBR from './assets/ornaments/ornament-br.png'
import frameT from './assets/ornaments/frame-t.png'
import frameB from './assets/ornaments/frame-b.png'

function App() {
  const [currentPage, setCurrentPage] = useState('intro')
  const [scale, setScale] = useState(1)
  const [groomName, setGroomName] = useState('Groom Name')
  const [brideName, setBrideName] = useState('Bride Name')
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)

  // Extract query string parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const groomParam = params.get('groomname')
    const brideParam = params.get('bridename')

    if (groomParam) setGroomName(groomParam)
    if (brideParam) setBrideName(brideParam)
  }, [])

  // // Auto-play audio on mount
  // useEffect(() => {
  //   const playAudio = async () => {
  //     if (audioRef.current) {
  //       try {
  //         await audioRef.current.play()
  //         setIsPlaying(true)
  //       } catch (error) {
  //         console.log('Autoplay prevented:', error)
  //         setIsPlaying(false)
  //       }
  //     }
  //   }
  //   playAudio()
  // }, [])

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

  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const handleOpenInvitation = () => {
    setCurrentPage('quote')
    toggleAudio();
  }

  return (
    <div className='h-screen w-screen bg-[#091016] flex items-center justify-center overflow-hidden'>
      {/* Audio Element */}
      <audio ref={audioRef} loop>
        <source src={songFile} type="audio/mpeg" />
      </audio>

      <div
        className='bg-[#091016] h-[1587px] w-[1123px] overflow-hidden fixed shadow-2xl'
        style={{ transform: `scale(${scale})` }}
      >
        {/* Background Ornaments (Visible on all pages) */}
        <motion.img
          src={ornamentTL}
          alt="Top Left Ornament"
          className="absolute top-0 left-0"
          initial={{ opacity: 0, x: -50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        <motion.img
          src={ornamentTR}
          alt="Top Right Ornament"
          className="absolute top-0 right-0"
          initial={{ opacity: 0, x: 50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        <motion.img
          src={ornamentBL}
          alt="Bottom Left Ornament"
          className="absolute bottom-0 left-0"
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        <motion.img
          src={ornamentBR}
          alt="Bottom Right Ornament"
          className="absolute bottom-0 right-0"
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.img
          src={frameT}
          alt="Frame"
          className="absolute top-0 left-0"
          initial={{ opacity: 0, x: 0, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
        <motion.img
          src={frameB}
          alt="Frame"
          className="absolute bottom-0 left-0"
          initial={{ opacity: 0, x: 0, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        />

        {/* Content Area */}
        <div className='absolute top-0 left-0 w-full h-full'>
          <div
            className='text-white absolute top-[270px] left-[100px] right-[100px] bottom-[270px]'
            style={{ transform: `scale(${1.5})`, transformOrigin: 'center' }}
          >
            {currentPage === 'intro' && <IntroPage onOpen={handleOpenInvitation} groomName={groomName} brideName={brideName} />}
            {currentPage === 'quote' && <QuotePage groomName={groomName} brideName={brideName} />}
            {currentPage === 'mempelai' && <MempelaiPage groomName={groomName} brideName={brideName} />}
            {currentPage === 'akad' && <AkadPage />}
            {currentPage === 'resepsi' && <ResepsiPage />}
            {currentPage === 'maps' && <MapsPage />}
            {currentPage === 'gallery' && <GalleryPage />}
          </div>
        </div>

        {/* Navigation Bar (Hidden on Intro) */}
        {currentPage !== 'intro' && (
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 bg-[#8B7355] text-white px-6 py-3 rounded-full flex items-center space-x-8 shadow-lg z-50 overflow-x-auto max-w-[90%] no-scrollbar"
            style={{ transform: `scale(${1.5})`, transformOrigin: 'center' }}
          >
            {/* Opening */}
            <div
              className={`flex flex-col items-center cursor-pointer min-w-[60px] ${currentPage === 'quote' ? 'text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setCurrentPage('quote')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
              </svg>
              <span className="text-xs mt-1">Quotes</span>
            </div>

            {/* Mempelai */}
            <div
              className={`flex flex-col items-center cursor-pointer min-w-[60px] ${currentPage === 'mempelai' ? 'text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setCurrentPage('mempelai')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
              <span className="text-xs mt-1">Mempelai</span>
            </div>

            {/* Akad */}
            <div
              className={`flex flex-col items-center cursor-pointer min-w-[60px] ${currentPage === 'akad' ? 'text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setCurrentPage('akad')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              <span className="text-xs mt-1">Akad</span>
            </div>

            {/* Resepsi */}
            <div
              className={`flex flex-col items-center cursor-pointer min-w-[60px] ${currentPage === 'resepsi' ? 'text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setCurrentPage('resepsi')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
              <span className="text-xs mt-1">Resepsi</span>
            </div>

            {/* Maps */}
            <div
              className={`flex flex-col items-center cursor-pointer min-w-[60px] ${currentPage === 'maps' ? 'text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setCurrentPage('maps')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
              </svg>
              <span className="text-xs mt-1">Maps</span>
            </div>

            {/* Gallery */}
            <div
              className={`flex flex-col items-center cursor-pointer min-w-[60px] ${currentPage === 'gallery' ? 'text-white font-bold' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setCurrentPage('gallery')}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              <span className="text-xs mt-1">Gallery</span>
            </div>

          </div>
        )}

        {/* Floating Action Buttons */}
        {currentPage !== 'intro' && (
          <div className="absolute bottom-32 right-8 flex flex-col space-y-4 z-50"
            style={{ transform: `scale(${1.5})`, transformOrigin: 'center' }}
          >
            {/* <button className="bg-[#8B7355] text-white p-3 rounded-full shadow-lg hover:bg-[#6d5a43] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
              </svg>
            </button> */}
            <button
              className="bg-[#8B7355] text-white p-3 rounded-full shadow-lg hover:bg-[#6d5a43] transition-colors"
              onClick={toggleAudio}
            >
              {isPlaying ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75L19.5 12m0 0l2.25 2.25M19.5 12l2.25-2.25M19.5 12l-2.25 2.25m-10.5-6l4.72-4.72a.75.75 0 011.28.531V19.94a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.506-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.395C2.806 8.757 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              )}
            </button>
            {/* <button className="bg-[#8B7355] text-white p-3 rounded-full shadow-lg hover:bg-[#6d5a43] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
              </svg>
            </button> */}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
