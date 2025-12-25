"use client"

import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

export function LoadingScreen() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 95) return prev
        return prev + 5
      })
    }, 200)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
      <div className="text-center space-y-8">
        <Loader2 className="h-16 w-16 text-white animate-spin mx-auto" />
        <div className="space-y-3">
          <h2 className="text-3xl font-bold text-white">
            Generating...
          </h2>
          <div className="w-64 mx-auto">
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-white rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-white/60 text-sm mt-2">{progress}%</p>
          </div>
        </div>
      </div>
    </div>
  )
}
