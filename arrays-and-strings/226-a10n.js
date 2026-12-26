function abbreviate(string) {
    const words = string.split(" ");
    let shortWords = [];
    const endingMark = words[words.length - 1]; 

    for (let i = 0; i < words.length - 1; i++) {
        let word = words[i];

        if(word.length >= 4) {
            if(word.includes("-")){
                let [one, two] = word.split("-");

                one = one.length >= 4 ? shortenWord(one) : one;
                two = two.length >= 4 ? shortenWord(two) : two;

                word = one + "-" + two;
            } else {
                word = shortenWord(word);
            }
            shortWords.push(word);
        }
        
    }
    shortWords.push(endingMark);
    
    return shortWords.join(" ");
}
function shortenWord(word) {
    let wordLength = word.length - 2;
    return word[0] + wordLength + word[word.length - 1]
}
// console.log(shortenWord("elephant"))
// console.log(shortenWord("rides"))
// console.log(shortenWord("really"))


console.log(abbreviate("elephant-rides are really fun!"));
// "e6t-r3s are r4y fun!"
