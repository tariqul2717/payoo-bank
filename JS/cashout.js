document.getElementById('cash-out-btn').addEventListener('click', 
    function(){
        const withdrawAmount = document.getElementById("withdraw-amount").value;
        const convertAmount = parseInt(withdrawAmount);
        const pin = document.getElementById("cash-out-pin").value;
        const convertPin = parseInt(pin);
        const mainBalance = document.getElementById("main-balance").innerText;
        const convertMainBalance = parseFloat(mainBalance);

        if(convertPin === 1234){
            const sub = convertMainBalance - convertAmount;
            document.getElementById("main-balance").innerText = sub;
        }
        else{
            console.log('Pin error');
        }
})