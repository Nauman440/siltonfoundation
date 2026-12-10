'use client'

import { useCallback, useEffect, useState } from 'react'

export type Slide = { src: string; alt: string }

export function HeroSlider({ slides, interval = 5000 }: { slides: Slide[]; interval?: number }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = slides.length

  const go = useCallback((i: number) => setIndex(((i % count) + count) % count), [count])

  useEffect(() => {
    if (paused || count < 2) return
    const t = setTimeout(() => go(index + 1), interval)
    return () => clearTimeout(t)
  }, [index, paused, count, interval, go])

  if (!count) return null

  return (
    <div
      className="hero-slider"
      role="region"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, i) => (
        <div
          key={s.src}
          className={`hero-slider__slide${i === index ? ' is-active' : ''}`}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} of ${count}`}
          aria-hidden={i !== index}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.src} alt={s.alt} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} />
        </div>
      ))}
      {count > 1 ? (
        <>
          <div className="hero-slider__dots">
            {slides.map((s, i) => (
              <button
                key={s.src}
                type="button"
                className={i === index ? 'is-active' : undefined}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                onClick={() => go(i)}
              />
            ))}
          </div>
          <div className="hero-slider__arrows">
            <button type="button" aria-label="Previous slide" onClick={() => go(index - 1)}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M12.5 4.5 7 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
            <button type="button" aria-label="Next slide" onClick={() => go(index + 1)}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M7.5 4.5 13 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
          </div>
        </>
      ) : null}
    </div>
  )
}
