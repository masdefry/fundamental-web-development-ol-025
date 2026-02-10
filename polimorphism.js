class Payment{
    ppn(totalToPay){
        return totalToPay + (totalToPay * 0)
    }
}

class BankTransfer extends Payment{
   ppn(totalToPay){
    return totalToPay + 100; 
   } 
}

class Merchant extends Payment{
    ppn(totalPay){
        return totalPay + 2500; 
    }
}