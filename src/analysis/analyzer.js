import { tokenize } from "./tokenizer";
import { STOP_WORDS } from "./stopwords";
import { stemmer } from 'stemmer';

export function analyze(text){
    // clean the text into list of words
    const words = tokenize(text);

    //prepare an empty list to collect the result
    const result = [];

    //go through every word, one at a time
    for(let i=0; i<words.length; i++){
        //skip stop words but keep on increasin i
        if(STOP_WORDS.has(words[i])){
            continue;
        }

        //keep the word with its original position
        result.push({ term: stemmer(words[i]), position: i });
    }
    //hand back the finished list
    return result;
}