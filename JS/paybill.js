document.getElementById('pay-bill-btn').addEventListener('click', 
    function(){
        const transferAmount = document.getElementById('bill-amount').value;
        const convertAmount = parseInt(transferAmount);
        const pin = document.getElementById('pay-bill-pin').value;
        const convertPin = parseInt(pin);
        const mainBalance = document.getElementById('main-balance').innerText;
        const convertMainBalance = parseFloat(mainBalance);

        if(convertPin === 1234){
            const sub = convertMainBalance - convertAmount;
            document.getElementById('main-balance').innerText = sub;

        }
        else{
            console.log('Pin error');
        }

})