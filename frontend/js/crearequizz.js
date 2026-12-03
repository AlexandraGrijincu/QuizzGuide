//adresa backend-ului (Spring Boot ruleaza implicit pe portul 8080)
const API = 'http://localhost:8080';

const questionsBox = document.getElementById('questions'); // locul unde apar intrebarile
const quizName = document.getElementById('quiz-name');     // campul cu numele quiz-ului
const ok = document.getElementById('ok');                  // paragraful pentru mesaje
const createBtn = document.getElementById('create');       // butonul "Creeaza quiz"


//citeste utilizatorul salvat la logare (id + rol); daca nu exista returneaza null
function getUser() {
    try {
        return JSON.parse(localStorage.getItem('user'));
    } catch (e) {
        return null;
    }
}

const user = getUser();


//afiseaza un mesaj (verde la succes, rosu la eroare)
function showMessage(text, success) {
    ok.textContent = text;
    ok.className = success ? 'ok success' : 'ok error';
    ok.hidden = false;
}


//construieste un rand de raspuns (bifa pentru "corect" + text); o intrebare poate avea mai multe raspunsuri corecte
function createAnswer() {
    const row = document.createElement('div');
    row.className = 'ans';
    row.innerHTML = `
        <label class="dot-wrap"><input type="checkbox"><span class="dot"></span></label>
        <input type="text" class="ans-text" placeholder="Răspuns" maxlength="200">
        <small class="hint">(corect)</small>
        <button type="button" class="remove" aria-label="Șterge răspunsul">×</button>`;

    //click pe × => scoatem raspunsul si renumerotam
    row.querySelector('.remove').addEventListener('click', () => {
        row.remove();
        refresh();
    });
    return row;
}


//construieste o intrebare noua, cu 2 raspunsuri goale
function createQuestion() {
    const box = document.createElement('section');
    box.className = 'box question';
    box.innerHTML = `
        <div class="q-head">
            <span class="q-label"></span>
            <input type="text" class="q-text" placeholder="Scrie întrebarea" maxlength="300">
            <button type="button" class="remove remove-q" aria-label="Șterge întrebarea">×</button>
        </div>
        <div class="answers"></div>
        <button type="button" class="add-answer" aria-label="Adaugă răspuns">+</button>`;

    const answers = box.querySelector('.answers');
    answers.append(createAnswer(), createAnswer());

    //+ => adauga un raspuns
    box.querySelector('.add-answer').addEventListener('click', () => {
        answers.appendChild(createAnswer());
        refresh();
    });

    //× => sterge intrebarea
    box.querySelector('.remove-q').addEventListener('click', () => {
        box.remove();
        refresh();
    });

    return box;
}


//renumeroteaza intrebarile/raspunsurile si decide care butoane × pot fi folosite
function refresh() {
    const questions = questionsBox.querySelectorAll('.question');
    questions.forEach((q, i) => {
        q.querySelector('.q-label').textContent = `Întrebarea ${i + 1}:`;

        const answers = q.querySelectorAll('.ans');
        answers.forEach((a, j) => {
            a.querySelector('.ans-text').placeholder = `Răspuns ${j + 1}`;
            a.querySelector('.remove').disabled = answers.length <= 2;   // minim 2 raspunsuri
        });

        q.querySelector('.remove-q').disabled = questions.length <= 1;   // minim o intrebare
    });
}


//+ de sub intrebari => adauga o intrebare noua
document.getElementById('add-question').addEventListener('click', () => {
    const q = createQuestion();
    questionsBox.appendChild(q);
    refresh();
    q.scrollIntoView({ behavior: 'smooth', block: 'center' });
});


//la apasarea butonului "Creeaza quiz"
createBtn.addEventListener('click', async () => {
    ok.hidden = true;   // ascunde mesajul de la o incercare anterioara

    //1) verificam numele quiz-ului
    const nume = quizName.value.trim();
    if (!nume) {
        showMessage('Quizul are nevoie de un nume.', false);
        return;
    }

    //2) verificam fiecare intrebare si adunam datele (formatul asteptat de AddQuizzRequest din java)
    const questions = [];
    const items = questionsBox.querySelectorAll('.question');

    for (let i = 0; i < items.length; i++) {
        const text = items[i].querySelector('.q-text').value.trim();
        if (!text) {
            showMessage(`Scrie textul întrebării ${i + 1}.`, false);
            return;
        }

        const answers = [];
        const rows = items[i].querySelectorAll('.ans');
        let hasCorrect = false;

        for (let j = 0; j < rows.length; j++) {
            const answerText = rows[j].querySelector('.ans-text').value.trim();
            if (!answerText) {
                showMessage(`Completează toate răspunsurile de la întrebarea ${i + 1}.`, false);
                return;
            }
            const correct = rows[j].querySelector('input[type="checkbox"]').checked;   // bifat = raspuns corect
            if (correct) hasCorrect = true;
            answers.push({ text: answerText, correct: correct });
        }

        if (!hasCorrect) {
            showMessage(`Bifează cel puțin un răspuns corect la întrebarea ${i + 1}.`, false);
            return;
        }
        questions.push({ text: text, answers: answers });
    }

    //3) trimitem quiz-ul catre backend: POST /quizzes/{id profesor}
    createBtn.disabled = true;   // ca sa nu apese de doua ori
    try {
        const response = await fetch(`${API}/quizzes/${user.id}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ nume: nume, questions: questions })
        });

        const result = await response.json();   // {success, message, id}

        showMessage(result.message, result.success);

        if (result.success) {
            //dupa o secunda ne intoarcem la lista de quiz-uri
            setTimeout(() => { window.location.href = 'quizzuri.html'; }, 1000);
        } else {
            createBtn.disabled = false;
        }

        console.log('Raspuns backend:', result);

    } catch (error) {
        showMessage('Nu s-a putut realiza conexiunea cu serverul.', false);
        createBtn.disabled = false;
        console.error('Eroare:', error);
    }
});


//protectie: doar un profesor logat are voie pe aceasta pagina
if (!user || user.rol !== 'teacher') {
    window.location.href = 'login.html';
} else {
    //pornim cu o intrebare goala
    questionsBox.appendChild(createQuestion());
    refresh();
}
