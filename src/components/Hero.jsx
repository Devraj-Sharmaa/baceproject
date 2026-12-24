import { FiChevronRight, FiShield } from 'react-icons/fi'
import heroVideo from '../assets/HeroSection.mp4'

function Hero() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <main className="relative flex flex-1 flex-col justify-between lg:min-h-[max(640px,48vw)]">
      <section className="relative z-10 mx-auto w-full max-w-5xl shrink-0 px-4 pt-7 text-center">
        <h1 className="font-hand text-3xl leading-[1.15] text-balance sm:text-4xl lg:text-[44px]">
          ISKCON BACE Delhi: a spiritual home for
          <br className="hidden lg:block" /> students and young professionals
        </h1>

        <p className="mx-auto mt-3 max-w-3xl text-[15px] leading-6">
          Live with friends who share your values, study the Bhagavad Gita and learn to serve. The
          Bhaktivedanta Academy for Culture and Education (BACE) has been a home for youth in Delhi
          since 2004.
        </p>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="mx-auto mt-5 flex max-w-[540px] items-center gap-2 rounded-full bg-white p-1.5 shadow-xl shadow-ink/10"
        >
          <input
            type="text"
            aria-label="Your message"
            placeholder="Hare Krishna Hare Krishna Krishna Krishna Hare Hare"
            className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-none placeholder:text-ink/50"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-linear-to-r from-[#f5cf86] to-gold-deep px-6 py-2.5 text-sm font-medium whitespace-nowrap uppercase transition hover:brightness-105"
          >
            Visit a Centre
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm">
          <a href="#" className="flex items-center gap-1 font-semibold hover:underline">
            See the hostel <FiChevronRight aria-hidden="true" />
          </a>
          <span className="h-4 w-px bg-ink/25" aria-hidden="true" />
          <a href="tel:+919266877256" className="flex items-center gap-2 hover:underline">
            <FiShield aria-hidden="true" /> Call +91 92668 77256
          </a>
        </div>
      </section>

      <video
        src={heroVideo}
        autoPlay={!reduceMotion}
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        className="mt-6 h-64 w-full object-cover [mask-image:linear-gradient(to_bottom,transparent,black_35%)] sm:h-96 lg:absolute lg:inset-0 lg:mt-0 lg:h-full lg:object-bottom"
      />
    </main>
  )
}

export default Hero
