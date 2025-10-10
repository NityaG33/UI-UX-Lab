let tasks = [];

        function addTask() {
            const titleInput = document.getElementById('taskTitle');
            const descInput = document.getElementById('taskDescription');
            
            const title = titleInput.value.trim();
            const description = descInput.value.trim();

            if (title === '') {
                alert('Please enter a task title!');
                return;
            }

            const task = {
                id: Date.now(),
                title: title,
                description: description,
                completed: false
            };

            tasks.push(task);
            renderTasks();

            titleInput.value = '';
            descInput.value = '';
        }

        function renderTasks() {
            const taskList = document.getElementById('taskList');
            
            if (tasks.length === 0) {
                taskList.innerHTML = '<div class="empty-state">No tasks yet. Add your first task above!</div>';
                return;
            }

            taskList.innerHTML = '';

            tasks.forEach(task => {
                const taskDiv = document.createElement('div');
                taskDiv.className = 'task';
                taskDiv.id = `task-${task.id}`;

                const titleClass = task.completed ? 'task-title completed' : 'task-title';
                const descClass = task.completed ? 'task-description completed' : 'task-description';
                const completeBtnText = task.completed ? 'Mark as Incomplete' : 'Mark as Completed';
                const completeBtnClass = task.completed ? 'task-btn complete-btn completed' : 'task-btn complete-btn';

                taskDiv.innerHTML = `
                    <div class="${titleClass}" data-id="${task.id}">${task.title}</div>
                    <div class="${descClass}" data-id="${task.id}">${task.description}</div>
                    <div class="task-buttons">
                        <button class="${completeBtnClass}" onclick="toggleComplete(${task.id})">${completeBtnText}</button>
                        <button class="task-btn edit-btn" onclick="editTask(${task.id})">Edit</button>
                        <button class="task-btn delete-btn" onclick="deleteTask(${task.id})">Delete</button>
                    </div>
                `;

                taskList.appendChild(taskDiv);
            });
        }

        function toggleComplete(id) {
            const task = tasks.find(t => t.id === id);
            if (task) {
                task.completed = !task.completed;
                renderTasks();
            }
        }

        function deleteTask(id) {
            tasks = tasks.filter(t => t.id !== id);
            renderTasks();
        }

        function editTask(id) {
            const task = tasks.find(t => t.id === id);
            if (!task) return;

            const taskDiv = document.getElementById(`task-${id}`);
            const titleDiv = taskDiv.querySelector('.task-title');
            const descDiv = taskDiv.querySelector('.task-description');
            const editBtn = taskDiv.querySelector('.edit-btn');

            if (editBtn.textContent === 'Edit') {
                const titleInput = document.createElement('input');
                titleInput.type = 'text';
                titleInput.className = 'edit-input edit-title';
                titleInput.value = task.title;

                const descInput = document.createElement('textarea');
                descInput.className = 'edit-input';
                descInput.value = task.description;

                titleDiv.replaceWith(titleInput);
                descDiv.replaceWith(descInput);
                editBtn.textContent = 'Save';
            } else {
                const titleInput = taskDiv.querySelector('.edit-title');
                const descInput = taskDiv.querySelector('textarea.edit-input');

                const newTitle = titleInput.value.trim();
                const newDesc = descInput.value.trim();

                if (newTitle === '') {
                    alert('Task title cannot be empty!');
                    return;
                }

                task.title = newTitle;
                task.description = newDesc;
                renderTasks();
            }
        }

        renderTasks();