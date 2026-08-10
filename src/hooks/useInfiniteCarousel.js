import { useEffect } from 'react'

export default function useInfiniteCarousel(trackRef, count, { interval, onIndexChange } = {}) {
  useEffect(() => {
    const track = trackRef.current
    if (!track) return undefined

    const cards = [...track.querySelectorAll('.service-card, .testimonial-card')]
    if (cards.length !== count * 3) return undefined

    const gap = Number.parseInt(window.getComputedStyle(track).gap, 10) || 24
    const scrollAmount = cards[count].offsetWidth + gap
    let isJumping = false
    let timer

    const centerCard = (card) => card.offsetLeft - track.clientWidth / 2 + card.offsetWidth / 2

    const updateSelected = () => {
      if (isJumping) return

      const trackRect = track.getBoundingClientRect()
      const center = trackRect.left + trackRect.width / 2
      let closestIndex = 0
      let closestDistance = Infinity

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect()
        const distance = Math.abs(center - (rect.left + rect.width / 2))
        if (distance < closestDistance) {
          closestDistance = distance
          closestIndex = index
        }
      })

      cards.forEach((card) => card.classList.remove('selected'))
      cards[closestIndex].classList.add('selected')

      let originalIndex = (closestIndex - count) % count
      if (originalIndex < 0) originalIndex += count
      onIndexChange?.(originalIndex)

      if (closestIndex <= 1 || closestIndex >= count * 2 + 1) {
        const targetIndex = closestIndex <= 1 ? closestIndex + count : closestIndex - count
        isJumping = true
        track.style.scrollBehavior = 'auto'
        track.style.scrollSnapType = 'none'
        if (track.classList.contains('slider-track')) {
          track.scrollLeft = centerCard(cards[targetIndex])
        } else {
          track.scrollLeft += cards[targetIndex].offsetLeft - cards[closestIndex].offsetLeft
        }
        void track.offsetWidth
        cards[targetIndex].classList.add('selected')
        cards[closestIndex].classList.remove('selected')
        track.style.scrollBehavior = 'smooth'
        track.style.scrollSnapType = 'x mandatory'
        window.setTimeout(() => { isJumping = false }, 50)
      }
    }

    const goTo = (index, behavior = 'smooth') => {
      const target = cards[index]
      if (target) track.scrollTo({ left: centerCard(target), behavior })
    }
    const goNext = () => {
      if (track.classList.contains('slider-track')) {
        const current = track.querySelector('.testimonial-card.selected')
        goTo(Math.min((current ? cards.indexOf(current) : count) + 1, cards.length - 1))
      } else {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' })
      }
    }
    const goPrev = () => {
      if (track.classList.contains('slider-track')) {
        const current = track.querySelector('.testimonial-card.selected')
        goTo(Math.max((current ? cards.indexOf(current) : count) - 1, 0))
      } else {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' })
      }
    }

    track.style.scrollBehavior = 'auto'
    track.style.scrollSnapType = 'none'
    track.scrollLeft = centerCard(cards[count])
    void track.offsetWidth
    track.style.scrollBehavior = 'smooth'
    track.style.scrollSnapType = 'x mandatory'
    updateSelected()

    const start = () => {
      if (!interval) return
      window.clearInterval(timer)
      timer = window.setInterval(goNext, interval)
    }
    const stop = () => window.clearInterval(timer)
    const onScroll = () => window.requestAnimationFrame(updateSelected)

    track.addEventListener('scroll', onScroll)
    track.addEventListener('mouseenter', stop)
    track.addEventListener('mouseleave', start)
    track.addEventListener('touchstart', stop, { passive: true })
    track.addEventListener('touchend', start)
    start()
    track.carouselControls = { goNext, goPrev, goTo }

    return () => {
      stop()
      track.removeEventListener('scroll', onScroll)
      track.removeEventListener('mouseenter', stop)
      track.removeEventListener('mouseleave', start)
      track.removeEventListener('touchstart', stop)
      track.removeEventListener('touchend', start)
      delete track.carouselControls
    }
  }, [trackRef, count, interval, onIndexChange])
}
