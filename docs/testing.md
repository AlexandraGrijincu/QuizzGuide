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
