// app.js - المساعد الذكي الداعم للمساعد الصوتي وسلة وحاسبة الميزانية التلقائية

const LICENSE_KEY = "OMAR-AXIS-2026-XYZ";
const WHATSAPP_NUMBER = "967777777777"; // رقم صاحب المتجر التلقائي

const businessData = {
    name: "سوبرماركت البركة الذكي",
    hours: "يومياً من 6 صباحاً حتى 12 منتصف الليل",
    items: [
        { id: 1, name: "حليب", price: 400, category: "ألبان", extraInfo: "حليب طازج صحي" },
        { id: 2, name: "أرز بسمتي", price: 3500, category: "مواد غذائية", extraInfo: "كيس وزن 5 كيلو" },
        { id: 3, name: "سكر", price: 800, category: "مواد غذائية", extraInfo: "وزن 1 كيلو" },
        { id: 4, name: "بندول", price: 500, category: "صحة", extraInfo: "مسكن آلام سريع" }
    ]
};

// سلة المشتريات المحلية للزبون لحساب الميزانية وتعديلها
let userCart = [];

function calculateTotal() {
    let total = userCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (typeof updateCartUI === 'function') {
        updateCartUI(total);
    }
    return total;
}

function addToCart(itemId) {
    const product = businessData.items.find(i => i.id === itemId);
    if (!product) return;

    const cartItem = userCart.find(i => i.id === itemId);
    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        userCart.push({ ...product, quantity: 1 });
    }

    const currentTotal = calculateTotal();
    
    let replyHtml = `
        <span style="color: #2ecc71;">✅ تم إضافة (${product.name}) إلى سلتك بنجاح.</span><br>
        💰 السعر الحالي في السلة: <strong>${currentTotal} ريال</strong><br><br>
        <button onclick="showCartSummary()" style="background-color: #ff9f43; color:white; border:none; padding:6px 12px; border-radius:15px; cursor:pointer; font-weight:bold; font-size:12px;">🧮 عرض الميزانية وتعديل الطلب</button>
    `;
    appendHtmlMessage(replyHtml, 'bot');
}

function removeFromCart(itemId) {
    const itemIndex = userCart.findIndex(i => i.id === itemId);
    if (itemIndex > -1) {
        userCart.splice(itemIndex, 1);
    }
    calculateTotal();
    showCartSummary(); // إعادة عرض السلة المحدثة فوراً بعد الحذف لتجنب الإحراج
}

function showCartSummary() {
    if (userCart.length === 0) {
        appendMessage("سلتك فارغة حالياً. اكتب أو انطق اسم المنتجات لإضافتها!", 'bot');
        return;
    }

    let total = calculateTotal();
    let cartHtml = `<div style="background-color: #f8f9fa; padding: 10px; border-radius: 10px; border-right: 4px solid #ff9f43;">`;
    cartHtml += `<strong>📋 ميزانية طلبك الحالي وتعديله:</strong><br><hr style="margin:5px 0; border:0; border-top:1px solid #ddd;">`;

    userCart.forEach(item => {
        cartHtml += `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 13px;">
                <span>• ${item.name} (${item.quantity}×) - ${item.price * item.quantity} ريال</span>
                <button onclick="removeFromCart(${item.id})" style="background-color: #ea4335; color: white; border: none; padding: 2px 8px; border-radius: 5px; cursor: pointer; font-size: 11px;">حذف ❌</button>
            </div>
        `;
    });

    // إنشاء رابط الواتساب النهائي المجمع للفاتورة كاملة
    let textSummary = `مرحباً ${businessData.name}، أود شراء الطلبية التالية:\n`;
    userCart.forEach(item => { textSummary += `- ${item.name} (الكمية: ${item.quantity})\n`; });
    textSummary += `إجمالي الفاتورة الصافية: ${total} ريال.`;
    
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textSummary)}`;

    cartHtml += `
        <hr style="margin:5px 0; border:0; border-top:1px solid #ddd;">
        <div style="font-weight: bold; margin-bottom: 8px; color: #1e3c72;">💰 الإجمالي الكلي: ${total} ريال</div>
        <a href="${whatsappUrl}" target="_blank" style="background-color: #25D366; display: block; text-align: center; color: white; padding: 10px; border-radius: 20px; text-decoration: none; font-size: 14px; font-weight: bold;">
            🚀 إرسال الطلبية الصافية عبر الواتساب
        </a>
    </div>`;

    appendHtmlMessage(cartHtml, 'bot');
}

async function getAIResponse(userMessage) {
    if (LICENSE_KEY !== "OMAR-AXIS-2026-XYZ") return;
    const messageLower = userMessage.toLowerCase().trim();

    if (messageLower.includes("دوام") || messageLower.includes("وقت") || messageLower.includes("تفتحوا") || messageLower.includes("مواعيد")) {
        appendMessage(`أوقات العمل في ${businessData.name} هي: ${businessData.hours}`, 'bot');
        return;
    }

    if (messageLower.includes("سلة") || messageLower.includes("حساب") || messageLower.includes("فاتورة") || messageLower.includes("الميزانية")) {
        showCartSummary();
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
            const responseHtml = `
                <div style="margin-bottom: 5px;">
                    <strong>✨ ${item.name}</strong><br>
                    💰 السعر: ${item.price} ريال<br>
                    💡 التفاصيل: ${item.extraInfo}
                </div>
                <button onclick="addToCart(${item.id})" style="background-color: #2a5298; color: white; border: none; padding: 8px 15px; border-radius: 20px; cursor: pointer; font-size: 13px; font-weight: bold; margin-top: 5px; display: inline-flex; align-items: center; gap: 5px;">
                     إضافة إلى سلة المشتريات 🛒
                </button>
            `;
            appendHtmlMessage(responseHtml, 'bot');
        });
        return;
    }

    appendMessage(`بخصوص استفسارك عن "${userMessage}"، تم رصد طلبك وسيقوم موظف الخدمة بمساعدتك فوراً! يمكنك كتابة "سلة" في أي وقت لمراجعة ميزانيتك الحالية.`, 'bot');
}
