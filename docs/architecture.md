# Diagrama de arhitectura
<img width="1310" height="731" alt="Diagrama" src="https://github.com/user-attachments/assets/59e163c1-ead5-4878-ac79-eda22261ddff" />

# Componente implementate

### Backend
AuthController care gestionează cererile de autentificare ale utilizatorilor.
QuizzController care primește cereri HTTP de tip JSON.
QuizzController momentan are funcționalitățile de a crea un quiz și de a vizualiza toate quiz-urile și vizualizarea quiz-urilor unui profesor.

### Frontend
Utilizatorul poate interacționa cu autentificarea. Dacă utilizatorul este profesor acesta poate să creeze un quiz și să vizualizeze quiz-urile sale.

Conexiunea se realizează prin cererile de tip HTTP de la frontend la backend.
#### Persistența datelor
În baza de date PostgreSQL sunt stocate date despre utilizatori și quiz-uri.

# Descrierea arhitecturii

Această diagramă este arhitectura aplicației QuizzGuide. Aplicația este structurată în două medii principale.
#### Frontend
Tehnologiile folosite pentru Frontend sunt HTMLL, CSS și JavaScript. 

Utilizatorul mai întâi interacționează cu autentificarea. În funcție de rolul utilizatorului, fie profesor sau elev, fluxul redirecționează utilizatorul către Pagina profesor sau Pagina elev.
Acțiunile efectuate în aceste pagini sunt trimise către backedn prin API Service, care funcționează ca legătura dintre Frontend și Backend.
#### Backend
Tehnologiile folosite pentru Backend sunt Spring Boot.

AuthController gestionează cererile de autentificare ale utilizatorilor. QuizzController primește cererile HTTP de tip JSON. 

QuizzService încorporează funcționalitățile principale ale aplicației. Aceste funcționalități sunt adăugare quiz, rezolvare quiz, adăugare elevi, vizualizare note, vizualizare quiz, adăugare feedback. ImportExportCSVService este serviciul prin care se pot importă sau exportă fișiere CSV.
#### Persistența datelor
Baza de date stochează datele aplicației cum ar fi utilizatorii, quiz-urile, notele și feedback-ul.

Fișierele CSV sunt utilizate ca resursă externă pentru operațiunile de import și export de date.
