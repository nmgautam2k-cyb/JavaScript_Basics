//Error handling is a mechanism used to detect and handle error in program without stopping the entire application unexpectedly
//try catch is used to handle errors
//when we perform asychnorous functions like API calls,Fetchig data ,Errors may occurs so we use this to handle errors 


function payment(amount,balance){
    try{
        if(amount<0){
            throw new Error("Invalid Payemnt");
        }
        if(amount>balance){
            throw new Error("Insufficient Balance");
        }

        console.log("Payment Successsfull");
        console.log("Amount Paid: "+amount);
    }
    catch(error){
        console.log("Payment Failed");
        console.log("Reason: "+error.message);
    }
}
payment(10000,9000);

//custom errors - is created by developers to represent a specific problem in an application
