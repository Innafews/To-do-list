document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('todo-form');
    const input = document.getElementById('todo-input');
    const list = document.getElementById('todo-list');

    // 加载本地存储的数据
    loadTodos();

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addTodo(input.value);
        input.value = '';
    });

    list.addEventListener('click', (e) => {
        if (e.target.tagName === 'LI') {
            toggleComplete(e.target);
        } else if (e.target.tagName === 'BUTTON') {
            deleteTodo(e.target.parentElement);
        }
    });

    list.addEventListener('dblclick', (e) => {
        if (e.target.tagName === 'LI') {
            editTodo(e.target);
        }
    });

    function addTodo(text) {
        const li = document.createElement('li');
        li.textContent = text;
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '删除';
        li.appendChild(deleteBtn);
        list.appendChild(li);
        saveTodos();
    }

    function toggleComplete(li) {
        li.classList.toggle('completed');
        saveTodos();
    }

    function deleteTodo(li) {
        li.remove();
        saveTodos();
    }

    function editTodo(li) {
        const newText = prompt('编辑任务:', li.firstChild.textContent);
        if (newText !== null && newText.trim() !== '') {
            li.firstChild.textContent = newText;
            saveTodos();
        }
    }

    function saveTodos() {
        const todos = [];
        list.querySelectorAll('li').forEach(li => {
            todos.push({
                text: li.firstChild.textContent,
                completed: li.classList.contains('completed')
            });
        });
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    function loadTodos() {
        const todos = JSON.parse(localStorage.getItem('todos')) || [];
        todos.forEach(todo => {
            const li = document.createElement('li');
            li.textContent = todo.text;
            if (todo.completed) li.classList.add('completed');
            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = '删除';
            li.appendChild(deleteBtn);
            list.appendChild(li);
        });
    }
});