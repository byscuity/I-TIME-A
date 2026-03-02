function buscarCEP() {
    const cepInput = document.getElementById('cepInput');
    const cep = cepInput.value.replace(/\D/g, ''); // Remove caracteres não numéricos
    
    // Validação básica
    if (cep.length !== 8) {
        mostrarErro('CEP inválido! Digite 8 números.');
        return;
    }
    
    // Ativar loading
    const btn = document.getElementById('btnBuscar');
    btn.classList.add('loading');
    
    // Esconder resultados anteriores
    document.getElementById('resultCard').classList.remove('show');
    document.getElementById('errorMessage').classList.remove('show');
    
    // Fazer requisição à API ViaCEP
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
        .then(response => response.json())
        .then(dados => {
            // Remover loading
            btn.classList.remove('loading');
            
            // Verificar se CEP é válido
            if (dados.erro) {
                mostrarErro('CEP não encontrado. Verifique o número digitado.');
                return;
            }
            
            // Preencher os dados
            preencherDados(dados);
        })
        .catch(error => {
            // Remover loading
            btn.classList.remove('loading');
            
            console.error('Erro na requisição:', error);
            mostrarErro('Erro ao buscar CEP. Tente novamente mais tarde.');
        });
}

function preencherDados(dados) {
    // Formatar CEP para exibição (xxxxx-xxx)
    const cepFormatado = dados.cep.replace(/^(\d{5})(\d{3})$/, '$1-$2');
    
    // Preencher campos
    document.getElementById('cepResultado').textContent = cepFormatado;
    document.getElementById('logradouro').textContent = dados.logradouro || 'Não informado';
    document.getElementById('bairro').textContent = dados.bairro || 'Não informado';
    document.getElementById('cidade').textContent = dados.localidade || 'Não informado';
    document.getElementById('estado').textContent = dados.uf || 'Não informado';
    
    // Mostrar resultado
    document.getElementById('resultCard').classList.add('show');
}

function mostrarErro(mensagem) {
    const errorElement = document.getElementById('errorMessage');
    errorElement.textContent = `⚠️ ${mensagem}`;
    errorElement.classList.add('show');
    
    // Esconder resultado anterior
    document.getElementById('resultCard').classList.remove('show');
    
    // Auto-esconder erro após 3 segundos
    setTimeout(() => {
        errorElement.classList.remove('show');
    }, 3000);
}

// Permitir busca pressionando Enter
document.getElementById('cepInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        buscarCEP();
    }
});

// Formatar CEP enquanto digita (opcional)
document.getElementById('cepInput').addEventListener('input', function(event) {
    let value = event.target.value.replace(/\D/g, '');
    
    // Limitar a 8 dígitos
    if (value.length > 8) {
        value = value.slice(0, 8);
    }
    
    // Atualizar valor
    event.target.value = value;
});

// Exemplo de CEP para teste
console.log('Para testar, use CEPs válidos como: 01001-000 (São Paulo), 20040-020 (Rio de Janeiro), 30130-110 (Belo Horizonte)');