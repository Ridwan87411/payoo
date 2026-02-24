console.log("cash out found");

document.getElementById("cashout-btn").addEventListener('click',function(){
   //1-get the agent number and validation
    const cashoutNumberInput=document.getElementById('cashout-number');
    const cashoutNumber = cashoutNumberInput.value;
    console.log(cashoutNumber)

    if(cashoutNumber.length != 11){
        alert("Invalid Agent NUmber")
        return ;
    }
   //2-get the agent number , validation and  convert to number
   
   const cashoutAmount =getValueFromInput("cashout-amount")
   const currentBalance= getBalance();
   //3-get the current balance , validation, convert to number
   

   //4-calculate new balance
   const newBalance = currentBalance-Number(cashoutAmount)
   

   if(newBalance< 0){
    alert("Invalid Amount")
    return ;
   }
   
   //5 get the pin and verify
   const cashoutPinInput = document.getElementById('cashout-pin');
   const pin = cashoutPinInput.value;
   if(pin=='1234'){
    //5-1 true: show an alert > set Balance
    alert("Cash out Successful")
    
    setBalance(newBalance);

     const history = document.getElementById("history-container");

        const newHistory = document.createElement("div");

        newHistory.innerHTML= `
        <div class="transaction-card p-5 bg-base-100">
        Cashout ${cashoutAmount} TAKA Success to
        ${cashoutNumber} ,acc-no ${accno}
        at ${new Date()}
        </div>
        `

        history.append(newHistory)


   }else{
     //5-2 true: show an error alert >return
     alert("invalid pin");
     return;

   }

   
  
})