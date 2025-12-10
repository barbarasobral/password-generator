function getChartTypes() {
    const uppercase = document.querySelector('#include_uppercase').checked;
    const lowercase = document.querySelector('#include_lowercase').checked;
    const number = document.querySelector('#include_number').checked;
    const specialCharacter = document.querySelector('#include_special_character').checked;

    const chartTypes = [];

    if (uppercase) {
        chartTypes.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
    }

    if (lowercase) {
        chartTypes.push('abcdefghijklmnopqrstuvwxyz');
    }

    if (number) {
        chartTypes.push('0123456789');
    }

    if (specialCharacter) {
        chartTypes.push('!@#$%^&*()_-+={}[]|\\/?><:;"\'.,~`');
    }

    return chartTypes;
}

function getPasswordSize() {
    const size = document.querySelector('#size').value;

    if (isNaN(size) || size < 6 || size > 100) {
          
        message('Tamanho inválido, digite um número entre 6 e 100!', 'danger')
    }

    return size;
}

function randomCharTypes(chartTypes) {
    const randomIndex = Math.floor(Math.random() * chartTypes.length);
    
    return chartTypes[randomIndex] [Math.floor(Math.random() * chartTypes[randomIndex].length)];
}

function generatePassword(size, chartTypes) {
    let passwordGenerated = '';

    while (passwordGenerated.length < size ) {
        passwordGenerated += randomCharTypes(chartTypes)
    }
    return passwordGenerated;
}

function message(text, status = 'success') {
    Toastify({
            text: text,
            duration: 2000,
            style: {
                background: status === 'success' ? '#7a78ff' : '#dc2626',
                boxShadow: 'none'
            }
        }).showToast();
}

document.querySelector('#generate').addEventListener('click', function () {
    const size = getPasswordSize();
    const chartTypes = getChartTypes();
    
    if (!chartTypes.length) {
        message('Selecione pelo menos 1 tipo de caractere!', 'danger')
    }
    const passwordGenerated = generatePassword(size, chartTypes);

    document.querySelector('#password').textContent = passwordGenerated;
});

document.querySelector('#copy').addEventListener('click', function () {
    navigator.clipboard.writeText(document.querySelector('#password').textContent);
    message('Senha copiada!', 'success');
});