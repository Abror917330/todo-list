let block = document.createElement('div')
block.classList.add('container')
document.body.append(block)

let h1 = document.createElement('h1')
h1.innerHTML = 'todo-list'
h1.classList.add('text')
block.append(h1)

let block2 = document.createElement('div')
block2.classList.add('mainBlock')
block.append(block2)

let block3 = document.createElement('div')
block3.classList.add('div')
block2.append(block3)

let input = document.createElement('input')
input.classList.add('textIn')
input.placeholder = 'Enter your task'
block3.append(input)

let input2 = document.createElement('input')
input2.classList.add('input2')
input2.setAttribute('type', 'date')
block3.append(input2)

let button = document.createElement('button')
button.classList.add('addBtn')
button.textContent = 'click' 
block3.append(button)

let ul = document.createElement('ul')
ul.classList.add('ul')
block2.append(ul)



