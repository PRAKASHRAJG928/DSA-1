// ! function to reverse the words of a scentance. Ex=> the sky is blue, blue is sky the.
function reverseWords(sentence) {
    let words = sentence.split(' ')
    let reversed = '';
    for (let i = words.length - 1; i >= 0; i--) {
        reversed += words[i];
        if (i !== 0) {
            reversed += ' ';
        }
    }
    return reversed;
}
console.log(reverseWords("the sky is blue")); // Output: blue is sky the