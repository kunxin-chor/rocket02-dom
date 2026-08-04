// fetch is a built-in function
// it allows us to read the content of external resources IF
// 1. it's accessible via a URL
// 2. the owner of the file has shared it
//
// fetch() does not return the data of the file we are accessing
// it returns a promise
// A promise is a function that is still pending and will eventually return something
const fruits = fetch("https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt");
console.log(fruits);

// when the fruits promise is finished and has something to give back
// (or when it fufils its promise), then the function in the `then` will
// be called
const textPromise = fruits.then(function(response){
    console.log(response);
    return response.text();
})
textPromise.then(function(text){
    console.log(text);
});

console.log("hello world");
console.log("blah blah");