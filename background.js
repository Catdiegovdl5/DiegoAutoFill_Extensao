const groqKey = "gsk_YOUR_API_KEY_HERE";
const googleKeys = [
    "AIzaSyBht1cB6AwXgO77fjX1wplHoa4XGKbG5vE",
    "AIzaSyCpjO_dORA4IZCDuofOj-5VYvQD0j8gtNo",
    "AIzaSyCDDR7VYh2WE5PBepZx12W90zCe1nIPki0"
];

// Instalação dos Menus
chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({ id: "diego-autofill-root", title: "Diego AutoFill", contexts: ["editable"] });
    chrome.contextMenus.create({ id: "fill-phone", parentId: "diego-autofill-root", title: "📎 Inserir Celular", contexts: ["editable"] });
    chrome.contextMenus.create({ id: "fill-pitch", parentId: "diego-autofill-root", title: "📎 Inserir Pitch/Resumo", contexts: ["editable"] });
    chrome.contextMenus.create({ id: "fill-links", parentId: "diego-autofill-root", title: "📎 Inserir Links Portfólio", contexts: ["editable"] });
    // O novo botão da IA
    chrome.contextMenus.create({ id: "fill-ai", parentId: "diego-autofill-root", title: "✨ Responder com Inteligência Artificial", contexts: ["editable"] });
});

// Captura clique no menu
chrome.contextMenus.onClicked.addListener((info, tab) => {
    chrome.tabs.sendMessage(tab.id, {
        action: "injectContext",
        menuItemId: info.menuItemId
    });
});

// ====== MOTORES DE IA =======
async function callGroq(prompt) {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${groqKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            model: "llama3-70b-8192", // Modelo ultrarrápido
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7
        })
    });
    if (!response.ok) throw new Error("Groq falhou ou atingiu limite de tokens");
    const data = await response.json();
    return data.choices[0].message.content.trim();
}

async function callGemini(prompt, keyIndex = 0) {
    if (keyIndex >= googleKeys.length) throw new Error("Todas as 3 chaves do Google esgotaram.");
    
    const key = googleKeys[keyIndex];
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${key}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });
    
    if (!response.ok) {
        // FAILOVER MÁGICO: Se uma chave falhar, chama a própria função com a próxima chave
        console.warn(`Chave Gemini ${keyIndex + 1} falhou. Tentando a próxima...`);
        return callGemini(prompt, keyIndex + 1);
    }
    
    const data = await response.json();
    return data.candidates[0].content.parts[0].text.trim();
}

async function askAI(question, resumeData) {
    const prompt = `Você é Diego Santos, um Arquiteto de Automação de IA, Especialista Audiovisual e Growth Engineer altamente pragmático.
O seu objetivo é responder diretamente à seguinte pergunta de um formulário de vaga de emprego.
A sua resposta deve ser em primeira pessoa, extremamente profissional, persuasiva e com no máximo 2 parágrafos curtos.
NÃO seja muito "robótico". Demonstre confiança e foco em resultados/ROI.

SEUS DADOS DE CARREIRA:
${resumeData}

PERGUNTA DO RECRUTADOR (Apenas responda a ela):
"${question}"`;

    try {
        console.log("Motor IA: Tentando Groq...");
        return await callGroq(prompt);
    } catch (e) {
        console.log("Motor IA: Groq fora do ar ou sem tokens. Acionando Failover para Google Gemini...");
        return await callGemini(prompt);
    }
}

// Receptor de pedidos do content.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === "generateAIResponse") {
        askAI(request.question, request.resumeData)
            .then(response => { sendResponse({ text: response }); })
            .catch(err => { sendResponse({ text: "Erro: A infraestrutura de IA não conseguiu gerar a resposta." }); });
        
        return true; // Keep the messaging channel open for async fetch
    }
});
