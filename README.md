# FoodCloud

## Bianca Mailat – SIMPRE an I

---

# Link prezentare video

https://youtu.be/4cZtJy0Gv5k


# Link aplicație publicată

https://proiect-cloud-tan.vercel.app/

---

# 1. Introducere

FoodCloud este o aplicație web de tip cloud pentru gestionarea rețetelor culinare. Aplicația permite utilizatorilor să își creeze cont, să se autentifice și să își organizeze propriile rețete într-un mod modern și intuitiv.

Proiectul utilizează tehnologii moderne de dezvoltare web și servicii cloud pentru autentificare, stocarea imaginilor și publicarea aplicației online.

---

# 2. Descriere problemă

Multe persoane își păstrează rețetele în caiete, notițe sau aplicații neorganizate. Problema principală este lipsa unei platforme simple unde utilizatorii să își poată salva și administra rețetele personale într-un mod securizat și accesibil online.

FoodCloud rezolvă această problemă oferind:

* autentificare securizată;
* gestionarea rețetelor personale;
* upload imagini;
* căutare rapidă;
* editare și ștergere rețete;
* acces online din orice browser.

---

# 3. Descriere API

Aplicația utilizează un REST API realizat cu Node.js și Express.js.

Tehnologii utilizate:

* Node.js
* Express.js
* MongoDB Atlas
* Firebase Authentication
* Cloudinary

API-ul gestionează:

* obținerea rețetelor;
* adăugarea rețetelor;
* editarea rețetelor;
* ștergerea rețetelor;
* gestionarea imaginilor.

---

# 4. Flux de date

## Metode HTTP utilizate

* GET `/recipes` – obținerea tuturor rețetelor utilizatorului.

* POST `/recipes` – adăugarea unei rețete noi în baza de date.

* PUT `/recipes/:id` – editarea unei rețete existente.

* DELETE `/recipes/:id` – ștergerea unei rețete.

---

## Exemplu request

POST `/recipes`

```json
{
  "title": "Mămăligă cu brânză și smântână",
  "description": "Rețetă tradițională românească",
  "steps": "Se prepară mămăliga și se servește cu brânză.",
  "imageUrl": "https://..."
}
```

---

## Exemplu response

```json
{
  "_id": "123456",
  "title": "Mămăligă cu brânză și smântână",
  "description": "Rețetă tradițională românească",
  "steps": "Se prepară mămăliga și se servește cu brânză.",
  "imageUrl": "https://..."
}
```

---

## Autentificare și autorizare

Autentificarea utilizatorilor este realizată cu Firebase Authentication folosind email și parolă.

Fiecare utilizator poate vedea și administra doar propriile rețete.

---

# 5. Capturi de ecran aplicație

Capturile de ecran le-am atasat in document pdf

HomePage-ul
![Home]("C:\Users\Bianca\Pictures\Screenshots\homepage.png")

# 6. Referințe

* https://react.dev/
* https://vitejs.dev/
* https://tailwindcss.com/
* https://expressjs.com/
* https://www.mongodb.com/
* https://firebase.google.com/
* https://cloudinary.com/
* https://vercel.com/
* https://render.com/

---
