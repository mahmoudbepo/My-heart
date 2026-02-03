"use client"

import { useEffect, useState } from "react"

export function LoveLetter() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="py-16 px-4">
      <div
        className={`max-w-2xl mx-auto bg-card rounded-3xl p-8 md:p-12 shadow-xl border border-border transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="flex justify-center mb-6">
          <svg
            className="w-12 h-12 text-primary animate-pulse"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>
        <h2 className="text-2xl md:text-3xl font-serif text-center mb-6 text-foreground">
          الى هاجر حبيبت قلب حودا 😋💞
        </h2>
        <div className="space-y-4 text-muted-foreground leading-relaxed text-center">
          <p>
           كل يوم بيعدي علينا و احنا مع بعض حبي ليكي بيزيد انتي خليتيني من كتر حنيتك عليا اقعد بليل مع نفسي و ادعي انك تكوني ليا و ان شاء الله هيحصل يروحقلبي ، عايز اقولك اني بحبك اوياوياوي يهجورتي🥺💘
          </p>
          <p>
            
          </p>
          <p>
            انتي بقيتي اغلى حاجه ف حياتي والله يهاجر يمكن م بعرف ابين ده ليكي بس وربنا انتي اجمل حد دخل حياتي حرفيا احن و اطيب حد دخل حياتي مليتي عليا حياتي ينور عيني ،عموما والله كل الكلام ده برضو م هيوصف حبي ليكي 😻💋
          </p>
          <p className="text-primary font-serif text-xl pt-4">
           بحبك و ان شاء الله نفضل سوا لأخر العمر ...
           "💋حبيبك حودا"
          </p>
        </div>
        <div className="flex justify-center mt-8">
          <div className="flex gap-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-6 h-6 text-primary animate-pulse"
                style={{ animationDelay: `${i * 0.2}s` }}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
