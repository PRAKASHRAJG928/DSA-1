// function to capitalise a given scentance.
// fucntion to return the count of vowels in a given string.
// function to reverse the scentance. fully reverse
// function to reverse the words of a scentance. Ex=> the sky is blue, blue is sky the.
// function to return the scentance where each cahracters of the words are reversed. Ex=> the sky blue, eht yks eulb.


// ! function to capitalise a given scentance.
function capitalizeSentence(sentence) {
    let words = sentence.toLowerCase().split(' ');
    let capitalizedWords = []; 
    for (let i = 0; i < words.length; i++) {
      let word = words[i];
      if (word.length > 0) {
        let capitalized = word[0].toUpperCase() + word.slice(1);
        capitalizedWords.push(capitalized);
      } else {
        capitalizedWords.push('');
      }
    }
    return capitalizedWords.join(' ');
  }
  console.log(capitalizeSentence("the sky is blue"));
