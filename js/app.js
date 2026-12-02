const minutesInput = document.getElementById('minutes');
const weightInput = document.getElementById('weight');
const minutesError = document.getElementById('minutes-error');
const weightError = document.getElementById('weight-error');
const result = document.getElementById('result');
const resultText = document.getElementById('result-text');
const verdict = document.getElementById('verdict');

document.getElementById('calc').addEventListener('click', function () {
    const minutes = Number(minutesInput.value);
    const weight = Number(weightInput.value);
    let yes = true;

    if (isNaN(minutes) || minutes < 10 || minutes > 240) {
        minutesInput.classList.add('invalid');
        minutesError.style.display = 'block';
        yes = false;
    } else {
        minutesInput.classList.remove('invalid');
        minutesError.style.display = 'none';
    }

    if (isNaN(weight) || weight < 30 || weight > 150) {
        weightInput.classList.add('invalid');
        weightError.style.display = 'block';
        yes = false;
    } else {
        weightInput.classList.remove('invalid');
        weightError.style.display = 'none';
    }

    if (!yes) {
        result.style.display = 'none';
        return;
    }

    const kcal = Math.round(minutes * weight / 10);
    result.classList.remove('usor', 'bun', 'intens');

    if (kcal < 300) {
        verdict.textContent = 'Antrenament ușor';
        result.classList.add('usor');
    } else if (kcal < 600) {
        verdict.textContent = 'Antrenament bun';
        result.classList.add('bun');
    } else {
        verdict.textContent = 'Antrenament intens!';
        result.classList.add('intens');
    }

    resultText.textContent = 'Ai ars ' + kcal + ' kcal';
    result.style.display = 'block';

    document.getElementById('clear').addEventListener('click', function () {
        minutesInput.value = '';
        weightInput.value = '';

        minutesInput.classList.remove('invalid');
        weightInput.classList.remove('invalid');

        minutesError.style.display = 'none';
        weightError.style.display = 'none';

        result.style.display = 'none';
    });
});