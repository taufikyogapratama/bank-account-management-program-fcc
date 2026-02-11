class BankAccount {
  constructor() {
    this.balance = 0;
    this.transactions = [];
  }

  deposit(deposit_amount) {
    if (deposit_amount > 0) {
      this.transactions.push({
        type: "deposit",
        amount: deposit_amount,
      });
      this.balance += deposit_amount;
      return `Successfully deposited \$${deposit_amount}. New balance: \$${this.balance}`;
    } else {
      return "Deposit amount must be greater than zero.";
    }
  }

  withdraw(withdrawal_amount) {
    if (withdrawal_amount > 0 && withdrawal_amount <= this.balance) {
      this.transactions.push({
        type: "withdraw",
        amount: withdrawal_amount,
      });
      this.balance -= withdrawal_amount;
      return `Successfully withdrew \$${withdrawal_amount}. New balance: \$${this.balance}`;
    } else {
      return "Insufficient balance or invalid amount.";
    }
  }
  checkBalance() {
    return `Current balance: \$${this.balance}`;
  }
  listAllDeposits() {
    let str_result = "Deposits: ";
    const deposits = this.transactions
      .filter((value) => value.type === "deposit")
      .map((value) => value.amount)
      .join();
    return str_result + deposits;
  }
  listAllWithdrawals() {
    let str_result = "Withdrawals: ";
    const withdrawals = this.transactions
      .filter((value) => value.type === "withdraw")
      .map((value) => value.amount)
      .join();
    return str_result + withdrawals;
  }
}

const myAccount = new BankAccount();
myAccount.deposit(100);
myAccount.deposit(200);
myAccount.deposit(150);
myAccount.withdraw(50);
myAccount.withdraw(100);
