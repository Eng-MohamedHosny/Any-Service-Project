import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import '@styles/chatbot.css';

const responses = {
    greetings: ["وعليكم السلام! كيف يمكنني خدمتك اليوم؟", "أهلاً بك! يسعدني مساعدتك.", "مرحباً! كيف أقدر أساعدك؟"],
    booking: "يمكنك حجز خدمة بسهولة من خلال تصفح الخدمات في الصفحة الرئيسية أو صفحة 'الخدمات'، ثم الضغط على 'اطلب الخدمة الآن' واتباع خطوات الحجز البسيطة.",
    payment: "نوفر طرق دفع متعددة لراحتك: الدفع نقداً بعد الانتهاء من الخدمة، المحافظ الإلكترونية (فودافون كاش، اتصالات كاش، انستاباي)، أو البطاقات البنكية.",
    warranty: "نعم! جميع خدماتنا تأتي مع ضمان يصل إلى 30 يوماً. إذا واجهت أي مشكلة بعد تنفيذ الخدمة، سنقوم بمعالجتها مجاناً.",
    prices: "تختلف الأسعار بناءً على نوع الخدمة وحجم العمل. يمكنك رؤية السعر المبدئي لكل خدمة عند الدخول لتفاصيلها، وسيتم تأكيد السعر النهائي معك قبل التنفيذ.",
    default: "عذراً، لم أفهم سؤالك بشكل كامل. هل يمكنك توضيح استفسارك أو الاختيار من الأسئلة الشائعة؟"
};

function processMessage(msg) {
    const lowerMsg = msg.toLowerCase();
    if (lowerMsg.includes("سلام") || lowerMsg.includes("مرحبا") || lowerMsg.includes("اهلا") || lowerMsg.includes("hi") || lowerMsg.includes("hello")) {
        return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
    }
    if (lowerMsg.includes("حجز") || lowerMsg.includes("احجز") || lowerMsg.includes("طلب")) {
        return responses.booking;
    }
    if (lowerMsg.includes("دفع") || lowerMsg.includes("فيزا") || lowerMsg.includes("كاش") || lowerMsg.includes("فلوس") || lowerMsg.includes("طرق")) {
        return responses.payment;
    }
    if (lowerMsg.includes("ضمان") || lowerMsg.includes("مشكلة") || lowerMsg.includes("عطل")) {
        return responses.warranty;
    }
    if (lowerMsg.includes("سعر") || lowerMsg.includes("بكام") || lowerMsg.includes("اسعار") || lowerMsg.includes("تكلفة")) {
        return responses.prices;
    }
    return responses.default;
}

export default function Chatbot() {
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { text: 'السلام عليكم! أهلاً بك في منصة "أي خدمة". كيف يمكنني مساعدتك اليوم؟', sender: 'bot', isInitial: true }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [showQuickReplies, setShowQuickReplies] = useState(true);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping, isOpen]);

    const handleSend = (text) => {
        if (!text.trim() || isTyping) return;
        
        setMessages(prev => [...prev, { text, sender: 'user' }]);
        setInputValue('');
        setIsTyping(true);
        setShowQuickReplies(false);

        setTimeout(() => {
            const reply = processMessage(text);
            setMessages(prev => [...prev, { text: reply, sender: 'bot' }]);
            setIsTyping(false);
        }, 1000 + Math.random() * 1000);
    };

    if (location.pathname === '/login') return null;

    const isServiceProfile = location.pathname === '/service-profile' || location.pathname === '/service-profile.html';

    return (
        <div className={`fixed right-[16px] z-[10000] sm:right-[24px] transition-all duration-300 ${isServiceProfile ? 'bottom-[90px] md:bottom-[120px]' : 'bottom-[16px] sm:bottom-[24px]'}`} dir="rtl">
            <div className={`absolute bottom-[100px] right-0 flex w-[350px] flex-col overflow-hidden rounded-[20px] bg-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-all duration-300 origin-bottom-right max-w-[calc(100vw-32px)] sm:w-[350px] ${isOpen ? 'visible translate-y-0 opacity-100 scale-100' : 'invisible translate-y-[20px] opacity-0 scale-95'}`}>
                <div className="relative flex items-center gap-[15px] bg-[#156e57] p-[20px] text-white">
                    <img src="/images/chatbot-image-green-2.png" alt="Bot" className="h-[45px] w-[45px] rounded-full border-2 border-white/20 bg-white object-contain shadow-sm" />
                    <div className="flex flex-col">
                        <span className="text-[1.6rem] font-bold tracking-wide">أي خدمة بوت</span>
                        <span className="flex items-center gap-[5px] text-[1.2rem] opacity-90"><span className="h-[8px] w-[8px] rounded-full bg-[#10b981] shadow-[0_0_0_2px_rgba(16,185,129,0.2)]" />متصل الآن</span>
                    </div>
                    <button className="absolute left-[20px] top-[20px] flex h-[30px] w-[30px] cursor-pointer items-center justify-center rounded-full border-none bg-white/10 text-white transition-colors duration-200 hover:bg-white/20" onClick={() => setIsOpen(false)} aria-label="إغلاق">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div className="relative flex h-[380px] flex-col gap-[15px] overflow-y-auto bg-[#f8f9fa] p-[20px] scrollbar-thin scrollbar-thumb-black/10 scrollbar-track-transparent">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex w-full ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            {msg.sender === 'bot' && (
                                <img src="/images/chatbot-image-green-2.png" alt="Bot" className="mr-[10px] mt-[10px] h-[30px] w-[30px] shrink-0 rounded-full border border-[#e2e8f0] bg-white object-contain p-[2px]" />
                            )}
                            <div className={`relative max-w-[80%] break-words rounded-[16px] px-[16px] py-[12px] text-[1.4rem] leading-[1.5] shadow-sm ${msg.sender === 'user' ? 'rounded-tl-none bg-[#156e57] text-white' : 'rounded-tr-none bg-white text-[#333] border border-[#eef0f2]'} animate-message-in`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    
                    {isTyping && (
                        <div className="flex w-full justify-start">
                            <img src="/images/chatbot-image-green-2.png" alt="Bot" className="mr-[10px] mt-[10px] h-[30px] w-[30px] shrink-0 rounded-full border border-[#e2e8f0] bg-white object-contain p-[2px]" />
                            <div className="relative max-w-[80%] rounded-[16px] rounded-tr-none border border-[#eef0f2] bg-white px-[16px] py-[12px] shadow-sm animate-message-in">
                                <div className="flex items-center gap-[4px] px-[4px] py-[8px]">
                                    <div className="h-[6px] w-[6px] animate-[typing_1.4s_infinite_ease-in-out_0.2s] rounded-full bg-[#156e57]/60" />
                                    <div className="h-[6px] w-[6px] animate-[typing_1.4s_infinite_ease-in-out_0.4s] rounded-full bg-[#156e57]/60" />
                                    <div className="h-[6px] w-[6px] animate-[typing_1.4s_infinite_ease-in-out_0.6s] rounded-full bg-[#156e57]/60" />
                                </div>
                            </div>
                        </div>
                    )}
                    
                    <div ref={messagesEndRef} />
                </div>

                {showQuickReplies && !isTyping && (
                    <div className="flex flex-wrap gap-[8px] bg-[#f8f9fa] px-[20px] pb-[15px]">
                        {["كيف أحجز خدمة؟", "طرق الدفع", "هل يوجد ضمان؟"].map((text, idx) => (
                            <button 
                                key={idx}
                                onClick={() => handleSend(text)}
                                className="cursor-pointer whitespace-nowrap rounded-[20px] border border-[#156e57] bg-white px-[14px] py-[6px] text-[1.2rem] text-[#156e57] transition-all duration-200 hover:bg-[#156e57] hover:text-white"
                            >
                                {text}
                            </button>
                        ))}
                    </div>
                )}

                <div className="flex items-center gap-[10px] border-t border-[#eef0f2] bg-white p-[15px]">
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend(inputValue)}
                        placeholder="اكتب رسالتك هنا..." 
                        className="flex-1 rounded-[12px] border border-[#dee2e6] bg-[#f8f9fa] px-[15px] py-[12px] text-[1.4rem] outline-none transition-all duration-300 focus:border-[#156e57] focus:bg-white focus:shadow-[0_0_0_3px_rgba(21,110,87,0.1)]"
                        autoComplete="off" 
                    />
                    <button 
                        onClick={() => handleSend(inputValue)} 
                        disabled={isTyping} 
                        className="flex h-[40px] w-[40px] shrink-0 cursor-pointer items-center justify-center rounded-full border-none bg-[#156e57] text-white transition-all duration-200 hover:scale-105 hover:bg-[#115744] disabled:cursor-not-allowed disabled:bg-slate-400 disabled:transform-none"
                        aria-label="إرسال"
                    >
                        <svg className="-scale-x-100" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </div>
            </div>

            <button 
                className="flex h-[90px] w-[90px] cursor-pointer items-center justify-center border-none bg-transparent p-0 outline-none transition-transform duration-300 hover:scale-[1.08]" 
                onClick={() => setIsOpen(!isOpen)} 
                aria-label="فتح المحادثة"
            >
                <img src="/images/chatbot-image-green-2.png" alt="Chat" className={`h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] ${isOpen ? 'hidden' : 'block'}`} />
                <svg className={`h-[40px] w-[40px] rounded-full bg-white p-[8px] text-red-500 shadow-[0_4px_12px_rgba(0,0,0,0.15)] ${isOpen ? 'block' : 'hidden'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    );
}
