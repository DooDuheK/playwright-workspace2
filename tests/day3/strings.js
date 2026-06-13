function anagrams(string1,string2){
    let normalise =str => str.toLowerCase().split("").sort().join("")

    console.log(normalise(string1))
   
    if(normalise (string1) === normalise (string2)){
        return "the given words are anagram"
    } else {
        return "the given words are not an anagram"
    }
}

console.log(anagrams("listen","silent"))


let word1="find"
let word2="dinf"

console.log(word1); 
console.log(word2); 

let normalize = str => str.toLowerCase().split("").sort().join("")

console.log(normalize(word1)); 
console.log(normalize(word2)); 

