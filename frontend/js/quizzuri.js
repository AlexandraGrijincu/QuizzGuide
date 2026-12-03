//adresa backend-ului (Spring Boot ruleaza implicit pe portul 8080)
const API = 'http://localhost:8080';

const grid = document.getElementById('grid');             // locul unde apar cardurile cu quiz-uri
const statusmsg = document.getElementById('statusmsg');   // mesajul "se incarca" / "nu ai quiz-uri" / eroare


//citeste utilizatorul salvat la logare (id + rol); daca nu exista returneaza null
function getUser() {
    try {
        return JSON.parse(localStorage.getItem('user'));
    } catch (e) {
        return null;
    }
}

const user = getUser();


//arata un mesaj in locul listei (isError = true => text rosu)
function showStatus(text, isError) {
    statusmsg.textContent = text;
    statusmsg.classList.toggle('error', !!isError);
    statusmsg.hidden = false;
}


//construieste un card pentru un quiz
function createCard(quiz) {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
        <button type="button" class="delete" aria-label="Șterge quizul">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
        </button>
        <h3></h3>
        <button type="button" class="view">Vezi răspunsuri</button>`;

    //textContent nu interpreteaza HTML, deci un nume ciudat de quiz nu strica pagina
    card.querySelector('h3').textContent = quiz.nume;

    // TODO: butonul X (sterge quiz-ul) nu are inca functie
    card.querySelector('.delete').addEventListener('click', () => {});

    // TODO: "Vezi răspunsuri" va deschide pagina cu rezultatele, dupa ce facem partea pentru elevi
    card.querySelector('.view').addEventListener('click', () => {});

    return card;
}


//ia quiz-urile profesorului de la backend si le afiseaza
async function loadQuizzes() {
    showStatus('Se încarcă quiz-urile...', false);
    try {
        //GET /quizzes/teachers/{id}
        const response = await fetch(`${API}/quizzes/teachers/${user.id}`);
        if (!response.ok) throw new Error('Răspuns invalid: ' + response.status);
        const quizzes = await response.json();   // lista de {idquizzuri, idusers, nume}

        grid.innerHTML = '';
        if (quizzes.length === 0) {
            showStatus('Nu ai creat niciun quiz încă. Apasă pe „Creează quiz”.', false);
            return;
        }

        statusmsg.hidden = true;
        quizzes.forEach(quiz => grid.appendChild(createCard(quiz)));

    } catch (error) {
        showStatus('Nu s-a putut realiza conexiunea cu serverul.', true);
        console.error('Eroare:', error);
    }
}


//protectie: doar un profesor logat are voie pe aceasta pagina
if (!user || user.rol !== 'teacher') {
    window.location.href = 'login.html';
} else {
    loadQuizzes();
}
