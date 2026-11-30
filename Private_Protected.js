//A private member can be accessed only inside the class where it is declared. it cannot access the property from outside and also even from child class
//in JS # symbol to declare private members

class Employee {
  #balance = 5000;

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
      console.log(
        `${amount} amount is deposited and balanace is ${this.balance}`,
      );
    } else {
      console.log("Amount should be more than 0");
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance + -amount;
      console.log(
        ds`${amount} amount is withdraw and balance is ${this.#balance}`,
      );
    } else {
      console.log("Amount should be more than 0");
    }
  }
  checkBalance() {
    console.log(`Total balance:  ${this.#balance}`);
  }
}

let acc1 = new Employee();
acc1.deposit(2000);
acc1.withdraw(300);
acc1.checkBalance();

//Protected - can be access it from own class and child class , but cannot access directly from outside
// _  is used to initialise protected property

class Employee {
  constructor(name, salary) {
    this.name = name;
    this._salary = salary;
  }

  displaySalary() {
    console.log(this._salary);
  }
}

class Manager extends Employee {
  showSalary() {
    console.log(this._salary);
  }
}

let manager1 = new Manager("Gautam", 30000);

manager1.displaySalary();
manager1.showSalary();

console.log(manager1._salary);
