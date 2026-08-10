import { useEffect, useState } from 'react'

const quickReplies = ['كيف أحجز خدمة؟', 'ما هي طرق الدفع؟', 'هل يوجد ضمان؟']
const responses = {
  booking: 'يمكنك حجز خدمة بسهولة من خلال تصفح الخدمات ثم الضغط على احجز الآن واتباع خطوات الحجز.',
  payment: 'نوفر الدفع نقداً بعد الخدمة، المحافظ الإلكترونية، إنستاباي، والبطاقات البنكية.',
  warranty: 'نعم، جميع خدماتنا تأتي مع ضمان يصل إلى 30 يوماً، ونعالج أي مشكلة مجاناً خلال الضمان.',
  default: 'عذراً، لم أفهم سؤالك بشكل كامل. اختر من الأسئلة الشائعة أو وضّح استفسارك.',
}

function replyFor(message) {
  const text = message.toLowerCase()
  if (text.includes('حجز') || text.includes('احجز') || text.includes('طلب')) return responses.booking
  if (text.includes('دفع') || text.includes('فيزا') || text.includes('كاش') || text.includes('طرق')) return responses.payment
  if (text.includes('ضمان') || text.includes('مشكلة') || text.includes('عطل')) return responses.warranty
  return responses.default
}

export default function LegacyChatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([{ sender: 'bot', text: 'السلام عليكم! أهلاً بك في منصة "أي خدمة". كيف يمكنني مساعدتك اليوم؟', quick: true }])

  useEffect(() => () => setTyping(false), [])

  const send = (value) => {
    const text = value.trim()
    if (!text || typing) return
    setInput('')
    setMessages((items) => [...items.map((item) => ({ ...item, quick: false })), { sender: 'user', text }])
    setTyping(true)
    window.setTimeout(() => {
      setMessages((items) => [...items, { sender: 'bot', text: replyFor(text) }])
      setTyping(false)
    }, 1000)
  }

  return <div id="chatbot-container">
    <div className={`chatbot-window ${open ? 'show' : ''}`}>
      <div className="chatbot-header"><div className="avatar"><img src="/images/chatbot-image-green-2.png" alt="مساعد أي خدمة" /></div><div className="chatbot-header-info"><h4>مساعد "أي خدمة"</h4><p>متصل الآن</p></div></div>
      <div className="chatbot-messages">{messages.map((message, index) => <div className={`chat-message ${message.sender}`} key={`${index}-${message.text}`}><div className="message-bubble">{message.text}</div>{message.quick && <div className="quick-replies">{quickReplies.map((quick) => <button key={quick} className="quick-reply-btn" onClick={() => send(quick)}>{quick}</button>)}</div>}</div>)}{typing && <div className="typing-indicator"><i className="typing-dot" /><i className="typing-dot" /><i className="typing-dot" /></div>}</div>
      <form className="chatbot-input" onSubmit={(event) => { event.preventDefault(); send(input) }}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="اكتب رسالتك هنا..." autoComplete="off" /><button type="submit" aria-label="إرسال" disabled={typing}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg></button></form>
    </div>
    <button className={`chatbot-toggle ${open ? 'active' : ''}`} onClick={() => setOpen((value) => !value)} aria-label={open ? 'إغلاق المحادثة' : 'فتح المحادثة'}><img src="/images/chatbot-image-green-2.png" alt="محادثة" className="chat-icon" /><svg className="close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg></button>
  </div>
}
