# Scenarii de testare

### Login
- introducerea unui email invalid
  - date de probă: email: aaa
  - rezultate: Aplicația afișează pe ecran „Introdu o adresă de email validă.”
- introducerea greșită a emailului sau a parolei
  - date de probă: email: test@test.com, parola(greșită): 1
  - rezultate: Aplicația afișează pe ecran „Parola sau Emailul este greșit.”
### Register
- introducerea unei adrese de email invalide
  - date de probă: email: aaa
  - rezultate: Aplicația afișează pe ecran „Introdu o adresă de email validă.”
- introducerea unei parole scurte
  - date de probă: parola: 1
  - rezultate: Aplicația afișază pe ecran „Parola trebuie să aibă minim 6 caractere.”
- introducerea  câmpurilor goale
  - rezultate: Aplicația afișază inconsistențele pe ecran   
### Adăugare quiz
- accesarea paginii de creare quiz fără a fi logat ca profesor
  - date de probă:pagina crearequizz.html deschisă fără logare (sau după logarea cu un cont de elev)
  - rezultate: Aplicația redirecționează utilizatorul către pagina de logare
- lăsarea numelui quiz-ului gol
  - date de probă: nume quiz: (gol)
  - rezultate: Aplicația afișează pe ecran „Quizul are nevoie de un nume.”
- lăsarea unei întrebări goale
  - date de probă: nume quiz: Quiz test, întrebarea 1: (goală)
  - rezultate: Aplicația afișează pe ecran „Scrie textul întrebării 1.”
- lăsarea unui răspuns gol
  - date de probă: nume quiz: Quiz test, întrebarea 1: Capitala României?, răspuns 1: București, răspuns 2: (gol)
  - rezultate: Aplicația afișează pe ecran „Completează toate răspunsurile de la întrebarea 1.”
- nebifarea niciunui răspuns corect
  - date de probă: nume quiz: Quiz test, întrebarea 1: Capitala României?, răspuns 1: București, răspuns 2: Cluj (niciunul bifat)
  - rezultate: Aplicația afișează pe ecran „Bifează cel puțin un răspuns corect la întrebarea 1.”
- crearea unui quiz valid, cu un singur răspuns corect
  - date de probă: nume quiz: Quiz test, întrebarea 1: Capitala României?, răspuns 1: București (corect), răspuns 2: Cluj
  - rezultate: Aplicația afișează „Quizul a fost adaugat cu succes”, apoi redirecționează către lista de quiz-uri, unde apare cardul „Quiz test”
- crearea unui quiz cu mai multe răspunsuri corecte la aceeași întrebare
  - date de probă: nume quiz: Quiz numere, întrebarea 1: Care sunt numere pare?, răspuns 1: 2 (corect), răspuns 2: 4 (corect), răspuns 3: 5
  - rezultate: Aplicația afișează „Quizul a fost adaugat cu succes”, iar în baza de date răspunsurile 2 și 4 au correct = true
- crearea unui quiz cu mai multe întrebări
  - date de probă: nume quiz: Quiz 2 întrebări, două întrebări adăugate cu butonul +, fiecare cu minim 2 răspunsuri și cel puțin unul corect
  - rezultate: Aplicația afișează „Quizul a fost adaugat cu succes”, iar în baza de date apar ambele întrebări legate de quiz
- ștergerea întrebărilor și a răspunsurilor sub limita minimă
  - date de probă: o singură întrebare în pagină, două răspunsuri la o întrebare
  - rezultate: Butoanele × de ștergere nu mai sunt vizibile (rămâne minim o întrebare și minim două răspunsuri)
- crearea unui quiz când serverul este oprit
  - date de probă: backend-ul oprit, quiz valid completat
  - rezultate: Aplicația afișează pe ecran „Nu s-a putut realiza conexiunea cu serverul.”
  ## Testare Postman
```
POST http://localhost:8080/quizzes/1
{
    "nume": "Java Basics",
    "questions": [
        {
            "text": "What keyword is used to inherit a class in Java?",
            "feedback": "Classes use 'extends', while interfaces use 'implements'.",
            "answers": [
                { "text": "extends", "correct": true },
                { "text": "implements", "correct": false },
                { "text": "inherits", "correct": false }
            ]
        },
        {
            "text": "Which primitive type holds true/false?",
            "feedback": "Java uses the full word 'boolean'.",
            "answers": [
                { "text": "bool", "correct": false },
                { "text": "boolean", "correct": true }
            ]
        }
    ]
}
```
```
POST http://localhost:8080/auth/register
{
    "email": "test3@test.com",
    "password": "1234",
    "username": "Hello",
    "rol": "teacher"
}
```
```
POST http://localhost:8080/auth/login
{
    "email": "prof@example.com",
    "password": "1234"
}
```
```
GET http://localhost:8080/quizzes/teachers/1
```
```
GET http://localhost:8080/quizzes/all
```
