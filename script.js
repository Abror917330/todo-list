function addTodo() {
    let task = input.value
    if (task != '') {

        todosArray.unshift ({
            text: task,
            check: false
        })
        input.value = '' 
        renderTodo()   
        localStorage.setItem('todos', JSON.stringify(todosArray))  
    }
}



function doneBtn(e){
    let done = e.target.parentNode.classList.contains('done')

    done
    ? e.target.parentNode.classList.remove('done')
    : e.target.parentNode.classList.add('done')

    let index = e.target.parentNode.id
    let newTodo = [...todosArray] // spread operator
    let element = newTodo[index].check // false
    newTodo[index].check = !element // true

    localStorage.setItem('todos', JSON.stringify(newTodo))

    // todosArray[index].check = !todosArray[index].check
    // localStorage.setItem('todos', JSON.stringify(todosArray))
    // renderTodo()
    this.parentNode.classList.toggle()
}
function clikBtn(e){
    let index = e.target.parentNode.id
    todosArray.splice(index, 1)
    localStorage.setItem('todos', JSON.stringify(todosArray))
    renderTodo() 
    // e.target.parentNode.remove()
}