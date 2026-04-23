
function person(name, age) {
    this.name = name;
    this.age = age;
}

person.prototype.sayHello = function() {
    console.log("Hello, my name is " + this.name + " and I am " + this.age + " years old.");
};

var person1 = new person("Alice", 30);
var person2 = new person("Bob", 25);

person1.sayHello(); // Output: Hello, my name is Alice and I am 30 years old.
person2.sayHello(); // Output: Hello, my name is Bob and I am 25 years old.

// Adding a new method to the prototype
person.prototype.sayGoodbye = function() {
    console.log("Goodbye from " + this.name + "!");
};

person1.sayGoodbye(); // Output: Goodbye from Alice!
person2.sayGoodbye(); // Output: Goodbye from Bob!

// ============================================
// REAL-TIME EXAMPLE: Bank Account System
// ============================================

function BankAccount(accountHolder, initialBalance) {
    this.accountHolder = accountHolder;
    this.balance = initialBalance;
    this.transactions = [];
    this.createdAt = new Date();
}

// Deposit method
BankAccount.prototype.deposit = function(amount) {
    if (amount > 0) {
        this.balance += amount;
        this.transactions.push({
            type: "DEPOSIT",
            amount: amount,
            timestamp: new Date(),
            balanceAfter: this.balance
        });
        console.log(`✓ ${this.accountHolder} deposited $${amount}. New balance: $${this.balance}`);
    } else {
        console.log("Error: Deposit amount must be positive!");
    }
};

// Withdrawal method
BankAccount.prototype.withdraw = function(amount) {
    if (amount > this.balance) {
        console.log(`Error: Insufficient funds! Available: $${this.balance}`);
    } else if (amount > 0) {
        this.balance -= amount;
        this.transactions.push({
            type: "WITHDRAWAL",
            amount: amount,
            timestamp: new Date(),
            balanceAfter: this.balance
        });
        console.log(`✓ ${this.accountHolder} withdrew $${amount}. New balance: $${this.balance}`);
    } else {
        console.log("Error: Withdrawal amount must be positive!");
    }
};

// Get account statement
BankAccount.prototype.getStatement = function() {
    console.log(`\n========== Account Statement ==========`);
    console.log(`Account Holder: ${this.accountHolder}`);
    console.log(`Current Balance: $${this.balance}`);
    console.log(`Account Created: ${this.createdAt.toLocaleString()}`);
    console.log(`\nTransaction History:`);
    this.transactions.forEach((txn, index) => {
        console.log(`${index + 1}. ${txn.type} - $${txn.amount} at ${txn.timestamp.toLocaleTimeString()} | Balance: $${txn.balanceAfter}`);
    });
    console.log(`======================================\n`);
};

// Real-time demonstration
console.log("\n--- REAL-TIME BANK ACCOUNT DEMO ---\n");
var account1 = new BankAccount("John Doe", 1000);
var account2 = new BankAccount("Jane Smith", 500);

account1.deposit(500);
account1.withdraw(200);
account2.deposit(300);
account2.withdraw(100);
account1.withdraw(2000); // Error: insufficient funds

account1.getStatement();
account2.getStatement();