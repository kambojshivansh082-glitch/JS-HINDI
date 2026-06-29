// single ton

// object literals

const mySym = Symbol("Key1")


const Jsuser = {
    name: "Hitesh",
    "full name":"shivansh kamboj",
    mySym: "myKey1",
    age: 18,
    location: "Jaipur",
    email: "shivansh@gmail.com",
    isLoggedIn : false,
    lastLoginDays: ["Monday","Saturday"]
}

console.log(Jsuser.email)
console.log(Jsuser["email"])
console.log(Jsuser["full name"]);
console.log(typeof Jsuser.mySym)//string
console.log(Jsuser[mySym])

Jsuser.email = "shivansh@chatgpt.com"
//Object.freeze(Jsuser)//here juser.email is freeze so email will not change
Jsuser.email = "shivansh@microsoft.com"
console.log(Jsuser);//it will not come in output because of freeze

Jsuser.greeting = function(){
    console.log("Hello");
}

console.log(Jsuser.greeting());


Jsuser.greetingTwo = function(){
    console.log('Hello , ${this.name}');
}

console.log(Jsuser.greeting());
console.log(Jsuser.greetingTwo());

