document.addEventListener("DOMContentLoaded", () => {
    // 1. Inject Chatbot HTML
    const chatbotHTML = `
        <div id="chatbot-container">
            <!-- Chat Window -->
            <div class="chatbot-window" id="chatbot-window">
                <!-- Header -->
                <div class="chatbot-header">
                    <div class="avatar">
                        <img src="images/chatbot-image-green-2.png" alt="Bot Avatar" onerror="this.src='https://placehold.co/40x40/17694a/FFF?text=Bot'">
                    </div>
                    <div class="chatbot-header-info">
                        <h4>مساعد "أي خدمة"</h4>
                        <p>متصل الآن</p>
                    </div>
                </div>

                <!-- Messages -->
                <div class="chatbot-messages" id="chatbot-messages">
                    <!-- Initial Welcome Message -->
                    <div class="chat-message bot">
                        <div class="message-bubble">
                            السلام عليكم! أهلاً بك في منصة "أي خدمة". كيف يمكنني مساعدتك اليوم؟
                        </div>
                        <div class="quick-replies">
                            <button class="quick-reply-btn" onclick="chatbotSendMessage('كيف أحجز خدمة؟')">كيف أحجز خدمة؟</button>
                            <button class="quick-reply-btn" onclick="chatbotSendMessage('ما هي طرق الدفع؟')">ما هي طرق الدفع؟</button>
                            <button class="quick-reply-btn" onclick="chatbotSendMessage('هل يوجد ضمان؟')">هل يوجد ضمان؟</button>
                        </div>
                    </div>
                </div>

                <!-- Input Area -->
                <div class="chatbot-input">
                    <input type="text" id="chatbot-input-field" placeholder="اكتب رسالتك هنا..." autocomplete="off">
                    <button id="chatbot-send-btn" aria-label="إرسال">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </div>
            </div>

            <!-- Floating Toggle Button -->
            <button class="chatbot-toggle" id="chatbot-toggle" aria-label="فتح المحادثة">
                <!-- Chat Icon Image -->
                <img src="images/chatbot-image-green-2.png" alt="Chat" class="chat-icon">
                <!-- Close Icon -->
                <svg class="close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
            </button>
        </div>
    `;

    document.body.insertAdjacentHTML("beforeend", chatbotHTML);

    // 2. DOM Elements
    const container = document.getElementById("chatbot-container");
    const toggleBtn = document.getElementById("chatbot-toggle");
    const chatWindow = document.getElementById("chatbot-window");
    const messagesArea = document.getElementById("chatbot-messages");
    const inputField = document.getElementById("chatbot-input-field");
    const sendBtn = document.getElementById("chatbot-send-btn");

    let isChatOpen = false;
    let isTyping = false;

    // 3. Toggle Logic
    toggleBtn.addEventListener("click", () => {
        isChatOpen = !isChatOpen;
        if (isChatOpen) {
            chatWindow.classList.add("show");
            toggleBtn.classList.add("active");
            inputField.focus();
        } else {
            chatWindow.classList.remove("show");
            toggleBtn.classList.remove("active");
        }
    });

    // 4. Message Handling Logic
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
        
        // Match Greetings
        if (lowerMsg.includes("سلام") || lowerMsg.includes("مرحبا") || lowerMsg.includes("اهلا") || lowerMsg.includes("hi") || lowerMsg.includes("hello")) {
            return responses.greetings[Math.floor(Math.random() * responses.greetings.length)];
        }
        // Match Booking
        if (lowerMsg.includes("حجز") || lowerMsg.includes("احجز") || lowerMsg.includes("طلب")) {
            return responses.booking;
        }
        // Match Payment
        if (lowerMsg.includes("دفع") || lowerMsg.includes("فيزا") || lowerMsg.includes("كاش") || lowerMsg.includes("فلوس") || lowerMsg.includes("طرق")) {
            return responses.payment;
        }
        // Match Warranty
        if (lowerMsg.includes("ضمان") || lowerMsg.includes("مشكلة") || lowerMsg.includes("عطل")) {
            return responses.warranty;
        }
        // Match Pricing
        if (lowerMsg.includes("سعر") || lowerMsg.includes("بكام") || lowerMsg.includes("اسعار") || lowerMsg.includes("تكلفة")) {
            return responses.prices;
        }

        return responses.default;
    }

    function scrollToBottom() {
        messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    function appendMessage(text, sender) {
        const msgDiv = document.createElement("div");
        msgDiv.className = `chat-message ${sender}`;
        msgDiv.innerHTML = `<div class="message-bubble">${text}</div>`;
        messagesArea.appendChild(msgDiv);
        scrollToBottom();
    }

    function showTypingIndicator() {
        const typingDiv = document.createElement("div");
        typingDiv.className = "typing-indicator";
        typingDiv.id = "bot-typing";
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        messagesArea.appendChild(typingDiv);
        scrollToBottom();
    }

    function removeTypingIndicator() {
        const typingDiv = document.getElementById("bot-typing");
        if (typingDiv) {
            typingDiv.remove();
        }
    }

    // Expose send function to global scope for quick reply buttons
    window.chatbotSendMessage = function(text) {
        if (isTyping) return;
        
        // 1. Add user message
        appendMessage(text, "user");
        inputField.value = "";
        isTyping = true;
        sendBtn.disabled = true;

        // 2. Remove quick replies from DOM (optional, keeps UI clean)
        const oldQuickReplies = messagesArea.querySelectorAll('.quick-replies');
        oldQuickReplies.forEach(qr => qr.remove());

        // 3. Show typing indicator
        showTypingIndicator();

        // 4. Process and reply after a delay
        setTimeout(() => {
            removeTypingIndicator();
            const reply = processMessage(text);
            appendMessage(reply, "bot");
            isTyping = false;
            sendBtn.disabled = false;
        }, 1000 + Math.random() * 1000); // 1-2 seconds delay
    };

    // 5. Event Listeners for Input
    sendBtn.addEventListener("click", () => {
        const msg = inputField.value.trim();
        if (msg) {
            chatbotSendMessage(msg);
        }
    });

    inputField.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const msg = inputField.value.trim();
            if (msg) {
                chatbotSendMessage(msg);
            }
        }
    });
});
