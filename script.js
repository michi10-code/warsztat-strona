// 1. Pobieramy potrzebne elementy ze strony (przycisk, ikonę i całe ciało strony)
const darkModeBtn = document.getElementById('darkModeToggle');
const icon = darkModeBtn.querySelector('i');
const body = document.body;

// 2. Nasłuchujemy zdarzenia 'click' (co ma się stać po kliknięciu w przycisk)
darkModeBtn.addEventListener('click', () => {
    
    // Przełączamy klasę 'dark-mode' na elemencie <body>
    // Jeśli jej nie ma - dodaje ją. Jeśli jest - zabiera.
    body.classList.toggle('dark-mode');
    
    // Zmieniamy ikonkę w zależności od trybu
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});