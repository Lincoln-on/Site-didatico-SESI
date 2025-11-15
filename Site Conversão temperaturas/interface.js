document.addEventListener('DOMContentLoaded', () => {
    const celsiusButton = document.getElementById('celsius-button');
    const fahrenheitButton = document.getElementById('fahrenheit-button');
    const kelvinButton = document.getElementById('kelvin-button');

    const celsiusDetails = document.getElementById('celsius-details');
    const fahrenheitDetails = document.getElementById('fahrenheit-details');
    const kelvinDetails = document.getElementById('kelvin-details');

    const selectScaleHeading = document.getElementById('select-scale-heading');
    const inputContainer = document.querySelector('.input-container');
    const temperatureInput = document.getElementById('temperature-input');
    const convertButton = document.getElementById('convert-button');

    let fromScale = '';
    let toScale = '';

    function hideAllDetails() {
        celsiusDetails.style.display = 'none';
        fahrenheitDetails.style.display = 'none';
        kelvinDetails.style.display = 'none';
        inputContainer.style.display = 'none';
        selectScaleHeading.style.display = 'none';
        removePressedState();
    }

    function removePressedState() {
        document.querySelectorAll('.pressed').forEach(button => {
            button.classList.remove('pressed');
        });
    }

    function showDetails(detailsElement, buttonElement) {
        detailsElement.style.display = 'flex';
        selectScaleHeading.style.display = 'block';
        buttonElement.classList.add('pressed');
        inputContainer.style.display = 'block';

        detailsElement.querySelectorAll('.escalas-item').forEach(item => {
            item.addEventListener('click', () => {
                removePressedState(); // Remove o estado "pressed" de todos os botões
                item.classList.add('pressed'); // Adiciona o estado "pressed" ao botão clicado
                toScale = item.querySelector('p').innerText; // Define a escala de destino
            });
        });
    }

    celsiusButton.addEventListener('click', () => {
        hideAllDetails();
        fromScale = 'C';
        showDetails(celsiusDetails, celsiusButton);
    });

    fahrenheitButton.addEventListener('click', () => {
        hideAllDetails();
        fromScale = 'F';
        showDetails(fahrenheitDetails, fahrenheitButton);
    });

    kelvinButton.addEventListener('click', () => {
        hideAllDetails();
        fromScale = 'K';
        showDetails(kelvinDetails, kelvinButton);
    });

    convertButton.addEventListener('click', () => {
        const value = parseFloat(temperatureInput.value);
        if (isNaN(value)) {
            showAlert('Por favor, insira um valor válido.');
            return;
        }

        let result;

        switch (fromScale) {
            case 'C':
                result = toScale === 'Graus Fahrenheit' ? (value * 9/5) + 32 : value + 273.15;
                break;
            case 'F':
                result = toScale === 'Graus Celsius' ? (value - 32) * 5/9 : (value - 32) * 5/9 + 273.15;
                break;
            case 'K':
                result = toScale === 'Graus Celsius' ? value - 273.15 : (value - 273.15) * 9/5 + 32;
                break;
            default:
                showAlert('Por favor, selecione uma escala de destino.');
                return;
        }

        showAlert(`O valor convertido é: ${result.toFixed(2)}`);
    });

    function showAlert(message) {
        const alertContainer = document.createElement('div');
        alertContainer.classList.add('custom-alert');
        alertContainer.innerText = message;

        document.body.appendChild(alertContainer);

        setTimeout(() => {
            alertContainer.remove();
        }, 3000);
    }
});

