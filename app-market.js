// app-market.js - ملف التحكم المخصص للبقالات والسوبرماركت
const LICENSE_KEY = "OMAR-AXIS-2026-XYZ"; 
const WHATSAPP_NUMBER = "967777777777"; // رقم البقالة

const businessData = {
    name: "سوبرماركت البركة الذكي",
    type: "market",
    hours: "يومياً من 6 صباحاً حتى 12 منتصف الليل",
    welcomeText: "مرحباً بك في سوبرماركت البركة! اكتب أسماء المواد الغذائية أو الطلبات التي تحتاجها لتجهيز طلبيتك وتوصيلها فوراً. 🛒",
    items: [
        { name: "حليب", price: "400 ريال", category: "ألبان", status: "متوفر", extraInfo: "حليب طازج صحي" },
        { name: "أرز", price: "3500 ريال", category: "مواد غذائية", status: "متوفر", extraInfo: "كيس وزن 5 كيلو" },
        { name: "سكر", price: "800 ريال", category: "مواد غذائية", status: "نفذت الكمية", extraInfo: "وزن 1 كيلو" }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById('botName')) document.getElementById('botName').innerText = businessData.name;
    if (document.getElementById('welcomeMessage')) document.getElementById('welcomeMessage').innerText = businessData.welcomeText;
});

async function getAIResponse(userMessage) {
    if (LICENSE_KEY !== "OMAR-AXIS-2026-XYZ") return;
    const messageLower = userMessage.toLowerCase().trim();

    if (messageLower.includes("توصيل") || messageLower.includes("مواعيد") || messageLower.includes("تفتحوا")) {
        appendMessage(`أوقات العمل والتوصيل في ${businessData.name} هي: ${businessData.hours}`, 'bot');
        return;
    }

    let foundItems = [];
    for (let item of businessData.items) {
        if (messageLower.includes(item.name.toLowerCase()) || (item.extraInfo && messageLower.includes(item.extraInfo.toLowerCase()))) {
            foundItems.push(item);
        }
    }

    if (foundItems.length > 0) {
        foundItems.forEach(item => {
            if (item.status === "متوفر") {
                const whatsappText = encodeURIComponent(`مرحباً ${businessData.name}، أود طلب توصيل سلعة: (${item.name}) بسعر ${item.price} إلى منزلي.`);
                const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappText}`;
                const responseHtml = `
                    <div style="margin-bottom: 5px;">
                        <strong>🛒 ${item.name}</strong><br>
                        💰 السعر: ${item.price}<br>
                        💡 التفاصيل: ${item.extraInfo}<br>
                        ✅ الحالة: ${item.status}
                    </div>
                    <a href="${whatsappUrl}" target="_blank" class="whatsapp-btn" style="background-color: #25D366; display: inline-flex; align-items: center; gap: 8px; color: white; padding: 8px 15px; border-radius: 20px; text-decoration: none; font-size: 13px; font-weight: bold; margin-top: 5px;">
                         طلب السلعة عبر الواتساب 💬
                    </a>
                `;
                appendHtmlMessage(responseHtml, 'bot');
            } else {
                appendMessage(`السلعة (${item.name}) سعرها ${item.price} ولكنها للأسف نفذت من الرفوف حالياً.`, 'bot');
            }
        });
        return;
    }

    appendMessage(`بخصوص استفسارك عن "${userMessage}"، تم رصد طلبك وسنقوم بالرد على توفره في السوبرماركت فوراً!`, 'bot');
}
