document.getElementById('fillButton').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    
    // Proteção absoluta contra o erro "Receiving end does not exist" causado por abas do sistema
    if (tab.url && (tab.url.startsWith("chrome://") || tab.url.startsWith("edge://"))) {
        alert("Você está tentando preencher uma página do sistema! Abra a página da vaga da InHire primeiro.");
        return;
    }
    
    // Dispara a ordem de ataque em massa para o content.js
    chrome.tabs.sendMessage(tab.id, { action: "runMassFill" }, (response) => {
        if (chrome.runtime.lastError) {
            // O erro 'Receiving end does not exist' ocorre se o usuário não deu F5 na página da vaga
            // Então, injetamos o script na marra sem precisar de F5
            chrome.scripting.executeScript({
                target: { tabId: tab.id },
                files: ['content.js']
            }, () => {
                // Tenta enviar a mensagem de novo após injetar
                chrome.tabs.sendMessage(tab.id, { action: "runMassFill" });
                mostrarSucesso();
            });
        } else {
            mostrarSucesso();
        }
    });
    
    function mostrarSucesso() {
        const statusDiv = document.getElementById('status');
        statusDiv.style.display = 'block';
        setTimeout(() => {
            statusDiv.style.display = 'none';
        }, 2000);
    }
});
