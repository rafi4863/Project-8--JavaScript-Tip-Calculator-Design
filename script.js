
const calculateTip = () => {
    const billAmount = parseFloat(document.getElementById('billAmount').value);
    const billPercentage = parseFloat(document.getElementById('billPercentage').value);
    const errorMSG = document.getElementById('errorMSG');

    errorMSG.textContent = "";

    if (isNaN(billAmount) || isNaN(billPercentage)) {
       errorMSG.textContent = "⚠️ Please enter both values!";

       setTimeout(() => {
            errorMSG.textContent = '';
        }, 2000);

       return;
    }

    const tipAmont = (billAmount * billPercentage) / 100;
    const totalAmount = billAmount + tipAmont;

    document.getElementById('tipAmountResult').innerText = `$${tipAmont.toFixed(2)}`;
    document.getElementById('totalAmountResult').innerText = `$${totalAmount.toFixed(2)}`;

}