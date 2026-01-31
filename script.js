class TodoApp {

    constructor() {
        this.tasks = this.loadTasks();
        this.currentFilter = "all";
        this.initElements();
        this.addListeners();
        this.render();
    }

    initElements() {
        this.taskInput = document.getElementById("taskInput");
        this.addBtn = document.getElementById("addBtn");
        this.taskList = document.getElementById("taskList");
        this.clearAllBtn = document.getElementById("clearAllBtn");

        this.filterBtns = document.querySelectorAll(".filter-btn");

        this.totalEl = document.getElementById("totalTasks");
        this.pendingEl = document.getElementById("pendingTasks");
        this.completedEl = document.getElementById("completedTasks");
    }

    addListeners() {

        this.addBtn.addEventListener("click", () => this.addTask());

        this.taskInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") this.addTask();
        });

        this.filterBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                this.filterBtns.forEach(b => b.classList.remove("active"));
                e.target.classList.add("active");
                this.currentFilter = e.target.dataset.filter;
                this.render();
            });
        });

        this.clearAllBtn.addEventListener("click", () => this.clearCompleted());
    }

    loadTasks() {
        const data = localStorage.getItem("todoTasks");
        return data ? JSON.parse(data) : [];
    }

    saveTasks() {
        localStorage.setItem("todoTasks", JSON.stringify(this.tasks));
    }

    addTask() {

        const text = this.taskInput.value.trim();

        if (text === "") return;

        const task = {
            id: Date.now(),
            text,
            completed: false
        };

        this.tasks.unshift(task);
        this.taskInput.value = "";

        this.saveTasks();
        this.render();
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        task.completed = !task.completed;
        this.saveTasks();
        this.render();
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.saveTasks();
        this.render();
    }

    clearCompleted() {
        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasks();
        this.render();
    }

    getFilteredTasks() {
        if (this.currentFilter === "pending")
            return this.tasks.filter(t => !t.completed);

        if (this.currentFilter === "completed")
            return this.tasks.filter(t => t.completed);

        return this.tasks;
    }

    updateStats() {

        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;
        const pending = total - completed;

        this.totalEl.textContent = total;
        this.completedEl.textContent = completed;
        this.pendingEl.textContent = pending;

        this.clearAllBtn.disabled = completed === 0;
    }

    render() {

        const filtered = this.getFilteredTasks();

        this.taskList.innerHTML = "";

        filtered.forEach(task => {

            const li = document.createElement("li");
            li.className = `task-item ${task.completed ? "completed" : ""}`;
            li.dataset.id = task.id;

            li.innerHTML = `
                <div class="task-checkbox"></div>
                <span class="task-text">${task.text}</span>
                <button class="delete-btn">Delete</button>
            `;

            li.querySelector(".task-checkbox").onclick = () => this.toggleTask(task.id);
            li.querySelector(".task-text").onclick = () => this.toggleTask(task.id);
            li.querySelector(".delete-btn").onclick = () => this.deleteTask(task.id);

            this.taskList.appendChild(li);
        });

        this.updateStats();
    }
}

new TodoApp();
