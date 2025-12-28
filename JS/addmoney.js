document.getElementById('add-money-btn').addEventListener('click', 
    function(){
        const addAmount = document.getElementById("add-amount").value;
        const convertAmount = parseInt(addAmount);
        const pin = document.getElementById("add-money-pin").value;
        const convertPin = parseInt(pin);
        const mainBalance = document.getElementById("main-balance").innerText;
        const convertMainBalance = parseFloat(mainBalance);

        if(convertPin === 1234){
            const sum = convertMainBalance + convertAmount;
            document.getElementById("main-balance").innerText = sum;
        }
        else{
            console.log('Pin error');
        }
})