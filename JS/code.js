document.getElementById('login-btn')
.addEventListener('click', 
    function(){
        const mbNmbr = document.getElementById('mb-nmbr').value;
        const pinNmbr = document.getElementById('pin-nmbr').value;
        console.log(mbNmbr, pinNmbr);

        if(mbNmbr.length === 11 && pinNmbr.length === 4){
            
                window.location.href="main.html"
            
        }
        else{
            alert("Enter valid number and pin");
        }
})