// Переключення вкладок
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', function() {
        // Прибираємо активний клас з усіх вкладок
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        // Додаємо активний клас на вибрану вкладку
        this.classList.add('active');
        
        // Ховаємо всі контенти вкладок
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        
        // Показуємо контент вибраної вкладки
        const tabId = this.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// Перемикач теми (темна/світла)
const themeSwitch = document.getElementById('themeSwitch');
themeSwitch.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    
    // Змінюємо іконку в залежності від теми
    const moonIcon = themeSwitch.querySelector('.moon');
    if (document.body.classList.contains('dark-mode')) {
        moonIcon.textContent = '☀️';
    } else {
        moonIcon.textContent = '🌙';
    }
});

// Функція для зміни даних учня (для демонстрації)
function changeStudentData() {
    const students = [
        { name: "Олексій Петренко", age: 13 },
        { name: "Марія Іваненко", age: 11 },
        { name: "Андрій Коваль", age: 9 },
        { name: "Софія Данилюк", age: 12 }
    ];
    
    const randomStudent = students[Math.floor(Math.random() * students.length)];
    
    document.getElementById('studentName').textContent = randomStudent.name;
    document.getElementById('studentAge').textContent = randomStudent.age;
    
    // Випадковий прогрес
    const progress = Math.floor(Math.random() * 40) + 60; // 60-99%
    document.getElementById('overallProgress').textContent = progress + '%';
    document.querySelector('.progress').style.width = progress + '%';
}

// Додаємо обробник подвійного кліку на фото профілю
document.querySelector('.profile-image').addEventListener('dblclick', changeStudentData);
