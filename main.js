// === ДАННЫЕ ПОСТОВ ===
const postData = [
  {
    title: "Tor Circuit Compromised",
    author: "relay_7b3f",
    likes: 892,
    description: "Exit node 185.22[.]44 logging .onion traffic. Avoid circuit ID: 0x7A3F.",
    comments: [
      { user: "guard_node", text: "Circuit revoked. Update your guards." },
      { user: "user_anon", text: "How to verify my circuit?" }
    ],
    reposts: 211
  },
  {
    title: "very_important_keys — Full Dump",
    author: "system",
    likes: 2048,
    description: "RSA-4096 private key exposed. All services using this cert are compromised.",
    comments: [
      { user: "admin", text: "KEY REVOKED. NEW CERT DEPLOYED." }
    ],
    reposts: 512
  },
  {
    title: "SSH Brute Force via Tor",
    author: "pentest_lab",
    likes: 341,
    description: "Rate-limited attack using 500 exit nodes. Success on weak passwords (123456, admin).",
    comments: [
      { user: "defender", text: "Use key-based auth + fail2ban." }
    ],
    reposts: 89
  }
];

// === ГЛОБАЛЬНЫЕ ПЕРЕМЕННЫЕ ===
const output = document.getElementById('terminal-output');
const cursor = document.querySelector('.cursor');
const postsContainer = document.getElementById('posts-container');
const typeSound = document.getElementById('type-sound');

let isTyping = false;

// === ФУНКЦИЯ ПЕЧАТИ ПО СИМВОЛУ ===
function typeText(text, callback = null, delay = 30) {
  isTyping = true;
  cursor.style.display = 'inline-block';
  
  let i = 0;
  const interval = setInterval(() => {
    if (i < text.length) {
      output.textContent += text[i];
      output.scrollTop = output.scrollHeight;
      
      // Воспроизводим звук (тихо)
      if (typeSound) {
        typeSound.currentTime = 0;
        typeSound.play().catch(e => console.log("Audio play prevented"));
      }
      
      i++;
    } else {
      clearInterval(interval);
      cursor.style.display = 'none';
      isTyping = false;
      if (callback) setTimeout(callback, 500);
    }
  }, delay);
}

// === СЦЕНАРИЙ ПОДКЛЮЧЕНИЯ К TOR ===
async function simulateTorConnection() {
  const steps = [
    { text: "Starting tor daemon...\n", delay: 0 },
    { text: "Jun 15 03:14:22.123 [notice] Tor 0.4.8.10 running on Linux.\n", delay: 800 },
    { text: "Jun 15 03:14:22.456 [notice] Tor can't help you if you use it wrong!\n", delay: 1200 },
    { text: "Jun 15 03:14:23.001 [notice] Bootstrapped 10%: Finishing handshake with directory server\n", delay: 2000 },
    { text: "Jun 15 03:14:24.321 [notice] Bootstrapped 25%: Loading networkstatus consensus\n", delay: 3500 },
    { text: "Jun 15 03:14:26.789 [notice] Bootstrapped 50%: Loading relay descriptors\n", delay: 5000 },
    { text: "Jun 15 03:14:29.111 [notice] Bootstrapped 75%: Connecting to hidden services\n", delay: 7000 },
    { text: "Jun 15 03:14:32.456 [notice] Bootstrapped 90%: Establishing a Tor circuit\n", delay: 9000 },
    { text: "Jun 15 03:14:35.789 [notice] Bootstrapped 100%: Done\n", delay: 11000 },
    { text: "\n", delay: 12000 },
    { text: "$ ssh -o ProxyCommand='nc -X 5 -x 127.0.0.1:9150 %h %p' user@ftp.darknet.onion\n", delay: 12500 },
    { text: "user@ftp.darknet.onion's password: ********\n", delay: 14000 },
    { text: "Last login: Thu Jun 15 03:10:22 2024 from tor-exit-7b3f.onion\n", delay: 15000 },
    { text: "\n", delay: 16000 },
    { text: "$ cd /var/secure/\n", delay: 16500 },
    { text: "$ ls -la\n", delay: 17500 },
    { text: "total 8\n-r-------- 1 root root 3245 Jun 15 03:00 very_important_keys\n", delay: 18500 },
    { text: "\n", delay: 19500 },
    { text: "$ cat very_important_keys\n", delay: 20000 },
    { text: "-----BEGIN RSA PRIVATE KEY-----\nMIIJKQIBAAKCAgEAu4Vz9...\n...[TRUNCATED FOR SECURITY]...\n-----END RSA PRIVATE KEY-----\n", delay: 21000 },
    { text: "\n[*] Extracting system logs...\n", delay: 23000 }
  ];

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    await new Promise(resolve => setTimeout(resolve, step.delay - (i > 0 ? steps[i - 1].delay : 0)));
    await new Promise(resolve => typeText(step.text, resolve, 25 + Math.random() * 25));
  }

  // Показываем посты
  postsContainer.style.display = 'flex';
  renderPosts();
}

// === РЕНДЕР ПОСТОВ ===
function renderPosts() {
  postData.forEach(post => {
    const postEl = document.createElement('div');
    postEl.className = 'post';
    
    const comments = post.comments.map(c => 
      `<p><span class="user">${c.user}</span>: ${c.text}</p>`
    ).join('');

    postEl.innerHTML = `
      <h2>${post.title}</h2>
      <div class="author">by ${post.author} • ${new Date(Date.now() - Math.random() * 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}</div>
      <p class="description">${post.description}</p>
      <div class="stats">[❤] ${post.likes}  [♺] ${post.reposts}</div>
      ${post.comments.length ? `
        <div class="comments">
          <strong>[-] Comments (${post.comments.length}):</strong>
          ${comments}
        </div>
      ` : ''}
    `;
    postsContainer.appendChild(postEl);
  });
}

// === ЗАПУСК ПРИ ЗАГРУЗКЕ ===
window.addEventListener('load', () => {
  simulateTorConnection();
});