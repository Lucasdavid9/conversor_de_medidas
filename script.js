// Funções de conversão
const cToF = c => (c * 9/5) + 32;
const fToC = f => (f - 32) * 5/9;
const cmToM = cm => cm / 100;
const mToCm = m => m * 100;

// Estado inicial dos conversores
let tipoTemp = 'cToF';
let tipoLen = 'cmToM';

// Função auxiliar para definir o botão de conversão ativo
const setActive = (btns, activeId) => {
    btns.forEach(btn => btn.classList.remove('active'));
    document.getElementById(activeId).classList.add('active');
};

// --- Conversor de Temperatura ---

const tempBtns = [btnCtoF, btnFtoC];
btnCtoF.onclick = () => { tipoTemp = 'cToF'; setActive(tempBtns, 'btnCtoF'); };
btnFtoC.onclick = () => { tipoTemp = 'fToC'; setActive(tempBtns, 'btnFtoC'); };

btnTempConvert.onclick = () => {
    const valor = parseFloat(tempValor.value);
    if (isNaN(valor)) return alert('Digite um número válido!');

    const resultado = tipoTemp === 'cToF' 
        ? `${cToF(valor).toFixed(2)} °F` 
        : `${fToC(valor).toFixed(2)} °C`;

    tempResultado.textContent = 'Resultado: ' + resultado;
    tempResultado.style.display = 'block';

    const operacao = tipoTemp === 'cToF' ? `${valor} °C → ${resultado}` : `${valor} °F → ${resultado}`;
    tempHistorico.prepend(Object.assign(document.createElement('div'), { textContent: operacao }));
};

btnTempClear.onclick = () => {
    tempHistorico.innerHTML = '';
    tempResultado.style.display = 'none';
};

// --- Conversor de Comprimento ---

const lenBtns = [btnCmToM, btnMtoCm];
btnCmToM.onclick = () => { tipoLen = 'cmToM'; setActive(lenBtns, 'btnCmToM'); };
btnMtoCm.onclick = () => { tipoLen = 'mToCm'; setActive(lenBtns, 'btnMtoCm'); };

btnLenConvert.onclick = () => {
    const valor = parseFloat(lenValor.value);
    if (isNaN(valor)) return alert('Digite um número válido!');

    const resultado = tipoLen === 'cmToM' 
        ? `${cmToM(valor).toFixed(2)} m` 
        : `${mToCm(valor).toFixed(2)} cm`;

    lenResultado.textContent = 'Resultado: ' + resultado;
    lenResultado.style.display = 'block';

    const operacao = tipoLen === 'cmToM' ? `${valor} cm → ${resultado}` : `${valor} m → ${resultado}`;
    lenHistorico.prepend(Object.assign(document.createElement('div'), { textContent: operacao }));
};

btnLenClear.onclick = () => {
    lenHistorico.innerHTML = '';
    lenResultado.style.display = 'none';
};