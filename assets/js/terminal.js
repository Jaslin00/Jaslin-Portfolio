/**
 * Jaslin Varghese - Cyber Interactive Terminal Emulator
 * Supports commands, history navigation, simulated reconnaissance, and matrix mode.
 */

document.addEventListener('DOMContentLoaded', () => {
  initTerminal();
});

function initTerminal() {
  const terminalBody = document.getElementById('terminalBody');
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const quickBtns = document.querySelectorAll('.quick-cmd-btn');

  if (!terminalBody || !terminalInput || !terminalOutput) return;

  const commandHistory = [];
  let historyIndex = -1;

  const commands = {
    help: () => `
<div class="term-dim">--------------------------------------------------</div>
<div class="term-success">AVAILABLE SYSTEM COMMANDS:</div>
<div class="term-dim">--------------------------------------------------</div>
  <span class="term-cmd">whoami</span>         - Summary profile and engineering background
  <span class="term-cmd">skills</span>         - Technical expertise & cybersecurity toolset
  <span class="term-cmd">projects</span>       - Production & academic projects
  <span class="term-cmd">experience</span>     - Work history & campus leadership
  <span class="term-cmd">certifications</span> - Industry credentials & simulations
  <span class="term-cmd">education</span>      - Academic credentials & institute details
  <span class="term-cmd">resume</span>         - Download official PDF resume
  <span class="term-cmd">recon</span>          - Run simulated network vulnerability audit
  <span class="term-cmd">contact</span>        - Reach out via Email, LinkedIn, or GitHub
  <span class="term-cmd">clear</span>          - Clear the terminal console
<div class="term-dim">--------------------------------------------------</div>
`,

    whoami: () => `
<div class="term-res">
  <strong>JASLIN VARGHESE</strong> — Computer Science & Cyber Security Graduate
  <br>📍 Location: Malappuram, Kerala, India
  <br>🎓 B.Tech in CS & Cyber Security @ University College of Engineering, Thodupuzha (2022–2026)
  <br>🛡️ Core Focus: Network Security, Penetration Testing, Threat Auditing & Intelligent Web Applications
  <br>🚀 Passionate about building secure, resilient backend systems and ethical defense strategies.
</div>
`,

    skills: () => `
<div class="term-res">
  <span class="term-cmd">[SECURITY TOOLS]</span>  Wireshark, Nmap, Burp Suite, Hydra, Autopsy, Recon-ng, Kali Linux
  <br><span class="term-cmd">[LANGUAGES]</span>       Python, C, Java (basic), JavaScript, Dart / Flutter
  <br><span class="term-cmd">[FRAMEWORKS & AI]</span> FastAPI, DistilBERT, PyTorch, PostgreSQL, WebSockets, HTML5/CSS3
  <br><span class="term-cmd">[CORE CS]</span>         Data Structures & Algorithms, DBMS, Operating Systems, Computer Networks
  <br><span class="term-cmd">[DEVELOPER TOOLS]</span> VS Code, Git, GitHub, Linux / Kali CLI
  <br><span class="term-cmd">[AI WORKFLOW]</span>     Cursor AI, Antigravity, ChatGPT, Gemini
</div>
`,

    projects: () => `
<div class="term-res">
  <strong style="color: #00f2fe;">1. AI-Powered Bug Triaging System</strong>
  <br>• Tech: Python, FastAPI, DistilBERT, PyTorch, PostgreSQL, WebSockets, GitHub API
  <br>• Automated bug classification & severity scoring using Zero-Shot NLP with real-time GitHub webhook sync.
  <br>
  <br><strong style="color: #00f2fe;">2. EventHub — College Event Management System</strong>
  <br>• Tech: Python, HTML5, CSS3, JavaScript, PostgreSQL
  <br>• Centralized symposium portal with live scoreboard, workshop registrations & role-based access control (RBAC).
  <br>
  <br><strong style="color: #00f2fe;">3. Network Recon & Stego Audit Lab</strong>
  <br>• Practical security simulations utilizing Nmap, Wireshark packet dissection, Hydra password audits & LSB steganography.
</div>
`,

    experience: () => `
<div class="term-res">
  <span class="term-success">● Cyber Security Intern</span> @ Elevate Labs (May 2025 – Jun 2025 | Remote)
  <br>  - Conducted network reconnaissance using Nmap & Wireshark
  <br>  - Designed simulated phishing campaigns & analyzed user threat vectors
  <br>  - Performed steganographic file inspections & Hydra authentication audits
  <br>
  <span class="term-success">● Flutter Developer Intern</span> @ METALOOP (Jun 2025 | Ernakulam, Kerala)
  <br>  - Engineered UI widgets and implemented state management in agile sprint cycles
  <br>
  <span class="term-success">● Campus Co-Lead</span> @ MuLearn (Feb 2024 – Jan 2025 | UCE)
  <br>  - Directed student chapter of 100+ members, hosted 10+ workshops, grew engagement by 40%
</div>
`,

    certifications: () => `
<div class="term-res">
  🔒 <strong>Mastercard Cyber Security Job Simulation</strong> — Forage (2025)
  <br>🛡️ <strong>Introduction to Critical Infrastructure Protection</strong> — OPSWAT (2025)
  <br>💼 <strong>TCS iON Career Edge — Young Professional</strong> — TCS iON (2025)
</div>
`,

    education: () => `
<div class="term-res">
  🏛️ <strong>B.Tech in Computer Science & Cyber Security</strong> (2022 – 2026)
  <br>   University College of Engineering, Thodupuzha, Kerala
  <br>
  🏛️ <strong>Higher Secondary Education — Science</strong> (2020 – 2022)
  <br>   CHSS, Pothukal, Kerala
</div>
`,

    contact: () => `
<div class="term-res">
  📧 Email: <a href="mailto:jaslinvp2004@gmail.com" style="color: #00f2fe;">jaslinvp2004@gmail.com</a>
  <br>📱 Phone: <a href="tel:+919605983265" style="color: #00f2fe;">+91 96059 83265</a>
  <br>🌐 LinkedIn: <a href="https://linkedin.com/in/jaslin-varghese" target="_blank" style="color: #00f2fe;">linkedin.com/in/jaslin-varghese</a>
  <br>🐙 GitHub: <a href="https://github.com/Jaslin00" target="_blank" style="color: #00f2fe;">github.com/Jaslin00</a>
</div>
`,

    resume: () => {
      window.open('Jaslin_Varghese_Resume.pdf', '_blank');
      return `<div class="term-res">Opening official resume PDF... [<a href="Jaslin_Varghese_Resume.pdf" download="Jaslin_Varghese_Resume.pdf" style="color: #00f2fe; text-decoration: underline;">Click here to Download Directly</a>]</div>`;
    },

    recon: () => {
      setTimeout(() => {
        printLine('[*] Initiating SYN Stealth Scan on target segment 10.0.4.0/24...', 'term-warn');
      }, 300);
      setTimeout(() => {
        printLine('[+] Host 10.0.4.12 is up (0.0024s latency)', 'term-dim');
        printLine('[+] Discovered Open Ports: 22/tcp (ssh), 80/tcp (http), 443/tcp (https), 5432/tcp (postgresql)', 'term-success');
      }, 900);
      setTimeout(() => {
        printLine('[*] Wireshark Packet Sniffer: 148 packets captured, 0 anomalous SYN-flood signatures', 'term-res');
        printLine('[✓] Threat Recon Completed. No critical breach vectors found.', 'term-cmd');
        terminalBody.scrollTop = terminalBody.scrollHeight;
      }, 1600);
      return `<div class="term-res">Spawning automated reconnaissance threads...</div>`;
    },

    clear: () => {
      terminalOutput.innerHTML = '';
      return null;
    }
  };

  function printLine(html, className = '') {
    const div = document.createElement('div');
    div.className = `term-line ${className}`;
    div.innerHTML = html;
    terminalOutput.appendChild(div);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function handleCommand(cmdRaw) {
    const cmd = cmdRaw.trim().toLowerCase();
    if (!cmd) return;

    commandHistory.push(cmdRaw);
    historyIndex = commandHistory.length;

    // Echo input command
    printLine(`<span class="prompt-symbol">visitor@jaslin-sec:~$</span> <span class="term-cmd">${escapeHtml(cmdRaw)}</span>`);

    if (commands[cmd]) {
      const output = commands[cmd]();
      if (output !== null) {
        printLine(output);
      }
    } else {
      printLine(`Command not found: "${escapeHtml(cmd)}". Type <span class="term-cmd">help</span> for available commands.`, 'term-error');
    }

    terminalInput.value = '';
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleCommand(terminalInput.value);
    } else if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = commandHistory[historyIndex];
      }
      e.preventDefault();
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        terminalInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        terminalInput.value = '';
      }
      e.preventDefault();
    }
  });

  // Make terminal body click focus input
  terminalBody.addEventListener('click', () => {
    terminalInput.focus();
  });

  // Quick command buttons
  quickBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const cmd = btn.getAttribute('data-cmd');
      terminalInput.value = cmd;
      handleCommand(cmd);
      terminalInput.focus();
    });
  });

  function escapeHtml(text) {
    return text.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m]));
  }
}
