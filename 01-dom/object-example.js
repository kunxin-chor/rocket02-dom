// objects store key/value pairs
// - they can store data (numbers - integers and floats, strings, boolean, array, objects)
// "key/value pair" is also known "properties"
// -objects are also containers for functions
const person  = {
    "firstName":"Tan",
    "lastName":"Ah Kow",
    "age": 32,
    "married": false,
    "hobbies": ["sleeping", "gambling", "drinking"],
    "address": {
        "building":"666",
        "road":"Yishun Ring Road",
        "postalCode":"140666",
        "unitNumber":"13-13"
    },
    printAddress:function() {
        console.log(`${this.firstName} ${this.lastName} stays at ${this.address.road}`);
    }
}
console.log(person.firstName);
console.log(person.address.road);
person.printAddress();