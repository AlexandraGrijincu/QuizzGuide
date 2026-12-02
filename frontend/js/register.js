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
form.addEventListener('submit', e => {
  e.preventDefault(); // opreste trimiterea normala (care ar reincarca pagina)
  ok.hidden = true;   // ascunde mesajul de succes de la o incercare anterioara

  //valideaza toate campurile (nu se opreste la primul gresit);
  const allValid = Object.keys(rules).map(validate).every(Boolean);
  if (!allValid) return; // daca ceva e gresit, iesim si nu trimitem nimic

  //adunam datele din formular intr-un obiect
  const data = {
    rol: form.rol.value,                 
    utilizator: form.user.value.trim(), 
    email: form.email.value.trim(),   
    parola: form.pass.value      
  };

  console.log('Date înregistrare:', data); // deocamdata le afisam in consola (F12)

  //afisează mesajul de succes si goleste formularul
  ok.textContent = 'Cont creat cu succes!';
  ok.hidden = false;
  form.reset();
});