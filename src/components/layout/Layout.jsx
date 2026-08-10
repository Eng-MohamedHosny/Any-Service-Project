import { useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '@components/layout/Header'
import Footer from '@components/layout/Footer'
import MediaModal from '@components/modal/MediaModal'
import LegacyChatbot from '@components/LegacyChatbot'

export default function Layout({ children }) {
  const [modal, setModal] = useState({ isOpen: false, type: '', src: '' })

  const openModal = (type, src) => setModal({ isOpen: true, type, src })
  const closeModal = () => setModal({ isOpen: false, type: '', src: '' })

  // Provide modal context to children via a simple wrapper
  return (
    <div className="min-h-screen flex flex-col" dir="rtl" lang="ar">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <MediaModal {...modal} onClose={closeModal} />
      <LegacyChatbot />
    </div>
  )
}
