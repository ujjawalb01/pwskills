// function greet(name,callback){
//     console.log("hello " + name)
//     callback()
// }
// function welcomeMe(){
//     console.log("Welcome to the world of javascript ")
// }
// greet("Ujjawal",welcomeMe)




function loginUser(username, callback) {
    console.log("Checking user Credentials");

    setTimeout(function() {
        console.log("User Logged In");
        callback();
    }, 2000);
}

function showDashboard() {
    console.log("Welcome to the Dashboard");
}

loginUser("Ujjawal", showDashboard);