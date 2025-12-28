document.getElementById('transfer-money-btn').addEventListener('click', 
    function(){
        const transferAmount = document.getElementById('transfer-amount').value;
        const convertAmount = parseInt(transferAmount);
        const pin = document.getElementById('transfer-pin').value;
        const convertPin = parseInt(pin);
        const mainBalance = document.getElementById('main-balance').innerText;
        const convertMainBalance = parseFloat(mainBalance);

        if(convertPin === 1234){
            const sum = convertMainBalance - convertAmount;
            document.getElementById('main-balance').innerText = sum;

        }
        else{
            console.log('Pin error');
        }

})