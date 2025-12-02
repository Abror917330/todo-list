let todosArray = JSON.parse(localStorage.getItem('todos'))

button.addEventListener('click', addTodo)

function renderTodo() {
    
    ul.innerHTML = ''

    if (todosArray.length === 0) {
        let empty = document.createElement('p');
        empty.textContent = 'No tasks';
        empty.classList.add('emptyText');
        ul.append(empty);
        return;
    }

    todosArray.map((todo, id ) => {
        let li = document.createElement('li')
        li.classList.add('taskItem')
        li.id = id

        let done = document.createElement('img')
        done.src = './img/image.png'
        done.classList.add('done')
        done.addEventListener('click', doneBtn)

        let done2 = document.createElement('img')
        done2.src = './img/image copy.png'
        done2.classList.add('done')
        done2.addEventListener('click', clikBtn)


        li.append(todo.text)
        li.append(done)
        li.append(done2)
        ul.append(li)
       

    })
}

renderTodo()

