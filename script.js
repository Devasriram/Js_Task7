//Task 1: Order System (setTimeout)


console.log("Order placed");

setTimeout(()=>{
  console.log("Preparing food");
  
},2000)

setTimeout(()=>{
  console.log("Food ready");
  
},4000)

setTimeout(()=>{
  console.log("Delivered");
  
},5000)


//Task 2: Digital Clock (setInterval)

let count = 0;

let clock = setInterval(() => {

    let now = new Date();
    console.log(now.toLocaleTimeString());

    count++;

    if (count === 10) {
        clearInterval(clock);
        console.log("Clock stopped");
    }

}, 1000);




//Task 3: Callback Hell Simulation


function loginUser(callback) {
    setTimeout(() => {
        console.log("User Logged In");
        callback();
    }, 2000);
}

function getUserData(callback) {
    setTimeout(() => {
        console.log("User Data Fetched");
        callback();
    }, 2000);
}

function getUserPosts(callback) {
    setTimeout(() => {
        console.log("User Posts Fetched");
    }, 2000);
}

loginUser(() => {
    getUserData(() => {
        getUserPosts();
    });
});

//Task 4: Fake API Promise

function getProducts() {
  return new Promise((resolve, reject) => {

    setTimeout(() => {

      let success = true; 

      if (success) {
        resolve([
          { id: 1, name: "Laptop", price: 50000 },
          { id: 2, name: "Mobile", price: 20000 },
          { id: 3, name: "Headphones", price: 2000 }
        ]);
      } else {
        reject("API Failed");
      }

    }, 2000);

  });
}

getProducts()
  .then((products) => {
    console.log("Products:", products);
  })
  .catch((error) => {
    console.log("Error:", error);
  })
  .finally(() => {
    console.log("API request completed");
  });

