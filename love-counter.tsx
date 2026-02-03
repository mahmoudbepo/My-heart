"use client"

import { useEffect, useState } from "react"

// تاريخ بداية العلاقة - يمكن تغييره
const START_DATE = new Date("2025-10-11")

export function LoveCounter() {
  const [timeElapsed, setTimeElapsed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date()
      const diff = now.getTime() - START_DATE.getTime()

      const days = Math.floor(diff / (1000 * 60 * 60 * 24))
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
      const seconds = Math.floor((diff % (1000 * 60)) / 1000)

      setTimeElapsed({ days, hours, minutes, seconds })
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  const timeUnits = [
    { label: "يوم", value: timeElapsed.days },
    { label: "ساعة", value: timeElapsed.hours },
    { label: "دقيقة", value: timeElapsed.minutes },
    { label: "ثانية", value: timeElapsed.seconds },
  ]

  return (
    <section className="py-16 px-4">
      <h2 className="text-3xl md:text-4xl font-serif text-center mb-4 text-foreground">
        {"مع بعض من 😍"}
      </h2>
      <p className="text-center text-muted-foreground mb-8">
        {"كل لحظة معاكي بالدنيا و ما فيها 😔💗"}
      </p>
      <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
        {timeUnits.map((unit) => (
          <div
            key={unit.label}
            className="bg-card rounded-2xl p-6 shadow-lg border border-border min-w-[120px] hover:scale-105 transition-transform duration-300"
          >
            <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
              {unit.value}
            </div>
            <div className="text-muted-foreground text-sm">{unit.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
