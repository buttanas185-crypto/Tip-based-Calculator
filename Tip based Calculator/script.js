const billInput = document.getElementById('bill');
const tipButtons = document.querySelectorAll('.tip-btn');
const customTipInput = document.getElementById('custom-tip');
const peopleInput = document.getElementById('people');
const errorMsg = document.getElementById('error-msg');
const tipAmountDisplay = document.getElementById('tip-amount');
const totalAmountDisplay = document.getElementById('total-amount');
const resetBtn = document.getElementById('reset-btn');

// Initial states
let billValue = 0.0;
let tipValue = 0.15; 
let peopleValue = 1;

billInput.addEventListener('input', setBillValue);
tipButtons.forEach(btn => btn.addEventListener('click', handleClick));
customTipInput.addEventListener('input', setCustomTip);
peopleInput.addEventListener('input', setPeopleValue);
resetBtn.addEventListener('click', resetAll);

function setBillValue() {
    billValue = parseFloat(billInput.value);
    if (isNaN(billValue)) billValue = 0.0;
    calculateTip();
}

function handleClick(event) {
    tipButtons.forEach(btn => btn.classList.remove('active'));
    customTipInput.value = '';
    event.target.classList.add('active');
    tipValue = parseFloat(event.target.dataset.tip) / 100;
    calculateTip();
}

function setCustomTip() {
    
    tipButtons.forEach(btn => btn.classList.remove('active'));
    
    tipValue = parseFloat(customTipInput.value) / 100;
    if (isNaN(tipValue) || tipValue < 0) tipValue = 0.0;
    calculateTip();
}

function setPeopleValue() {
    peopleValue = parseInt(peopleInput.value);
    if (peopleValue <= 0 || isNaN(peopleValue)) {
        errorMsg.classList.remove('error-hidden');
        peopleInput.classList.add('error-input');
        return;
    } else {
        errorMsg.classList.add('error-hidden');
        peopleInput.classList.remove('error-input');
    }
    
    calculateTip();
}

function calculateTip() {
    if (billValue >= 0 && peopleValue >= 1) {
        // Calculations
        let totalTip = billValue * tipValue;
        let tipPerPerson = totalTip / peopleValue;
        let totalPerPerson = (billValue + totalTip) / peopleValue;
        
        tipAmountDisplay.textContent = tipPerPerson.toFixed(2);
        totalAmountDisplay.textContent = totalPerPerson.toFixed(2);
        
        resetBtn.removeAttribute('disabled');
    }
}

function resetAll() {
    billInput.value = '';
    customTipInput.value = '';
    peopleInput.value = '1';
    
    billValue = 0.0;
    tipValue = 0.0;
    peopleValue = 1;
    
    tipButtons.forEach(btn => btn.classList.remove('active'));
    errorMsg.classList.add('error-hidden');
    peopleInput.classList.remove('error-input');
    
    tipAmountDisplay.textContent = '0.00';
    totalAmountDisplay.textContent = '0.00';

    resetBtn.setAttribute('disabled', true);
}