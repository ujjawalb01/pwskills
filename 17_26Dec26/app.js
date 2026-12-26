const student = {
    name: "kb",
    age: 20,
    major:"cse"
}
student.displayDetails = function(){
    console.log(`Name: ${this.name}`)
}
student.displayDetails()