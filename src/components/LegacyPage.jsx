import { useEffect, useState } from 'react'

const pageFiles = {
  services: '/services.html',
  profile: '/service-profile.html',
  contact: '/contact.html',
  login: '/login.html',
}

export default function LegacyPage({ page }) {
  const [markup, setMarkup] = useState(null)

  useEffect(() => {
    let cancelled = false
    const addedStyles = []
    const addedScripts = []
    const routeMap = {
      'index.html': '/',
      'services.html': '/services',
      'service-profile.html': '/service-profile',
      'booking.html': '/booking',
      'contact.html': '/contact',
      'login.html': '/login',
    }

    const keepNavigationInReact = (event) => {
      const link = event.target.closest('a[href]')
      if (!link) return
      const url = new URL(link.href, window.location.href)
      const file = url.pathname.split('/').pop()
      if (!routeMap[file]) return
      event.preventDefault()
      window.location.href = `${routeMap[file]}${url.search}${url.hash}`
    }

    document.addEventListener('click', keepNavigationInReact)

    async function loadPage() {
      const response = await fetch(pageFiles[page])
      const html = await response.text()
      const parsed = new DOMParser().parseFromString(html, 'text/html')
      if (cancelled) return

      document.documentElement.lang = parsed.documentElement.lang || 'ar'
      document.documentElement.dir = parsed.documentElement.dir || 'rtl'
      document.title = parsed.title

      const stylePromises = [...parsed.querySelectorAll('link[rel="stylesheet"]')].map((link) => new Promise((resolve) => {
        const stylesheet = document.createElement('link')
        stylesheet.rel = 'stylesheet'
        stylesheet.href = new URL(link.getAttribute('href'), window.location.href).href
        stylesheet.dataset.legacyPage = page
        stylesheet.onload = resolve
        stylesheet.onerror = resolve
        document.head.appendChild(stylesheet)
        addedStyles.push(stylesheet)
      }))

      const bodyChildren = [...parsed.body.children]
      const scripts = [...parsed.querySelectorAll('script')]
      bodyChildren.filter((element) => element.tagName !== 'SCRIPT').forEach((element) => {
        document.getElementById('legacy-page-root').appendChild(document.importNode(element, true))
      })
      setMarkup(true)
      await Promise.all(stylePromises)

      const loadedSources = new Set()
      const inlineScripts = new Set()
      for (const source of scripts) {
        const script = document.createElement('script')
        script.dataset.legacyPage = page
        if (source.src) {
          const url = new URL(source.getAttribute('src'), window.location.href).href
          if (loadedSources.has(url)) continue
          loadedSources.add(url)
          script.src = url
          script.async = false
          await new Promise((resolve) => {
            script.onload = resolve
            script.onerror = resolve
            document.body.appendChild(script)
          })
        } else {
          if (inlineScripts.has(source.textContent)) continue
          inlineScripts.add(source.textContent)
          script.textContent = source.textContent
          document.body.appendChild(script)
        }
        addedScripts.push(script)
      }

      // Legacy files register DOMContentLoaded handlers, but React mounts after it fired.
      document.dispatchEvent(new Event('DOMContentLoaded'))
    }

    loadPage()
    return () => {
      cancelled = true
      document.getElementById('legacy-page-root')?.replaceChildren()
      addedStyles.forEach((element) => element.remove())
      addedScripts.forEach((element) => element.remove())
      document.removeEventListener('click', keepNavigationInReact)
    }
  }, [page])

  return <div id="legacy-page-root" data-ready={markup ? 'true' : 'false'} />
}
