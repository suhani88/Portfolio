import { HorizontalScroll } from "@/components/horizontal-scroll"
import { Hero } from "@/components/sections/hero"
import { About } from "@/components/sections/about"
import { Work } from "@/components/sections/work"
import { Copywriting } from "@/components/sections/copywriting"
import { Music } from "@/components/sections/music"
import { Contact } from "@/components/sections/contact"

export default function Page() {
  return (
    <main className="relative bg-background text-foreground">
      <HorizontalScroll>
        <Hero />
        <About />
        <Work />
        <Copywriting />
        <Music />
        <Contact />
      </HorizontalScroll>
    </main>
  )
}
