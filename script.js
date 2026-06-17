let btn = document.querySelector('#add');
let todoList = document.querySelector('.todoList');
let todos=document.querySelector('.todos')
let inp = document.querySelector('input');
let sel = document.querySelector('select');
let form = document.querySelector('form');
let closeBtn = document.querySelector('#close');
let f = document.querySelector('.form')
let main = document.querySelector('main');
let createTask = document.querySelector('#create');
let dark = document.querySelector('#dark');
let themeicon = document.querySelector('i');
let del = document.querySelector('.delete');

// Event Bubbling- Evenrt travels from target element to the ancestor and the output is Delete clicked(Line->96-98) then Todos then Todo List.

// Event Capturing- Event travels from ancestor to target element when true is set and the output is Todo List then Todos then Delete clicked(Line->96-98).

todoList.addEventListener('click', () => {
    console.log('Todo List');
},true);

todos.addEventListener('click', () => {
    console.log('Todos');
},true);

themeicon.addEventListener('click', () => {
    main.classList.toggle('darkmain');
    todos.classList.toggle('dark');
    todoList.style.color = 'black';
    if (main.classList.contains('darkmain')) {
        themeicon.classList.remove('ri-moon-fill');
        themeicon.classList.add('ri-sun-fill');
        dark.style.backgroundColor = 'white';
    }
    else {
        themeicon.classList.remove('ri-sun-fill');
        themeicon.classList.add('ri-moon-fill');
        dark.style.backgroundColor = '#848484';
    }

})



let id = 1;
closeBtn.addEventListener('click', () => {
    f.style.display = 'none';
})

createTask.addEventListener('click', () => {
    f.style.display = 'flex';
})

form.addEventListener('submit', (e) => {
    e.preventDefault()
    let val = inp.value;
    let opt = sel.value;

    if (val.trim() === '') {
        alert("Please enter a task");
        return;
    } 
    let card = document.createElement('div');
    let heading = document.createElement('h3');
    let category = document.createElement('p');
    let deletebtn = document.createElement('button');
    let edit = document.createElement('button');
    let done = document.createElement('button');
    let info = document.createElement('div');
    let btns = document.createElement('div');

    let headText = document.createTextNode(val);
    let catText = document.createTextNode(opt);
    let delText = document.createTextNode('Delete');
    let editText = document.createTextNode('Edit');
    let doneText = document.createTextNode('Done');
    

    deletebtn.append(delText);
    edit.append(editText);
    done.append(doneText);
    heading.append(headText);
    category.append(catText);
    info.append(heading, category)
    btns.append(deletebtn,edit,done)
    card.append(info, btns);

    todoList.append(card);
    card.setAttribute('data-id',id);
    card.setAttribute('data-status','notF');
    card.setAttribute('data-category', opt);
    card.classList.add('card');
    deletebtn.classList.add('delete')
    edit.classList.add('edit')
    done.classList.add('done')
    btns.classList.add('btns')  
    deletebtn.addEventListener('click', () => {
        console.log('Delete clicked');
    },true)
    inp.value = '';
    id++;
})

todoList.addEventListener('click', (e) => {
    if (e.target.classList.contains('delete')) {
        e.target.closest('.card').remove();
    }

    if (e.target.classList.contains('edit')) {
        const card = e.target.closest('.card');
        let title = card.querySelector('h3');
        let input = document.createElement('input');
        input.value = title.textContent;
        input.setAttribute('value', title.textContent); 
        console.log("Property:", input.value); // Current value entered by the user
        console.log("Attribute:", input.getAttribute("value")); // Original value attribute from HTML
        title.replaceWith(input);
        e.target.textContent = 'Save';
        e.target.classList.remove('edit');
        e.target.classList.add('save');
    }

    else if (e.target.classList.contains('save')) {
        const card = e.target.closest('.card');
        let input = card.querySelector('input');
        let heading = document.createElement('h3');
        heading.textContent = input.value;
        input.replaceWith(heading);
        e.target.textContent = 'Edit';
        e.target.classList.remove('save');
        e.target.classList.add('edit');
    }

    if (e.target.classList.contains('done')) {
        const card = e.target.closest('.card');
        card.classList.toggle('completed');
        card.dataset.status = card.dataset.status === 'notF' ? 'Finished' : 'notF';
    }
    
})


// const input = document.querySelector("#name");

/*
input.value
-------------
Returns the CURRENT value inside the input.
Changes whenever the user types.
*/

// console.log(input.value);

/*
input.getAttribute("value")
---------------------------
Returns the original value attribute
written in the HTML.
Does NOT change when the user types.
*/

// console.log(input.getAttribute("value"));

