class Student {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    rewriteName(name) {
        return "hello " + name;
    }
}

const s1 = new Student("Alice", 22);

console.log(s1.name);
console.log(s1.age);
console.log(s1.rewriteName(s1.name));

const s2 = new Student("Bob", 25);

console.log(s2.name);
console.log(s2.age);
console.log(s2.rewriteName(s2.name));