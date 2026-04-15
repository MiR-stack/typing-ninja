
import data from './data.js'

const textPlaceholder = document.querySelector('.text-placeholder');
const textInput = document.querySelector('.text-input');



textPlaceholder.addEventListener('click', ()=>{
    textInput.focus()
})

// handle controlbar
const contrlbar = document.querySelector('.controlbar')
let controlValues = document.querySelector('.control-values')
const time = document.querySelector('.time')
const wordLen = document.querySelector('.word')
let currentValue = 'time'

const  times = [15,30, 60, '2m', '3m']
const wordLengths = [40, 120, 200, 300]


const createElement = (el, className, value) => {
    const element = document.createElement(el)
    
    if(className){
        element.classList = className
    }
    if(value){
        element.textContent = value
    }

    return element
}

function createElements(values, el='button', classList='control-item'){
    return values.map(item=>{
        return createElement(el,classList,item)
    })
}


function createControlValues(control,values){
    if(currentValue === control) return

    controlValues.remove()
    controlValues = createElement('div','control-values')

    const elements = createElements(values)

    const len = elements.length
    for(let i=0;i<len;i++){
        controlValues.appendChild(elements[i])
    }

    contrlbar.appendChild(controlValues)
    currentValue = control
}

time.addEventListener('click', ()=>{

    createControlValues('time', times)
  
})

wordLen.addEventListener('click',()=>{
   createControlValues('word', wordLengths)
})


// handle main part

function getRandomNumber(max){
    return Math.ceil(Math.random()*max)
}

function createPlaceholder(text){
    const elements = createElements(text.split(''),'letter','placeholder-letter')
    let len = elements.length
    for(let i=0;i<len;i++){
        textPlaceholder.appendChild(elements[i])
    }
}


const wordLength = wordLengths[0]

function getWords(words = []){

   while(words.length<wordLength){
    words = [...words, data[getRandomNumber(data.length)]]
   }

   const uniqueWords = [...new Set(words)]

   if(uniqueWords.length<wordLength){
    words = getWords(uniqueWords)
   }else{
    words = uniqueWords
   }

    return words
}

const words = getWords()
const paragraph = words.join(' ')
createPlaceholder(paragraph)


let prevNode;
let prevLen;

textInput.addEventListener('input', (e)=>{
    const text = e.target.value;

    const textLen = text.length

    if(prevLen >= textLen){
        prevNode.classList = ''
    }
    // TODO: complete backspace logic

    const index = textLen - 1
    const textLetter = text[index]
    const paragraphLetter = paragraph[index]

    const node = textPlaceholder.children[index]

    if(paragraphLetter === textLetter){
        node.classList('correct')
    }else if(paragraphLetter === ' '){
        const extraLetter = createElement('letter','extra', textLetter)
        textPlaceholder.insertBefore(extraLetter, node)
    }else{
        node.classList('incorrect')
    }

    prevNode = node
    prevLen = textLen

})
