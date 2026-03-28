import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { useRef } from "react"

const Loader = ({ scale = 1 }: { scale?: number }) => {
  const ref = useRef<HTMLDivElement>(null!)

  useGSAP(() => {
    gsap.defaults({
      duration: 0.3
    })
    const newScale = 1.3
    const tl = gsap.timeline({ repeat: -1, paused: true })

    tl.add(gsap.to(
      ref.current.querySelector(".first"),
      {scale: 1, backgroundColor: "#525252"}
    )).add(gsap.to(
      ref.current.querySelector(".second"),
      {scale: newScale, backgroundColor: "white"}
    ), "<").add(gsap.to(
      ref.current.querySelector(".second"),
      {scale: 1, backgroundColor: "#525252"}
    )).add(gsap.to(
      ref.current.querySelector(".third"),
      {scale: newScale, backgroundColor: "white"}
    ), "<").add(gsap.to(
      ref.current.querySelector(".third"),
      {scale: 1, backgroundColor: "#525252"}
    )).add(gsap.to(
      ref.current.querySelector(".first"),
      {scale: newScale, backgroundColor: "white"}
    ), "<")

    gsap.to(
      ref.current.querySelector(".first"),
      {scale: newScale, backgroundColor: "white"}
    ).then(() => tl.play())
  }, {
    scope: ref
  })

  return (
    <div ref={ref} className="flex gap-2.5 justify-center items-center" style={{ scale }}>
      <div className="first w-5 h-5 rounded-full bg-neutral-600"></div>
      <div className="second w-5 h-5 rounded-full bg-neutral-600"></div>
      <div className="third w-5 h-5 rounded-full bg-neutral-600"></div>
    </div>
  )
}

export default Loader
