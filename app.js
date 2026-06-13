// Vibe Coding Playground Presets & Logic

const presets = {
  todo: {
    prompt: "네온 컬러 테마의 투두 리스트 앱을 아주 세련되게 만들어줘.",
    code: `<!-- Neon Todo App -->
<div class="todo-app">
  <h3>⚡ MY TODAY VIBE</h3>
  <div class="todo-input-group">
    <input type="text" id="todo-input" placeholder="새로운 영감을 기록하세요...">
    <button id="add-todo-btn">+</button>
  </div>
  <ul id="todo-list">
    <li><span>✨ 바이브코딩 시작하기</span><button class="delete-btn">&times;</button></li>
    <li><span>🚀 첫 번째 AI 프롬프트 완성하기</span><button class="delete-btn">&times;</button></li>
  </ul>
</div>`,
    render: (container) => {
      container.innerHTML = `
        <div class="mock-todo-wrapper">
          <style>
            .mock-todo-wrapper {
              width: 100%;
              max-width: 320px;
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 20px;
              padding: 1.5rem;
              box-shadow: 0 12px 40px rgba(168, 85, 247, 0.15);
              backdrop-filter: blur(20px);
              -webkit-backdrop-filter: blur(20px);
              font-family: inherit;
            }
            .mock-todo-wrapper h3 {
              font-size: 1.1rem;
              margin-bottom: 1rem;
              color: #ec4899;
              text-shadow: 0 0 10px rgba(236, 72, 153, 0.5);
              font-weight: 700;
              letter-spacing: 0.5px;
            }
            .todo-input-group {
              display: flex;
              gap: 0.5rem;
              margin-bottom: 1rem;
            }
            .todo-input-group input {
              flex-grow: 1;
              background: rgba(255, 255, 255, 0.05);
              border: 1px solid rgba(255, 255, 255, 0.1);
              border-radius: 8px;
              padding: 0.5rem;
              color: #fff;
              font-size: 0.85rem;
              backdrop-filter: blur(5px);
            }
            .todo-input-group input:focus {
              outline: none;
              border-color: #ec4899;
              background: rgba(255, 255, 255, 0.08);
            }
            .todo-input-group button {
              background: linear-gradient(135deg, #a855f7, #ec4899);
              border: none;
              color: white;
              width: 32px;
              height: 32px;
              border-radius: 8px;
              cursor: pointer;
              font-weight: bold;
              display: flex;
              align-items: center;
              justify-content: center;
              box-shadow: 0 4px 15px rgba(236, 72, 153, 0.3);
            }
            .mock-todo-list {
              list-style: none;
              display: flex;
              flex-direction: column;
              gap: 0.5rem;
              max-height: 160px;
              overflow-y: auto;
            }
            .mock-todo-list li {
              display: flex;
              justify-content: space-between;
              align-items: center;
              background: rgba(255, 255, 255, 0.02);
              border: 1px solid rgba(255, 255, 255, 0.05);
              padding: 0.5rem 0.75rem;
              border-radius: 8px;
              font-size: 0.85rem;
              transition: all 0.2s ease;
            }
            .mock-todo-list li:hover {
              background: rgba(255, 255, 255, 0.06);
              border-color: rgba(236, 72, 153, 0.2);
            }
            .mock-todo-list li span {
              cursor: pointer;
            }
            .mock-todo-list li.completed span {
              text-decoration: line-through;
              color: #6b7280;
            }
            .delete-btn {
              background: none;
              border: none;
              color: #ef4444;
              cursor: pointer;
              font-size: 1.1rem;
              line-height: 1;
            }
          </style>
          <h3>⚡ MY TODAY VIBE</h3>
          <div class="todo-input-group">
            <input type="text" id="mock-todo-input" placeholder="새로운 영감을 기록하세요...">
            <button id="mock-add-btn">+</button>
          </div>
          <ul class="mock-todo-list" id="mock-todo-list">
            <li><span>✨ 바이브코딩 시작하기</span><button class="delete-btn">&times;</button></li>
            <li><span>🚀 첫 번째 AI 프롬프트 완성하기</span><button class="delete-btn">&times;</button></li>
          </ul>
        </div>
      `;

      // Wire interactive logic
      const addBtn = container.querySelector('#mock-add-btn');
      const input = container.querySelector('#mock-todo-input');
      const list = container.querySelector('#mock-todo-list');

      const createItem = (text) => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = text;
        span.addEventListener('click', () => {
          li.classList.toggle('completed');
        });
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        delBtn.innerHTML = '&times;';
        delBtn.addEventListener('click', () => {
          li.remove();
        });
        li.appendChild(span);
        li.appendChild(delBtn);
        return li;
      };

      // Add functionality to pre-existing items
      list.querySelectorAll('li').forEach(li => {
        li.querySelector('span').addEventListener('click', () => li.classList.toggle('completed'));
        li.querySelector('.delete-btn').addEventListener('click', () => li.remove());
      });

      const handleAdd = () => {
        const val = input.value.trim();
        if (val) {
          list.appendChild(createItem(val));
          input.value = '';
        }
      };

      addBtn.addEventListener('click', handleAdd);
      input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleAdd();
      });
    }
  },
  timer: {
    prompt: "미니멀한 타이머 웹앱을 만들어줘. 몽환적인 그라데이션이 있으면 좋겠어.",
    code: `<!-- Gradient Focus Timer -->
<div class="gradient-timer">
  <div class="timer-display">25:00</div>
  <div class="timer-controls">
    <button id="timer-toggle">START</button>
    <button id="timer-reset">RESET</button>
  </div>
</div>`,
    render: (container) => {
      container.innerHTML = `
        <div class="mock-timer-wrapper">
          <style>
            .mock-timer-wrapper {
              width: 100%;
              max-width: 320px;
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 24px;
              padding: 2rem;
              text-align: center;
              box-shadow: 0 12px 40px rgba(45, 212, 191, 0.15);
              backdrop-filter: blur(20px);
              -webkit-backdrop-filter: blur(20px);
              font-family: inherit;
            }
            .timer-display {
              font-family: 'Outfit', sans-serif;
              font-size: 3.5rem;
              font-weight: 800;
              background: linear-gradient(135deg, #2dd4bf, #6366f1);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              margin-bottom: 1.5rem;
              letter-spacing: -1px;
            }
            .timer-controls {
              display: flex;
              justify-content: center;
              gap: 1rem;
            }
            .timer-btn {
              background: rgba(255, 255, 255, 0.02);
              border: 1px solid rgba(255, 255, 255, 0.06);
              color: white;
              padding: 0.5rem 1.5rem;
              border-radius: 10px;
              cursor: pointer;
              font-weight: 600;
              font-size: 0.85rem;
              transition: all 0.3s ease;
              backdrop-filter: blur(5px);
            }
            .timer-btn:hover {
              background: rgba(255, 255, 255, 0.06);
              border-color: rgba(255, 255, 255, 0.15);
            }
            .timer-btn.active {
              background: #2dd4bf;
              border-color: #2dd4bf;
              color: #030712;
              box-shadow: 0 0 20px rgba(45, 212, 191, 0.5);
            }
          </style>
          <div class="timer-display" id="mock-timer-display">25:00</div>
          <div class="timer-controls">
            <button class="timer-btn" id="mock-timer-toggle">START</button>
            <button class="timer-btn" id="mock-timer-reset">RESET</button>
          </div>
        </div>
      `;

      const display = container.querySelector('#mock-timer-display');
      const toggle = container.querySelector('#mock-timer-toggle');
      const reset = container.querySelector('#mock-timer-reset');
      
      let timeLeft = 25 * 60;
      let timerId = null;

      const updateDisplay = () => {
        const m = Math.floor(timeLeft / 60).toString().padStart(2, '0');
        const s = (timeLeft % 60).toString().padStart(2, '0');
        display.textContent = `${m}:${s}`;
      };

      const toggleTimer = () => {
        if (timerId) {
          clearInterval(timerId);
          timerId = null;
          toggle.textContent = 'START';
          toggle.classList.remove('active');
        } else {
          toggle.textContent = 'PAUSE';
          toggle.classList.add('active');
          timerId = setInterval(() => {
            if (timeLeft > 0) {
              timeLeft--;
              updateDisplay();
            } else {
              clearInterval(timerId);
              timerId = null;
              toggle.textContent = 'START';
              toggle.classList.remove('active');
            }
          }, 1000);
        }
      };

      const resetTimer = () => {
        clearInterval(timerId);
        timerId = null;
        timeLeft = 25 * 60;
        updateDisplay();
        toggle.textContent = 'START';
        toggle.classList.remove('active');
      };

      toggle.addEventListener('click', toggleTimer);
      reset.addEventListener('click', resetTimer);
    }
  },
  weather: {
    prompt: "세련된 날씨 위젯을 디자인해줘. 유리 질감(Glassmorphism) 효과를 넣어줘.",
    code: `<!-- Glassmorphism Weather Widget -->
<div class="weather-widget">
  <div class="weather-icon">☀️</div>
  <div class="weather-temp">24°C</div>
  <div class="weather-info">Seoul, Clean Sky</div>
</div>`,
    render: (container) => {
      container.innerHTML = `
        <div class="mock-weather-wrapper">
          <style>
            .mock-weather-wrapper {
              width: 100%;
              max-width: 300px;
              background: rgba(255, 255, 255, 0.03);
              border: 1px solid rgba(255, 255, 255, 0.08);
              border-radius: 28px;
              padding: 2rem;
              text-align: center;
              backdrop-filter: blur(24px);
              -webkit-backdrop-filter: blur(24px);
              box-shadow: 0 20px 50px rgba(0,0,0,0.4);
              font-family: inherit;
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 0.5rem;
            }
            .weather-icon {
              font-size: 3.5rem;
              animation: bounce 3s infinite ease-in-out;
            }
            @keyframes bounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-10px); }
            }
            .weather-temp {
              font-family: 'Outfit', sans-serif;
              font-size: 2.5rem;
              font-weight: 800;
              color: #ffffff;
            }
            .weather-city {
              font-size: 1rem;
              font-weight: 600;
              color: var(--accent-teal);
            }
            .weather-desc {
              font-size: 0.85rem;
              color: var(--text-secondary);
            }
          </style>
          <div class="weather-icon">☀️</div>
          <div class="weather-temp">24°C</div>
          <div class="weather-city">Seoul</div>
          <div class="weather-desc">Clean Sky, Gentle Breeze</div>
        </div>
      `;
    }
  }
};

let currentPreset = 'todo';
let isTyping = false;

// Typing Simulator Function
function simulateVibe(key) {
  if (isTyping) return;
  isTyping = true;
  currentPreset = key;

  // Update preset buttons active state
  document.querySelectorAll('.preset-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.preset === key);
  });

  const preset = presets[key];
  const loader = document.getElementById('playground-loader');
  const codeArea = document.getElementById('editor-code');
  const previewBody = document.getElementById('preview-body');

  // Step 1: Prompt is typed in search bar
  const searchInput = document.getElementById('playground-input-field');
  searchInput.value = '';
  
  let pIndex = 0;
  const promptText = preset.prompt;
  
  function typePrompt() {
    if (pIndex < promptText.length) {
      searchInput.value += promptText.charAt(pIndex);
      pIndex++;
      setTimeout(typePrompt, 40);
    } else {
      // Step 2: Show loading/compiling screen
      setTimeout(() => {
        loader.classList.add('active');
        document.getElementById('generation-status').textContent = 'AI 생성하는 중...';
        
        setTimeout(() => {
          loader.classList.remove('active');
          
          // Step 3: Type the code in editor
          codeArea.textContent = '';
          let cIndex = 0;
          const codeText = preset.code;
          
          function typeCode() {
            if (cIndex < codeText.length) {
              codeArea.textContent += codeText.charAt(cIndex);
              cIndex += 3; // Type faster
              codeArea.scrollTop = codeArea.scrollHeight;
              setTimeout(typeCode, 10);
            } else {
              codeArea.textContent = codeText; // Ensure full display
              
              // Step 4: Show rendering complete
              loader.classList.add('active');
              document.getElementById('generation-status').textContent = 'UI 렌더링 중...';
              
              setTimeout(() => {
                loader.classList.remove('active');
                // Render final interactive widget
                preset.render(previewBody);
                isTyping = false;
              }, 600);
            }
          }
          typeCode();
          
        }, 1200);
      }, 500);
    }
  }
  
  typePrompt();
}

// Start simulation on load
document.addEventListener('DOMContentLoaded', () => {
  // Preset buttons event delegation
  document.querySelector('.vibe-presets').addEventListener('click', (e) => {
    const btn = e.target.closest('.preset-btn');
    if (btn && !isTyping) {
      const presetKey = btn.dataset.preset;
      simulateVibe(presetKey);
    }
  });

  // Setup initial state
  simulateVibe('todo');

  // Scroll Animations using Intersection Observer
  const revealElements = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
});
