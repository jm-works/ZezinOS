import { createWindow } from '../modules/windowFactory.js';

export function renderAbout() {
    const menuHTML = `
        <div class="menu-item">File</div>
        <div class="menu-item">Edit</div>
        <div class="menu-item">Search</div>
        <div class="menu-item">Help</div>
    `;

    const bodyHTML = `
    <div class="md-content">
            <h1>About Me</h1>
            
            <h3>Who am I?</h3>
            <br>
            <p>Hello, my name is José Matheus, a Computer Science student at Universidade Tiradentes (UNIT) in Aracaju, Brazil, and a developer passionate about <i>retro aesthetics</i> and nostalgic interfaces.</p>

            <hr>

            <h3>Where I've been</h3>
            <br>
            <ul>
                <li><b>Game Developer:</b> Building games and interactive content in Unity.</li>
                <li><b>Software Residency II (UNIT):</b> Back-end developer on <b>Squad 6</b>, the champion team. Built DeneasyBot, a WhatsApp financial assistant, with Java and Spring Boot.</li>
                <li><b>Takeoff Residency (Porto Digital + UNIT):</b> Back-end developer on <b>Squad 19</b>. Built the vehicle, scheduling and SVO APIs for ROTA with TypeScript and Prisma.</li>
            </ul>

            <hr>

            <h3>What are my skills?</h3>
            <br>
            <ul>
                <li><b>Frontend:</b> HTML5, CSS3, JavaScript (ES6+), Canvas API</li>
                <li><b>Backend:</b> Java (Spring Boot), TypeScript (Node.js, Express), Python (Flask)</li>
                <li><b>Databases:</b> PostgreSQL, Prisma</li>
                <li><b>Desktop:</b> Java Swing, Python Tkinter</li>
                <li><b>Game Dev:</b> Unity (C#), C++, Lua</li>
                <li><b>Testing:</b> Vitest, end-to-end scripts</li>
                <li><b>Design:</b> Photoshop</li>
            </ul>

            <hr>

            <h3>Currently</h3>
            <br>
            <ul>
                <li><b>Rebecca SkyLab:</b> My semi-open research lab on flying objects (identified or not). Study notes and small research projects, supervised by Rebecca.</li>
            </ul>

            <hr>

            <h3>My Contacts</h3>
            <br>
            <ul>
                <li>
                    <a href="mailto:jmatheus_vida@outlook.com">Email</a>
                </li>
                <li>
                    <a href="https://github.com/jm-works" target="_blank">GitHub</a>
                </li>
            </ul>
            
            <br>
            <p style="text-align: center; color: #888; font-size: 12px;">
                <i>Made with 💙 by JM | José Matheus</i>
            </p>
        </div>
    `;

    createWindow({
        id: 'window-about',
        title: 'About Me',
        menuBar: menuHTML,
        content: bodyHTML,
        isCentered: false
    });
}