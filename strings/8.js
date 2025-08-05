// ! function to reverse the scentance. fully reverse
function reverseSentence(sentence) {
    let reversed = '';
    for (let i = sentence.length - 1; i >= 0; i--) {
        reversed += sentence[i];
    }
    return reversed;
}
console.log(reverseSentence("the sky is blue")); // Output: eulb si yks eht
