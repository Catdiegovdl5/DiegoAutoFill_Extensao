// ==========================================
// 1. BANCO DE DADOS DO PERFIL (Seu Currículo)
// ==========================================
const profileData = {
    firstName: "Diego Antônio de jesus santos",
    lastName: "de Jesus Santos",
    fullName: "Diego Antônio de Jesus Santos",
    email: "9919622diego@gmail.com",
    phone: "+5543991652706",
    linkedin: "https://linkedin.com/in/diego-antonio",
    portfolio: "https://catdiegovdl5.github.io/job/",
    github: "https://catdiegovdl5.github.io/corte-vidoes/",
    location: "Assaí",
    country: "Brasil",
    summary: "Growth Engineer e Arquiteto de IA. Especialista em infraestruturas autônomas (n8n, Python) e criação audiovisual de alta performance. Foco total em ROI e resolução rápida de problemas.",
    currentCompany: "Glothub",
    currentTitle: "Growth Engineer",
    linksCombo: "Automação B2B: catdiegovdl5.github.io/job | Fábrica Cortes: catdiegovdl5.github.io/corte-vidoes",
    cpf: "089.619.899-52",
    rg: "15.635.499-6",
    birthDate: "22/05/2005",
    instagram: "@diego.antoniosantos",
    telegram: "@CATDIEGO",
    education: "Graduando em Análise e Desenvolvimento de Sistemas (ADS)",
    companyName: "66.877.748 DIEGO ANTONIO DE JESUS SANTOS",
    companyTradeName: "Analytic Scale",
    cnpj: "66.877.748/0001-85",
    companyOpenDate: "20/05/2026",
    cnae: "7319-0/02 - Promoção de vendas",
    companyAddress: "Estrada Secao Central Estrada Velha, 181, Centro, Assaí - PR, CEP 86220-000",
    salaryExpectation: "R$ 2.500,00",
    resumePath: 'C:\\Users\\99196\\OneDrive\\Documentos\\Curriculos_e_Perfis\\Currículo - Diego Antônio de Jesus Santos.pdf',
    password: "Diego!Secure2026*"
};

const stringifiedResume = `
Nome: Diego Antônio de Jesus Santos.
Cargo: Growth Engineer e Arquiteto de IA (Júnior/Pleno).
Local: Assaí, Brasil. Contato: 43 99165-2706. Email: 9919622diego@gmail.com.
Pretensão Salarial PJ: R$ 3.500,00.
Experiências: Glothub (EdTech) - Estrategista de Growth e Automação (2026). Analytic Scale - Arquiteto de Soluções IA, Scraping n8n/Python (2025). 
Projetos: Sistema Autônomo de Arbitragem (2026), Arquitetura B2B n8n, Fábrica de Cortes Audiovisual.
Skills: Python, n8n, Automação, Meta Ads, CapCut, IA Agents.
`;

const fieldMappings = [
    { regex: /first.*name|given.*name|nome/i, value: profileData.firstName },
    { regex: /last.*name|family.*name|sobrenome/i, value: profileData.lastName },
    { regex: /^name$|full.*name|nome.*completo/i, value: profileData.fullName },
    { regex: /email|e-mail/i, value: profileData.email },
    { regex: /phone|mobile|tel|celular/i, value: profileData.phone },
    { regex: /linkedin/i, value: profileData.linkedin },
    { regex: /portfolio|website|site/i, value: profileData.portfolio },
    { regex: /github/i, value: profileData.github },
    { regex: /location|city|cidade/i, value: profileData.location },
    { regex: /country|país|pais/i, value: profileData.country },
    { regex: /summary|about|cover.*letter|pitch|sobre|resumo/i, value: profileData.summary },
    { regex: /company|empresa/i, value: profileData.currentCompany },
    { regex: /title|role|position|cargo/i, value: profileData.currentTitle },
    { regex: /cpf/i, value: profileData.cpf },
    { regex: /rg|identidade/i, value: profileData.rg },
    { regex: /nascimento|birth/i, value: profileData.birthDate },
    { regex: /instagram|ig/i, value: profileData.instagram },
    { regex: /telegram/i, value: profileData.telegram },
    { regex: /formação|curso|education|graduação/i, value: profileData.education },
    { regex: /razão.*social|razao.*social/i, value: profileData.companyName },
    { regex: /nome.*fantasia|consultoria/i, value: profileData.companyTradeName },
    { regex: /cnpj/i, value: profileData.cnpj },
    { regex: /cnae|atividade/i, value: profileData.cnae },
    { regex: /endereço.*comercial|address.*company|endereço/i, value: profileData.companyAddress },
    { regex: /pretensão|salarial|salary|expectation|remuneração/i, value: profileData.salaryExpectation },
    { regex: /senha|password|pass/i, value: profileData.password }
];

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function simulateTypewriter(element, value) {
    element.focus();
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    const nativeTextAreaValueSetter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, "value")?.set;
    
    let activeSetter = element.tagName === 'TEXTAREA' ? nativeTextAreaValueSetter : nativeInputValueSetter;

    // Bypass nativo
    if (activeSetter) activeSetter.call(element, "");
    else element.value = "";
    
    // HACK DEFINITIVO: Manipulação do Estado Virtual do React (InHire / Gupy)
    // O React 16+ usa um "_valueTracker" interno que bloqueia eventos nativos se ele achar que o estado não mudou. Nós vamos resetar esse tracker.
    if (element.classList.contains('PhoneInputInput') || element.type === 'tel' || (element.name && element.name.toLowerCase().includes('phone'))) {
        element.focus();
        
        // 1. Injeta o valor via setter HTML nativo
        if (activeSetter) activeSetter.call(element, value);
        else element.value = value;
        
        // 2. Apaga a memória do React (Tracker Bypass)
        if (element._valueTracker) {
            element._valueTracker.setValue('');
        }
        
        // 3. Dispara o evento para forçar a biblioteca a ler o +55 e atualizar a bandeira
        element.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
        element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
        
        element.blur();
        return; // Sai da função
    }
    
    // MODO MÁQUINA DE ESCREVER ABSOLUTO (Para o resto dos campos)
    for (let i = 0; i < value.length; i++) {
        const char = value[i];
        
        // Simula o pressionar físico
        element.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: char, charCode: char.charCodeAt(0) }));
        element.dispatchEvent(new KeyboardEvent('keypress', { bubbles: true, key: char, charCode: char.charCodeAt(0) }));
        
        // Altera o valor no DOM real
        if (activeSetter) activeSetter.call(element, element.value + char);
        else element.value += char;
        
        // Dispara os eventos que as máscaras escutam (Input Event com data)
        const inputEvent = new Event('input', { bubbles: true, composed: true });
        inputEvent.data = char; // Essencial para burlar máscaras modernas
        element.dispatchEvent(inputEvent);
        
        // Simula o soltar da tecla
        element.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: char, charCode: char.charCodeAt(0) }));
        
        // Delay humano (15ms para não ser irritantemente lento, mas lento o suficiente para a máscara ler)
        await sleep(15);
    }

    element.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
    element.blur();
}

async function runMassFill() {
    const inputs = document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]):not([type="button"]):not([type="checkbox"]):not([type="radio"]), textarea');
    let filledCount = 0;
    for (const input of inputs) {
        const identifier = (input.name + " " + input.id + " " + input.placeholder + " " + input.getAttribute('aria-label')).toLowerCase();
        for (const mapping of fieldMappings) {
            if (mapping.regex.test(identifier) && !input.value) {
                await simulateTypewriter(input, mapping.value);
                input.style.backgroundColor = '#e8f0fe'; 
                input.style.border = '2px solid #0056b3';
                filledCount++;
                break; 
            }
        }
    }
}

// Extrator de contexto para a IA
function getQuestionContext(element) {
    let question = "";
    
    // 1. Tenta pegar o label associado ao input (mais confiável)
    const id = element.id;
    if (id) {
        const label = document.querySelector(`label[for="${id}"]`);
        if (label) question = label.innerText;
    }
    
    // 2. Se não achou label, sobe no DOM e procura o texto anterior
    if (!question) {
        const parent = element.closest('div');
        if (parent) question = parent.innerText.split('\n')[0];
    }
    
    // 3. Fallback: pega o placeholder
    if (!question && element.placeholder) question = element.placeholder;
    
    return question || "Resuma sua experiência profissional brevemente.";
}

// Escuta Popup e Menu de Contexto
if (!window.hasAutoFillListener) {
    window.hasAutoFillListener = true;
    
    chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
        if (request.action === "runMassFill") {
            runMassFill();
            sendResponse({ status: "ok" });
        } 
        else if (request.action === "injectContext") {
            const activeEl = document.activeElement;
            if (activeEl && (activeEl.tagName === 'INPUT' || activeEl.tagName === 'TEXTAREA')) {
                
                // MODO IA MÁGICA
                if (request.menuItemId === "fill-ai") {
                    const question = getQuestionContext(activeEl);
                    activeEl.style.backgroundColor = '#ffe0b2'; // Cor laranja (pensando)
                    activeEl.placeholder = `[IA processando a pergunta: "${question}"]...`;
                    
                    chrome.runtime.sendMessage({
                        action: "generateAIResponse",
                        question: question,
                        resumeData: stringifiedResume
                    }, (response) => {
                        simulateTypewriter(activeEl, response.text).then(() => {
                            activeEl.style.backgroundColor = '#d4edda'; // Verde (Sucesso)
                        });
                    });
                } 
                // MODO INSERÇÃO ESTÁTICA
                else {
                    let textToInject = "";
                    if (request.menuItemId === "fill-phone") textToInject = profileData.phone;
                    else if (request.menuItemId === "fill-pitch") textToInject = profileData.summary;
                    else if (request.menuItemId === "fill-links") textToInject = profileData.linksCombo;

                    if (textToInject) {
                        simulateTypewriter(activeEl, textToInject);
                        activeEl.style.backgroundColor = '#e8f0fe';
                    }
                }
            }
        }
    });
}
