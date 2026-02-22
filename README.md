# Sales Taxes Enterprise - Logic Core 3000

Una soluzione professionale e scalabile al problema delle imposte sulle vendite, progettata con **Next.js 15**, **.NET 9** e i più rigorosi principi di **Clean Architecture**.

## 🚀 Visione Architetturale (Senior Dev Perspective)

Il progetto non è un semplice script di calcolo, ma un sistema progettato per evolvere e scalare, eliminando il debito tecnico tramite scelte ingegneristiche precise.

### 🧠 Backend (.NET 9 - Clean Architecture)
Abbiamo separato le responsabilità in 3 strati distinti per garantire l'indipendenza dai framework e la testabilità totale:

1.  **Domain Layer (Pure Core)**:
    *   **Precisione Monetaria**: Utilizzo esclusivo di `decimal` per evitare errori di approssimazione in virgola mobile.
    *   **Tax Strategy**: Calcolo dell'imposta basato sulla singola unità (arrotondata allo 0.05 superiore) e moltiplicata per la quantità, garantendo conformità al 100% con gli output richiesti.
    *   **Fix Bug Estetico**: Normalizzazione automatica dei nomi (es. *"box of imported chocolates"* diventa *"imported box of chocolates"* come da specifica).
2.  **Application Layer (Nerd-Performance)**:
    *   **Regex Source Generators**: Il parsing dell'input è compilato a compile-time per prestazioni estreme.
    *   **Functional Pipeline**: Utilizzo di LINQ e `StringBuilder` per minimizzare la pressione sul Garbage Collector.
    *   **Dependency Injection**: Regole fiscali iniettate tramite `ITaxConfiguration`.
3.  **Infrastructure (External Rules)**:
    *   **Zero Hardcoding**: Aliquote e beni esenti sono definiti esternamente in `appsettings.json`, rispettando l'Open/Closed Principle (OCP).

### 🎨 Frontend (Next.js 15 + Lucide React)
*   **Observability**: Console di sistema integrata che mostra il ragionamento logico del backend in tempo reale.
*   **Input Validation**: Doppia validazione (FE + BE) con Regex rigorose per impedire inserimenti accorpati o malformati.
*   **Premium UX**: Barra di ricerca intelligente con catalogo prodotti e template rapidi per gli scenari del Kata.

## 🛠️ Come Eseguire (Immediatamente)

### Via Docker (Raccomandato)
Per avviare l'intero ecosistema (BE + FE) come servizio:
```bash
docker compose up --build
```
*   **Frontend**: [http://localhost:3000](http://localhost:3000)
*   **Backend API**: [http://localhost:5010](http://localhost:5010)
*   **Swagger**: [http://localhost:5010/swagger](http://localhost:5010/swagger)

### Via Sviluppo Locale
1.  **Backend**: `cd backend/SalesTaxes.API && dotnet run`
2.  **Frontend**: `cd frontend && npm install && npm run dev`

## 🧪 Validazione e Test
La soluzione è stata validata contro gli scenari di test forniti nel PDF originale.
Esegui i test unitari per confermare la precisione matematica:
```bash
cd backend && dotnet test
```

## ⚖️ Licenza
Distribuito sotto licenza **MIT**.

---
*Sviluppato con focus su Surgical Engineering e Precisione Fiscale.*
