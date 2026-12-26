class Employee {
  // Private method (indicated by the # prefix)
  #calculateSalary() {}

  // Public method
  displaySalary() {
    // Calls the private method internally using 'this'
    console.log(this.#calculateSalary());
  }
}

const emp1 = new Employee();
emp1.displaySalary(); // Logs: undefined
