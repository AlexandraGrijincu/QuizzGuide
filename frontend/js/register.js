const form = document.getElementById('form'); // formularul de inregistrare
const ok = document.getElementById('ok');     // paragraful pentru mesajul de succes


const rules = {
    // Numele: minim 3 caractere (trim() scoate spatiile de la inceput si de la final)
    user:  v => v.trim().length >= 3 || 'Minim 3 caractere.',

    // Emailul: trebuie sa aiba forma text@text.text, fara spatii
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Introdu o adresă de email validă.',

    // Parola: minim 6 caractere
    pass:  v => v.length >= 6 || 'Parola trebuie să aibă minim 6 caractere.'
};


function validate(id) {
    const input = document.getElementById(id);           // input-ul
    const result = rules[id](input.value);               // ruleaza regula pentru acest câmp
    const msg = document.getElementById('e-' + id);      // locul erorii (ex: e-user, e-email)
    const valid = result === true;                       // dacă regula a returnat true, câmpul e valid

    //adauga clasa "invalid" (linie rosie) daca e gresit, o scoate dacă e corect
    input.closest('.field').classList.toggle('invalid', !valid);

    //scrie textul erorii sub camp, sau il goleste daca e valid
    msg.textContent = valid ? '' : result;

    return valid;
}


//validare imediat ce utilizatorul iese din camp (blur), ca sa vada eroarea fara sa apese pe buton
Object.keys(rules).forEach(id =>
    document.getElementById(id).addEventListener('blur', () => validate(id))
);


//la apasarea butonului "Înregistrează-te"
form.addEventListener('submit', async e => {
    e.preventDefault(); // opreste trimiterea normala (care ar reincarca pagina)
    ok.hidden = true;   // ascunde mesajul de succes de la o incercare anterioara

    //valideaza toate campurile (nu se opreste la primul gresit);
    const allValid = Object.keys(rules).map(validate).every(Boolean);
    if (!allValid) return; // daca ceva e gresit, iesim si nu trimitem nimic

    //adunam datele din formular intr-un obiect
    const data = {
        rol: form.rol.value,
        username: form.user.value.trim(),
        email: form.email.value.trim(),
        password: form.pass.value
    };

    //trimitem datele catre backend
    try {
        const response = await fetch('http://localhost:8080/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        //afisam mesajul primit de la backend
        ok.textContent = result.message;
        ok.className = result.success ? 'ok success' : 'ok error';
        ok.hidden = false;

        //daca inregistrarea a reusit
        if (result.success) {
            form.reset();

            //salvam id-ul si rolul utilizatorului
            localStorage.setItem('user', JSON.stringify({ id: result.id, rol: result.rol }));

            //profesorul merge direct pe lista lui de quiz-uri (dupa 1 secunda, ca sa se vada mesajul)
            if (result.rol === 'teacher') {
                setTimeout(() => { window.location.href = 'quizzuri.html'; }, 1000);
            }
            // TODO: pagina pentru elev (rol "pupil")
        }

        console.log('Raspuns backend:', result);

    } catch (error) {
        ok.textContent = 'Nu s-a putut realiza conexiunea cu serverul.';
        ok.className = 'ok error';
        ok.hidden = false;
        console.error('Eroare:', error);
    }
});
