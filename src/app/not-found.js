'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function NotFound() {
  const router = useRouter()
  const [countdown, setCountdown] = useState(5)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return
    const timer = setInterval(() => {
      setCountdown((prev) => prev - 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [mounted])

  useEffect(() => {
    if (countdown <= 0) {
      router.push('/')
    }
  }, [countdown, router])

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <div className="bg-white p-10 rounded-2xl shadow-2xl animate-fade-in">
        <h1 className="text-8xl font-extrabold text-lime-500 mb-4 animate-bounce">
          404
        </h1>
        <p className="text-2xl text-gray-700 mb-6 animate-fade-in-up">Oops! Page Not Found</p>
        <p className="text-lg text-gray-600 mb-8 animate-pulse">
          Redirecting to home in <span className="font-bold text-lime-500">{countdown}</span> seconds...
        </p>
        <button 
          onClick={() => router.push('/')} 
          className="px-8 py-4 bg-lime-400 text-black rounded-full font-semibold hover:bg-lime-500 transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
        >
          Go Home Now 
        </button>
      </div>
    </div>
  )
}