import { useEffect, useRef, useState, type PropsWithChildren } from "react"

type RevealProps = PropsWithChildren<{
  className?: string
  delay?: "none" | "short" | "medium"
}>

export const Reveal = ({
  children,
  className = "",
  delay = "none",
}: RevealProps) => {
  const elementRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (reducedMotion.matches || !("IntersectionObserver" in window)) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setVisible(true)
        observer.unobserve(entry.target)
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px" },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={elementRef}
      className={`reveal-on-scroll ${visible ? "is-revealed" : ""} reveal-delay-${delay} ${className}`}
    >
      {children}
    </div>
  )
}
