async function getAIResponse(userMessage) {
    if (LICENSE_KEY !== "OMAR-AXIS-2026-XYZ") return;
    // تحويل النص إلى حروف صغيرة وإزالة المسافات الزائدة
    const messageLower = userMessage.toLowerCase().trim();

    // 1. الرد على مواعيد الدوام
    if (messageLower.includes("دوام") || messageLower.includes("وقت") || messageLower.includes("تفتحوا") || messageLower.includes("مواعيد")) {
        appendMessage(`أوقات العمل في ${businessData.name} هي: ${businessData.hours}`, 'bot');
        return;
    }

    // 2. الرد على استعراض السلة والميزانية
    if (messageLower.includes("سلة") || messageLower.includes("حساب") || messageLower.includes("فاتورة") || messageLower.includes("الميزانية")) {
        showCartSummary();
        return;
    }

    // 3. محرك البحث المطور: تفكيك الجملة والبحث عن المنتجات حتى لو كانت مدمجة (مثل: حليب وسكر)
    let foundItems = [];
    
    businessData.items.forEach(item => {
        const itemName = item.name.toLowerCase();
        // فحص ما إذا كانت الجملة الصوتية تحتوي على اسم المنتج بالكامل
        if (messageLower.includes(itemName)) {
            foundItems.push(item);
        }
    });

    // إذا عثر على منتج واحد أو أكثر في الجملة المنطوقة
    if (foundItems.length > 0) {
        appendMessage("📋 إليك المنتجات التي عثرت عليها بناءً على طلبك الإستماع الصوتي:", 'bot');
        
        foundItems.forEach(item => {
            const responseHtml = `
                <div style="background-color: #ffffff; padding: 12px; border-radius: 12px; box-shadow: 0 2px 4px rgba(0,0,0,0.05); margin-top: 8px; border-right: 4px solid #2a5298;">
                    <strong>✨ ${item.name}</strong><br>
                    💰 السعر: ${item.price} ريال<br>
                    💡 التفاصيل: ${item.extraInfo}<br>
                    <button onclick="addToCart(${item.id})" style="background-color: #2a5298; color: white; border: none; padding: 6px 12px; border-radius: 15px; cursor: pointer; font-size: 12px; font-weight: bold; margin-top: 8px;">
                         إضافة إلى السلة 🛒
                    </button>
                </div>
            `;
            appendHtmlMessage(responseHtml, 'bot');
        });
        return;
    }

    // 4. في حال لم يعثر على أي كلمة مفتاحية مطابقة
    appendMessage(`بخصوص طلبك "${userMessage}"، لم أجد منتجاً مطابقاً تماماً في القائمة الحالية. يمكنك تكرار المحاولة بنطق أسماء المواد بوضوح، أو كتابة "سلة" لمراجعة حسابك.`, 'bot');
}
