const minutesInput = document.getElementById('minutes');
const weightInput = document.getElementById('weight');
const minutesError = document.getElementById('minutes-error');
const weightError = document.getElementById('weight-error');
const result = document.getElementById('result');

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
});