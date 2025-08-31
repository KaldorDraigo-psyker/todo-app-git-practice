document.addEventListener('DOMContentLoaded', function() {
    const todoForm = document.getElementById('todo-form');
    const todoInput = document.getElementById('todo-input');
    const todoList = document.getElementById('todo-list');

    // Загружаем задачи из localStorage
    let todos = JSON.parse(localStorage.getItem('todos')) || [];

    // Отображаем сохраненные задачи
    function renderTodos() {
        todoList.innerHTML = '';
        todos.forEach((todo, index) => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
            
            li.innerHTML = `
                <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${index})">
                <span class="todo-text">${todo.text}</span>
                <button class="delete-btn" onclick="deleteTodo(${index})">Удалить</button>
            `;
            
            todoList.appendChild(li);
        });
        
        // Сохраняем в localStorage
        localStorage.setItem('todos', JSON.stringify(todos));
    }

    // Добавление новой задачи
    todoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const todoText = todoInput.value.trim();
        if (todoText) {
            todos.push({
                text: todoText,
                completed: false,
                id: Date.now()
            });
            
            todoInput.value = '';
            renderTodos();
        }
    });

    // Переключение статуса задачи
    window.toggleTodo = function(index) {
        todos[index].completed = !todos[index].completed;
        renderTodos();
    };

    // Удаление задачи
    window.deleteTodo = function(index) {
        todos.splice(index, 1);
        renderTodos();
    };

    // Инициализация
    renderTodos();
});
