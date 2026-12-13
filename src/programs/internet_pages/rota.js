export const rotaPage = {
    title: "ROTA — Fleet Management & SVO",
    date: "December 13, 2026",
    theme: 'theme-hypnospace',
    content: `
<center>
    <img src="https://raw.githubusercontent.com/FSPH-SQD19/GestaoDeFrota-FSPH/master/FrontEnd/public/pwa-192.png" width="96" style="border: 3px ridge #FF00FF; margin-bottom: 10px;" alt="ROTA logo">
    <h1>ROTA — Fleet Management &amp; SVO</h1>
</center>

Welcome to **ROTA**! The system that keeps track of every vehicle, every driver, and every shift at a public health foundation, so nobody has to do it on a spreadsheet that crashes every Monday.
<br>
---

### About the Project

ROTA was developed by **Squad 19** during Takeoff, a Software residency program by Porto Digital and Universidade Tiradentes (UNIT), for the Fundação de Saúde Parreiras Horta (FSPH).

The system brings administrative fleet management and Death Verification Service (SVO) operations together through a web interface, an API, and a database.

---

### The Forge (Project Stack)

* **Front-end:** React and Vite.
* **Back-end:** Node.js, TypeScript, Express, Prisma, PostgreSQL with PostGIS, and Zod.
* **Maps and Routing:** MapLibre and OSRM.
* <span style="text-decoration: line-through red; text-decoration-thickness: 2px;">**The Front-end:** Yes, it's React. No, I didn't touch it. My vanilla hands remain clean.</span>

---

### My Role (Back-end)

* **Vehicles and Documents:** Vehicle registration, filtered listings, validation, and management of registration certificates (CRLV), vehicle taxes (IPVA), and insurance. Vehicles with expired documents cannot be allocated during trip approval.
* **Trip Requests:** Creation and listing of travel requests through the API.
* **SVO Scheduling:** Driver, vehicle, and shift assignments, including scheduling conflict validation and suspension status for inactive drivers or vehicles.
* **Refueling:** Authorized fuel station support and driver-submitted refueling records linked to ongoing trips or collection operations.
* **External SVO Portal:** Attendant triage, requests for additional information, rejection with justification, and forwarding to managers for approval or rejection.

---

### The Boss Fight: Two Managers, One Request

The highlight of my work was the idempotent conversion of an approved external request into a <code>ChamadoSvo</code> record. The operation runs inside a database transaction with a row-level lock, preserving the original protocol and SLA without automatically dispatching a vehicle.

I validated it by firing two manager approvals at the same request simultaneously against a local PostgreSQL instance. The result? One service call, no duplicates. Apparently, even managers have to wait their turn.

---

### Testing (Trust No One, Especially Your Own Code)

* **Vitest:** Unit and API route tests covering business rules and validation.
* **End-to-end testing:** Node.js scripts against the real API and PostgreSQL database, covering vehicle documents, scheduling, refueling, and the external SVO portal.
* **Manual concurrency check:** Simultaneous manager approvals run locally to confirm the row-level lock prevents duplicate service calls.

<br>
<center>
    <a href="https://github.com/FSPH-SQD19/GestaoDeFrota-FSPH" target="_blank" style="text-decoration: none;">
            ACCESS GITHUB REPOSITORY</a>
    <br>
    <i>Copyright © 2026 JM-WORKS Inc. No duplicate service calls were harmed in the making of this page. Mostly because they never existed.</i>
    <br><br>
</center>

<center style="margin-top: 20px; opacity: 0.6;">
    <img src="https://cyber.dabamos.de/88x31/amatsuki.gif">
    <img src="https://cyber.dabamos.de/88x31/coco_cade.gif">
</center>

    `
};