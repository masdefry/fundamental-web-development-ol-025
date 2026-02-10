class BankAccount{
    accountName = ''; 
    #accountBalance = 0; 

    constructor(_fullName){
        this.accountName = _fullName; 
        Object.freeze(this);
    }

    set saveBalance(_newBalance){
        if(_newBalance <= 0){
            return 'Balance must be greater than 0'
        }else{
            this.#accountBalance = _newBalance;
        }
    }

    get showBalance(){
        return this.#accountBalance
    }
}; 

const nasabah1 = new BankAccount('Immanuel Janis'); 
nasabah1.saveBalance = 25000000; 
console.log(nasabah1)
console.log(nasabah1.showBalance)