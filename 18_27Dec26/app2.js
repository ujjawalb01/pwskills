let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Operations Successful");
    } else {
        reject("Operations Failed");
    }
});
console.log(myPromise)