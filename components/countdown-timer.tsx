'use client'

import { useState, useEffect } from 'react'

interface TimeUnits {
  days: number
  hours: number
  minutes: number
  seconds: number
}

interface CountdownTimerProps {
  targetDate: Date
  label?: string
}

export function CountdownTimer({ targetDate, label = 'Next Event' }: CountdownTimerProps) {
  const [time, setTime] = useState<TimeUnits>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const [isEnded, setIsEnded] = useState(false)

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime()
      const target = targetDate.getTime()
      const difference = target - now

      if (difference <= 0) {
        setIsEnded(true)
        return
      }

      setIsEnded(false)
      setTime({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      })
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)

    return () => clearInterval(interval)
  }, [targetDate])

  if (isEnded) {
    return (
      <div className="text-center">
        <p className="text-sm text-muted-foreground mb-2">{label}</p>
        <p className="text-2xl font-bold text-accent">Event Started!</p>
      </div>
    )
  }

  return (
    <div className="text-center">
      <p className="text-sm text-muted-foreground mb-4 uppercase font-semibold">{label}</p>
      <div className="grid grid-cols-4 gap-2">
        {[
          { value: time.days, label: 'Days' },
          { value: time.hours, label: 'Hours' },
          { value: time.minutes, label: 'Mins' },
          { value: time.seconds, label: 'Secs' },
        ].map((item) => (
          <div key={item.label} className="bg-card border border-border rounded-lg p-3">
            <div className="text-2xl font-bold text-accent">
              {String(item.value).padStart(2, '0')}
            </div>
            <div className="text-xs text-muted-foreground uppercase mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
