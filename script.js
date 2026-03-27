let form = document.getElementById('formulario');

const cpfsCadastrados = ["12345678900", "11122233344"];

form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valido = true;

    let nome = document.getElementById('nome').value;
    let email = document.getElementById('email').value;
    let telefone = document.getElementById('telefone').value;
    let cpf = document.getElementById('cpf').value;
    let idade = document.getElementById('idade').value;
    let cidade = document.getElementById('cidade').value;
    let moradia = document.getElementById('moradia').value;
    let quintal = document.getElementById('quintal').value;
    let pet = document.getElementById('pet').value;
    let horas = document.getElementById('horas').value;
    let motivo = document.getElementById('motivo').value;
    let termo = document.getElementById('termo').checked;

    
    document.querySelectorAll('.erro').forEach(e => e.textContent = '');

    
    if (nome.length < 3) {
        document.getElementById('erro_nome').textContent = 'Nome inválido';
        valido = false;
    }

    if (!email.includes('@')) {
        document.getElementById('erro_email').textContent = 'Email inválido';
        valido = false;
    }

    if (telefone.length < 8 || isNaN(telefone)) {
        document.getElementById('erro_telefone').textContent = 'Telefone inválido';
        valido = false;
    }

    if (cpf === '') {
        document.getElementById('erro_cpf').textContent = 'CPF obrigatório';
        valido = false;
    }

    if (cpfsCadastrados.includes(cpf)) {
        document.getElementById('erro_cpf').textContent = 'CPF já cadastrado';
        valido = false;
    }

    if (idade < 18) {
        document.getElementById('erro_idade').textContent = 'Precisa ser maior de idade';
        valido = false;
    }

    if (cidade === '') {
        document.getElementById('erro_cidade').textContent = 'Cidade obrigatória';
        valido = false;
    }

    if (moradia === '') {
        document.getElementById('erro_moradia').textContent = 'Selecione a moradia';
        valido = false;
    }

    if (quintal === '') {
        document.getElementById('erro_quintal').textContent = 'Informe o quintal';
        valido = false;
    }

    if (pet === '') {
        document.getElementById('erro_pet').textContent = 'Informe experiência';
        valido = false;
    }

    if (horas === '' || isNaN(horas)) {
        document.getElementById('erro_horas').textContent = 'Horas inválidas';
        valido = false;
    }

    if (motivo.length < 10 || ["quero", "porque sim"].includes(motivo.toLowerCase())) {
        document.getElementById('erro_motivo').textContent = 'Motivo inválido';
        valido = false;
    }

    if (!termo) {
        document.getElementById('erro_termo').textContent = 'Aceite o termo';
        valido = false;
    }


    if (moradia === "apartamento" && quintal === "sim") {
        alert("Apartamento não pode ter quintal");
        valido = false;
    }

    if (horas > 8) {
        let justificativa = prompt("Animal ficará muito tempo sozinho. Justifique:");
        if (!justificativa) {
            valido = false;
        }
    }

    if (pet === "nao") {
        alert("A ONG poderá acompanhar sua adaptação");
    }

    if (!valido) return;


    let resultado = document.getElementById('resultado');

    resultado.innerHTML = `
        Cadastro realizado com sucesso! <br>
        Nome: ${nome} <br>
        Email: ${email} <br>
        Cidade: ${cidade} <br>
        Telefone: ${telefone}
    `;

    form.reset();
});