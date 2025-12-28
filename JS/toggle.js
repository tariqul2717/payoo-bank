document.getElementById('addmoney').style.display = 'none';
document.getElementById('cashout').style.display = 'none';
document.getElementById('transfermoney').style.display = 'none';
document.getElementById('getbonus').style.display = 'none';
document.getElementById('paybill').style.display = 'none';
document.getElementById('latest-payment').style.display = 'block';
// Add Money Section 
document.getElementById('add-money').addEventListener('click', 
    function(){
        document.getElementById('cashout').style.display = 'none';
        document.getElementById('addmoney').style.display = 'block';
        document.getElementById('transfermoney').style.display = 'none';
        document.getElementById('getbonus').style.display = 'none';
        document.getElementById('paybill').style.display = 'none';
        document.getElementById('latest-payment').style.display = 'none';
})
// Cashout Section 
document.getElementById('cash-out').addEventListener('click', 
    function(){
        document.getElementById('cashout').style.display = 'block';
        document.getElementById('addmoney').style.display = 'none';
        document.getElementById('transfermoney').style.display = 'none';
        document.getElementById('getbonus').style.display = 'none';
        document.getElementById('paybill').style.display = 'none';
        document.getElementById('latest-payment').style.display = 'none';
})

// Transfer Money Section 
document.getElementById('transfer-money').addEventListener('click', 
    function(){
        document.getElementById('cashout').style.display = 'none';
        document.getElementById('addmoney').style.display = 'none';
        document.getElementById('transfermoney').style.display = 'block';
        document.getElementById('getbonus').style.display = 'none';
        document.getElementById('paybill').style.display = 'none';
        document.getElementById('latest-payment').style.display = 'none';
})

// Get Bonus Section 
document.getElementById('get-bonus').addEventListener('click', 
    function(){
        document.getElementById('cashout').style.display = 'none';
        document.getElementById('addmoney').style.display = 'none';
        document.getElementById('transfermoney').style.display = 'none';
        document.getElementById('getbonus').style.display = 'block';
        document.getElementById('paybill').style.display = 'none';
        document.getElementById('latest-payment').style.display = 'none';
})

// Pay Bill Section 
document.getElementById('pay-bill').addEventListener('click', 
    function(){
        document.getElementById('cashout').style.display = 'none';
        document.getElementById('addmoney').style.display = 'none';
        document.getElementById('transfermoney').style.display = 'none';
        document.getElementById('getbonus').style.display = 'none';
        document.getElementById('paybill').style.display = 'block';
        document.getElementById('latest-payment').style.display = 'none';
})

// Transaction Section 
document.getElementById('trans-action').addEventListener('click', 
    function(){
        document.getElementById('cashout').style.display = 'none';
        document.getElementById('addmoney').style.display = 'none';
        document.getElementById('transfermoney').style.display = 'none';
        document.getElementById('getbonus').style.display = 'none';
        document.getElementById('paybill').style.display = 'none';
        document.getElementById('latest-payment').style.display = 'block';
})