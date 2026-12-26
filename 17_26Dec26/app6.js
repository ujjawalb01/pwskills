class BankAccount{
    #balance = 1000
    checkBalance(){
        console.log(this.#balance)
    }
}

const account = new BankAccount()

account.checkBalance()
// console.log(account.#balance) // this will throw err