[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/7LzBu2L3)
[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=21969051&assignment_repo_type=AssignmentRepo)

# React Native: Field Notes

## Cel

Stwórz podstawową aplikację mobilną w **React Native (React)**, która wykorzystuje **natywną funkcję urządzenia** oraz **komunikuje się z API**. Aplikacja ma mieć **3–4 widoki**.

## Zakres i wymagania funkcjonalne

- **Natywna funkcja (min. 1):** wybierz i uzasadnij (np. aparat/kamera, lokalizacja GPS, wibracje/haptics, pliki/galeria).
- **API (min. 1 endpoint):** odczyt lub zapis danych (publiczne lub własne/mock).
- **Widoki (3–4):**
  1. **Lista notatek** (tytuł, data, miniaturka/znacznik lokalizacji).
  2. **Szczegóły notatki** (opis, zdjęcie/pozycja, akcje).
  3. **Dodaj/Edytuj** (formularz: tytuł, opis, dodaj zdjęcie **lub** pobierz lokalizację).
  4. _(Opcjonalnie)_ **Ustawienia/O aplikacji** (akcenty dostępności, info o wersji).
- **Stan:** lokalny lub prosty store; brak trwałego storage wymagany, ale dopuszczalny.
- **Dostępność:** podstawowe etykiety i rozmiary celów dotyku (~44–48 px).

## Testowanie lokalne (w trakcie developmentu)

- Uruchom na **urządzeniu/emulatorze**.
- Pokaż: dodanie notatki, użycie **natywnej funkcji** (np. zrobienie zdjęcia lub pobranie GPS), wyświetlenie listy i szczegółów.
- Pokaż komunikację z **API** (np. pobranie listy lub zapis nowej notatki).
- Zweryfikuj: błędy/edge cases (brak uprawnień, brak internetu).

PRZETESTOWANO W EMULATORZE ANDROID (ANDROID STUDIO)


## Definition of Done (DoD)

- [x] 3–4 kompletne widoki zgodne z opisem.
- [x] Użyta co najmniej **1 natywna funkcja**.
- [x] Integracja z **API** (co najmniej 1 żądanie).
- [x] Czytelny UI + podstawowa dostępność.
- [x] Aktualizacja `README.md` z opisem funkcji i sposobem testowania.
- [x] Min. 3 logiczne commity.

## Co zostało zrobione

- Aplikacja React Native z 3 widokami: lista notes, szczegóły note, dodawanie note, edytowanie note
- Natywna funkcja: pobieranie lokalizacji GPS
- Komunikacja z API (JSONPlaceholder (https://jsonplaceholder.typicode.com/posts)): pobieranie notes
- Stany ładowania, błąd, pusty
- Zrobione zgondie z wymaganiami dostępności
- Nawigacja między widokami

## Zrzuty ekranu: 

- Lista notes
  
![img.png](img.png)

- Szczegóły note
  
![img_1.png](img_1.png)

- Edytowanie note
  
![img_2.png](img_2.png)

- Dodawanie note z lokalizacją
  
![img_4.png](img_4.png)

- Pobranie lokalizacji
  
![img_3.png](img_3.png)

- Po dodaniu
  
![img_5.png](img_5.png)

- Brak internetu
![img_6.png](img_6.png)

- Brak uprawnień
![img_7.png](img_7.png)
