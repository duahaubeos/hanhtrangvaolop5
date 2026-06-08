// Logic điều khiển ứng dụng Hành Trang Lên Lớp 5
// Phát triển bởi Antigravity

const START_DATE = new Date(2026, 5, 8); // Ngày 08/06/2026 (tháng 6 ứng với index 5 trong JS)
let isParentsCornerUnlocked = false;

function calculateCurrentWeek() {
  const today = new Date();
  const d1 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const d2 = new Date(START_DATE.getFullYear(), START_DATE.getMonth(), START_DATE.getDate());
  
  const diffTime = d1 - d2;
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) {
    return 1; // Chưa đến ngày bắt đầu thì mặc định tuần 1
  }
  
  const week = Math.floor(diffDays / 7) + 1;
  return Math.min(Math.max(week, 1), 8); // Giới hạn từ Tuần 1 đến Tuần 8
}

let currentWeek = 1;
let currentSubject = 'math'; // 'math' hoặc 'vietnamese'
let progress = {};

// Khởi tạo bảng vẽ nháp (Scratchpad)
let canvas, ctx;
let isDrawing = false;
let lastX = 0;
let lastY = 0;

// Khởi tạo Web Audio Context cho âm thanh
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
}

// Hàm phát âm thanh ding-dong chúc mừng hoặc báo sai
function playSound(type) {
  try {
    initAudio();
    if (!audioCtx) return;

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const now = audioCtx.currentTime;

    if (type === 'success') {
      // Âm thanh chúc mừng (Arpeggio thăng hoa)
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15); // E5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.3); // G5
      osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.45); // C6
      
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      
      osc.start(now);
      osc.stop(now + 0.6);
    } else if (type === 'correct') {
      // Âm thanh trả lời đúng ngắn gọn
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now); // D5
      osc.frequency.setValueAtTime(880.00, now + 0.1); // A5
      
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'wrong') {
      // Âm thanh báo sai trầm
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220.00, now); // A3
      osc.frequency.linearRampToValueAtTime(146.83, now + 0.25); // D3
      
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (e) {
    console.log("Audio play failed:", e);
  }
}

// Khởi chạy khi tài liệu sẵn sàng
document.addEventListener("DOMContentLoaded", () => {
  currentWeek = calculateCurrentWeek();
  loadProgress();
  loadStudentName();
  renderJourneyMap();
  setupCanvas();
  loadWeek(currentWeek);
  
  // Lắng nghe sự kiện click tab môn học
  document.getElementById("math-tab").addEventListener("click", () => switchSubject('math'));
  document.getElementById("vn-tab").addEventListener("click", () => switchSubject('vietnamese'));

  // Nút Nộp Bài
  document.getElementById("submit-btn").addEventListener("click", submitHomework);

  // Nút In đề
  document.getElementById("print-btn").addEventListener("click", printActiveWorksheet);

  // Khóa học phụ huynh
  document.getElementById("lock-submit").addEventListener("click", unlockParentsCorner);
  document.getElementById("lock-pass").addEventListener("keypress", (e) => {
    if (e.key === 'Enter') unlockParentsCorner();
  });
  
  // Tải dữ liệu Đáp án cho góc Phụ huynh
  renderParentAnswers();

  // Nút đặt lại bài làm của góc phụ huynh
  const resetBtn = document.getElementById("reset-progress-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", resetWeekProgress);
  }
});

// Lưu trữ & Tải tiến độ học tập từ Local Storage
function loadProgress() {
  // Xóa toàn bộ tiến độ cũ mỗi lần load lại trang - học sinh luôn bắt đầu mới
  localStorage.removeItem("summer_homework_progress_v2");
  localStorage.removeItem("student_name");
  for (let i = 1; i <= 8; i++) {
    progress[i] = {
      math: { completed: false, score: 0, answers: {} },
      vietnamese: { completed: false, score: 0, answers: {} }
    };
  }
  saveProgress();
}

function saveProgress() {
  localStorage.setItem("summer_homework_progress_v2", JSON.stringify(progress));
}

// Vẽ bản đồ hành trình học tập (8 tuần)
function renderJourneyMap() {
  const grid = document.getElementById("journey-grid");
  grid.innerHTML = "";

  const activeWeekCalculated = calculateCurrentWeek();

  for (let w = 1; w <= 8; w++) {
    const node = document.createElement("div");
    
    // Học sinh chỉ có thể làm bài tuần hiện tại (hoặc nếu góc phụ huynh đã mở khóa thì được xem tất cả)
    const isLocked = !isParentsCornerUnlocked && (w !== activeWeekCalculated);
    
    node.className = `week-node ${w === currentWeek ? 'active' : ''} ${isLocked ? 'locked' : ''}`;
    
    // Kiểm tra xem đã làm xong cả hai môn chưa
    const isCompleted = progress[w].math.completed && progress[w].vietnamese.completed;
    if (isCompleted) {
      node.classList.add("completed");
    }

    node.innerHTML = `
      <span class="number">${isLocked ? '🔒' : w}</span>
      <span class="label">Tuần ${w}</span>
      <span class="status-dot">
        ${isCompleted ? '✓' : (w === currentWeek ? '▶' : '')}
      </span>
    `;

    if (!isLocked) {
      node.addEventListener("click", () => {
        selectWeek(w);
      });
    } else {
      node.addEventListener("click", () => {
        showToast(`Tuần ${w} hiện đang khóa. Em chỉ được làm bài tập của tuần hiện tại thôi nhé!`, true);
      });
    }

    grid.appendChild(node);
  }
}

// Chọn tuần học tập trên bản đồ
function selectWeek(w) {
  currentWeek = w;
  renderJourneyMap();
  loadWeek(w);
  showToast(`Đã chuyển sang bài tập Tuần ${w}!`);
}

// Hiển thị thông báo Toast
function showToast(message, isError = false) {
  const alert = document.getElementById("toast-alert");
  alert.innerText = message;
  if (isError) {
    alert.classList.add("error");
  } else {
    alert.classList.remove("error");
  }
  alert.classList.add("show");
  setTimeout(() => {
    alert.classList.remove("show");
  }, 3000);
}

// Thay đổi môn học chủ đề
function switchSubject(subject) {
  currentSubject = subject;
  document.getElementById("math-tab").classList.toggle("active", subject === 'math');
  document.getElementById("vn-tab").classList.toggle("active", subject === 'vietnamese');
  
  document.getElementById("math-content").classList.toggle("active", subject === 'math');
  document.getElementById("vietnamese-content").classList.toggle("active", subject === 'vietnamese');
  
  clearCanvas(); // Xóa nháp khi đổi môn học
}

// Cài đặt Canvas Bảng vẽ nháp
function setupCanvas() {
  canvas = document.getElementById("scratchpad");
  ctx = canvas.getContext("2d");

  // Resize canvas phù hợp kích thước hiển thị thực tế
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Xử lý sự kiện chuột
  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseout', stopDrawing);

  // Xử lý sự kiện cảm ứng (cho iPad/Điện thoại)
  canvas.addEventListener('touchstart', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    startDrawing({ clientX: touch.clientX, clientY: touch.clientY });
  });
  canvas.addEventListener('touchmove', (e) => {
    e.preventDefault();
    const touch = e.touches[0];
    draw({ clientX: touch.clientX, clientY: touch.clientY });
  });
  canvas.addEventListener('touchend', stopDrawing);

  // Nút xóa bảng nháp
  document.getElementById("clear-pad-btn").addEventListener("click", clearCanvas);
}

function resizeCanvas() {
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width;
  canvas.height = rect.height;
  
  // Thiết lập lại nét vẽ
  ctx.strokeStyle = "#4a5568";
  ctx.lineWidth = 2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
}

function startDrawing(e) {
  isDrawing = true;
  initAudio(); // Khởi tạo âm thanh tại lượt tương tác đầu tiên của người dùng
  const rect = canvas.getBoundingClientRect();
  lastX = e.clientX - rect.left;
  lastY = e.clientY - rect.top;
}

function draw(e) {
  if (!isDrawing) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  ctx.beginPath();
  ctx.moveTo(lastX, lastY);
  ctx.lineTo(x, y);
  ctx.stroke();

  lastX = x;
  lastY = y;
}

function stopDrawing() {
  isDrawing = false;
}

function clearCanvas() {
  if (ctx && canvas) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// Tải dữ liệu câu hỏi của một Tuần cụ thể
function loadWeek(weekNum) {
  const weekData = summerHomeworkData.find(w => w.week === weekNum);
  if (!weekData) return;

  // Cập nhật tiêu đề tuần
  document.getElementById("display-week-title").innerText = weekData.title;
  document.getElementById("display-week-focus").innerHTML = `<span class="material-symbols-outlined" style="font-size: 18px; vertical-align: middle;">menu_book</span> ${weekData.focus}`;

  // Tải tiến độ lưu sẵn
  const savedAnswers = progress[weekNum];

  // 1. Dựng bài tập Toán
  const mathContainer = document.getElementById("math-questions-list");
  mathContainer.innerHTML = "";

  weekData.math.forEach((q, index) => {
    const qCard = document.createElement("div");
    qCard.className = `question-card math-q level-${q.level || 'other'}`;
    qCard.id = `card_${q.id}`;

    let inputHtml = "";
    
    if (q.type === "multiple-choice") {
      inputHtml = `<div class="options-list">`;
      q.options.forEach((opt, oIndex) => {
        const optionLetter = String.fromCharCode(65 + oIndex); // A, B, C, D
        const isSelected = savedAnswers.math.answers[q.id] === oIndex;
        inputHtml += `
          <div class="option-item ${isSelected ? 'selected' : ''}" onclick="selectOption('${q.id}', ${oIndex}, 'math')">
            <span class="option-marker">${optionLetter}</span>
            <span>${opt}</span>
          </div>
        `;
      });
      inputHtml += `</div>`;
    } else if (q.type === "fill-in-the-blank") {
      const val = savedAnswers.math.answers[q.id] || "";
      inputHtml += `
        <div class="blank-input-wrapper">
          <input type="text" class="blank-input" placeholder="Điền kết quả..." value="${val}" onchange="saveAnswerText('${q.id}', this.value, 'math')">
        </div>
      `;
    } else if (q.type === "written") {
      const val = savedAnswers.math.answers[q.id] || "";
      const isImg = val.startsWith("data:image");
      const textVal = isImg ? "" : val;
      
      inputHtml += `
        <div class="blank-input-wrapper">
          <p style="font-size: 0.9rem; color: #718096; margin-bottom: 5px; font-style: italic;">Học sinh làm bài vào vở rồi chụp ảnh tải lên, hoặc gõ câu trả lời vào ô bên dưới:</p>
          <div style="margin-bottom: 12px;">
            <input type="file" accept="image/*" class="image-upload-input" style="display:none;" id="file_${q.id}" onchange="handleImageUpload('${q.id}', this)">
            <button type="button" class="upload-btn" id="upload_btn_${q.id}" onclick="document.getElementById('file_${q.id}').click()">
              <span class="material-symbols-outlined" style="font-size: 18px; vertical-align: middle;">add_a_photo</span> Chụp/Tải ảnh bài làm
            </button>
            <div class="image-preview-container" id="preview_${q.id}">
              ${isImg ? `
                <div class="preview-item">
                  <img src="${val}" style="max-width: 100%; max-height: 200px; border-radius: 8px; margin-top: 10px; border: 1px solid #cbd5e0;">
                  <button type="button" class="remove-img-btn" onclick="removeUploadedImage('${q.id}')">Xóa ảnh</button>
                </div>
              ` : ''}
            </div>
          </div>
          <textarea class="written-textarea" id="text_${q.id}" placeholder="Hoặc gõ bài giải của em vào đây..." onchange="saveAnswerText('${q.id}', this.value, 'math')">${textVal}</textarea>
        </div>
      `;
    }

    qCard.innerHTML = `
      <div class="question-num">Bài ${index + 1} (${q.type === 'multiple-choice' ? 'Trắc nghiệm' : (q.type === 'fill-in-the-blank' ? 'Điền số' : 'Tự luận')})</div>
      <div class="question-text">${q.questionText}</div>
      ${inputHtml}
      <div class="explanation-box" id="exp_${q.id}">
        <strong>Đáp án đúng:</strong> ${q.type === 'multiple-choice' ? String.fromCharCode(65 + q.correctAnswer) + '. ' + q.options[q.correctAnswer] : q.correctAnswer}<br>
        <strong>Lời giải chi tiết:</strong> ${q.explanation}
      </div>
    `;
    mathContainer.appendChild(qCard);
  });

  // 2. Dựng bài tập Tiếng Việt
  const vnContainer = document.getElementById("vn-questions-list");
  vnContainer.innerHTML = "";

  // Thêm văn bản đọc hiểu
  const passageHtml = `
    <div class="reading-passage-box">
      <div class="reading-passage-text">${weekData.vietnamese.readingPassage}</div>
    </div>
  `;
  vnContainer.innerHTML = passageHtml;

  // Thêm các câu hỏi đọc hiểu (10 câu trắc nghiệm)
  weekData.vietnamese.questions.forEach((q, index) => {
    const qCard = document.createElement("div");
    qCard.className = `question-card vn-q level-${q.level || 'other'}`;
    qCard.id = `card_${q.id}`;

    let inputHtml = "";
    
    if (q.type === "multiple-choice") {
      inputHtml = `<div class="options-list">`;
      q.options.forEach((opt, oIndex) => {
        const optionLetter = String.fromCharCode(65 + oIndex); // A, B, C, D
        const isSelected = savedAnswers.vietnamese.answers[q.id] === oIndex;
        inputHtml += `
          <div class="option-item ${isSelected ? 'selected' : ''}" onclick="selectOption('${q.id}', ${oIndex}, 'vietnamese')">
            <span class="option-marker">${optionLetter}</span>
            <span>${opt}</span>
          </div>
        `;
      });
      inputHtml += `</div>`;
    } else if (q.type === "fill-in-the-blank") {
      const val = savedAnswers.vietnamese.answers[q.id] || "";
      inputHtml += `
        <div class="blank-input-wrapper">
          <input type="text" class="blank-input" placeholder="Điền từ cần tìm..." value="${val}" onchange="saveAnswerText('${q.id}', this.value, 'vietnamese')">
        </div>
      `;
    }

    qCard.innerHTML = `
      <div class="question-num">Câu ${index + 1} (Trắc nghiệm Đọc hiểu)</div>
      <div class="question-text">${q.questionText}</div>
      ${inputHtml}
      <div class="explanation-box" id="exp_${q.id}">
        <strong>Đáp án đúng:</strong> ${q.type === 'multiple-choice' ? String.fromCharCode(65 + q.correctAnswer) + '. ' + q.options[q.correctAnswer] : q.correctAnswer}<br>
        <strong>Lời giải chi tiết:</strong> ${q.explanation}
      </div>
    `;
    vnContainer.appendChild(qCard);
  });

  // 3. Thêm phần Luyện từ và câu (Ngữ pháp & Từ vựng)
  if (weekData.vietnamese.grammar) {
    const grammarHeader = document.createElement("h3");
    grammarHeader.className = "section-subtitle";
    grammarHeader.style.margin = "25px 0 15px 0";
    grammarHeader.style.color = "var(--primary-color)";
    grammarHeader.style.borderLeft = "4px solid var(--secondary-color)";
    grammarHeader.style.paddingLeft = "10px";
    grammarHeader.innerText = "Luyện từ và câu & Điền từ";
    vnContainer.appendChild(grammarHeader);

    weekData.vietnamese.grammar.forEach((q, index) => {
      const qCard = document.createElement("div");
      qCard.className = `question-card vn-q level-${q.level || 'other'}`;
      qCard.id = `card_${q.id}`;

      let inputHtml = "";
      if (q.type === "multiple-choice") {
        inputHtml = `<div class="options-list">`;
        q.options.forEach((opt, oIndex) => {
          const optionLetter = String.fromCharCode(65 + oIndex);
          const isSelected = savedAnswers.vietnamese.answers[q.id] === oIndex;
          inputHtml += `
            <div class="option-item ${isSelected ? 'selected' : ''}" onclick="selectOption('${q.id}', ${oIndex}, 'vietnamese')">
              <span class="option-marker">${optionLetter}</span>
              <span>${opt}</span>
            </div>
          `;
        });
        inputHtml += `</div>`;
      } else if (q.type === "fill-in-the-blank") {
        const val = savedAnswers.vietnamese.answers[q.id] || "";
        inputHtml += `
          <div class="blank-input-wrapper">
            <input type="text" class="blank-input" placeholder="Điền câu trả lời..." value="${val}" onchange="saveAnswerText('${q.id}', this.value, 'vietnamese')">
          </div>
        `;
      } else if (q.type === "written") {
        const val = savedAnswers.vietnamese.answers[q.id] || "";
        const isImg = val.startsWith("data:image");
        const textVal = isImg ? "" : val;
        inputHtml += `
          <div class="blank-input-wrapper">
            <p style="font-size: 0.9rem; color: #718096; margin-bottom: 5px; font-style: italic;">Học sinh chụp ảnh bài làm tải lên, hoặc gõ câu trả lời xuống dưới:</p>
            <div style="margin-bottom: 12px;">
              <input type="file" accept="image/*" class="image-upload-input" style="display:none;" id="file_${q.id}" onchange="handleImageUpload('${q.id}', this)">
              <button type="button" class="upload-btn" id="upload_btn_${q.id}" onclick="document.getElementById('file_${q.id}').click()">
                <span class="material-symbols-outlined" style="font-size: 18px; vertical-align: middle;">add_a_photo</span> Chụp/Tải ảnh bài làm
              </button>
              <div class="image-preview-container" id="preview_${q.id}">
                ${isImg ? `
                  <div class="preview-item">
                    <img src="${val}" style="max-width: 100%; max-height: 200px; border-radius: 8px; margin-top: 10px; border: 1px solid #cbd5e0;">
                    <button type="button" class="remove-img-btn" onclick="removeUploadedImage('${q.id}')">Xóa ảnh</button>
                  </div>
                ` : ''}
              </div>
            </div>
            <textarea class="written-textarea" id="text_${q.id}" placeholder="Hoặc gõ câu trả lời của em vào đây..." onchange="saveAnswerText('${q.id}', this.value, 'vietnamese')">${textVal}</textarea>
          </div>
        `;
      }

      qCard.innerHTML = `
        <div class="question-num">Bài Luyện từ & Câu ${index + 1} (${q.type === 'multiple-choice' ? 'Trắc nghiệm' : (q.type === 'fill-in-the-blank' ? 'Tự điền' : 'Viết câu')})</div>
        <div class="question-text">${q.questionText}</div>
        ${inputHtml}
        <div class="explanation-box" id="exp_${q.id}">
          <strong>Đáp án đúng:</strong> ${q.type === 'multiple-choice' ? String.fromCharCode(65 + q.correctAnswer) + '. ' + q.options[q.correctAnswer] : q.correctAnswer}<br>
          <strong>Lời giải chi tiết:</strong> ${q.explanation}
        </div>
      `;
      vnContainer.appendChild(qCard);
    });
  }

  // 4. Thêm câu hỏi Tập làm văn
  const essayCard = document.createElement("div");
  essayCard.className = "question-card vn-q essay-card";
  const essayVal = savedAnswers.vietnamese.answers[`w${weekNum}_essay`] || "";
  
  let rubricListHtml = "";
  weekData.vietnamese.writingRubric.forEach(r => {
    rubricListHtml += `<li>${r}</li>`;
  });

  essayCard.innerHTML = `
    <div class="question-num">Tập làm văn (Tự luận)</div>
    <div class="question-text">${weekData.vietnamese.writingPrompt}</div>
    <div class="blank-input-wrapper">
      <p style="font-size: 0.9rem; color: #718096; margin-bottom: 5px; font-style: italic;">Học sinh chụp ảnh bài làm văn tải lên, hoặc gõ văn bản trực tiếp bên dưới:</p>
      <div style="margin-bottom: 12px;">
        <input type="file" accept="image/*" class="image-upload-input" style="display:none;" id="file_w${weekNum}_essay" onchange="handleImageUpload('w${weekNum}_essay', this)">
        <button type="button" class="upload-btn" id="upload_btn_w${weekNum}_essay" onclick="document.getElementById('file_w${weekNum}_essay').click()">
          <span class="material-symbols-outlined" style="font-size: 18px; vertical-align: middle;">add_a_photo</span> Chụp/Tải ảnh bài viết
        </button>
        <div class="image-preview-container" id="preview_w${weekNum}_essay">
          ${essayVal.startsWith("data:image") ? `
            <div class="preview-item">
              <img src="${essayVal}" style="max-width: 100%; max-height: 200px; border-radius: 8px; margin-top: 10px; border: 1px solid #cbd5e0;">
              <button type="button" class="remove-img-btn" onclick="removeUploadedImage('w${weekNum}_essay')">Xóa ảnh</button>
            </div>
          ` : ''}
        </div>
      </div>
      <textarea class="written-textarea" id="text_w${weekNum}_essay" placeholder="Hoặc gõ bài làm văn của em vào đây..." onchange="saveAnswerText('w${weekNum}_essay', this.value, 'vietnamese')">${essayVal.startsWith("data:image") ? "" : essayVal}</textarea>
    </div>
    <div class="writing-rubric-box">
      <div class="rubric-title">
        <span class="material-symbols-outlined" style="color: #b7791f;">fact_check</span>
        Hướng dẫn chấm điểm và tự đánh giá bài viết:
      </div>
      <ul class="rubric-list">
        ${rubricListHtml}
      </ul>
    </div>
  `;
  vnContainer.appendChild(essayCard);

  // Hiển thị điểm số hiện có nếu tuần này đã được nộp bài trước đó
  updateSidebarStats();

  // Khóa thay đổi nếu đã nộp bài
  const isCompleted = savedAnswers[currentSubject].completed;
  const allInputs = document.querySelectorAll(".homework-panel input, .homework-panel textarea");
  allInputs.forEach(input => {
    input.disabled = isCompleted;
  });

  const allOptions = document.querySelectorAll(".option-item");
  allOptions.forEach(opt => {
    if (isCompleted) {
      opt.style.pointerEvents = "none";
      opt.style.opacity = "0.8";
    }
  });

  const allUploadBtns = document.querySelectorAll(".homework-panel .upload-btn, .homework-panel .remove-img-btn");
  allUploadBtns.forEach(btn => {
    if (isCompleted) {
      btn.style.display = "none";
    }
  });
}

// Xử lý click chọn phương án trắc nghiệm
function selectOption(questionId, optionIndex, subject) {
  initAudio();
  if (progress[currentWeek][subject].completed) {
    showToast("Bài làm đã được nộp! Em không thể sửa câu trả lời nữa.", true);
    return;
  }
  const weekAnswers = progress[currentWeek][subject].answers;
  weekAnswers[questionId] = optionIndex;
  saveProgress();

  // Đổi màu giao diện nút chọn ngay lập tức
  const card = document.getElementById(`card_${questionId}`);
  if (card) {
    const options = card.querySelectorAll(".option-item");
    options.forEach((opt, oIndex) => {
      opt.classList.toggle("selected", oIndex === optionIndex);
    });
  }
}

// Lưu trữ câu trả lời tự luận / điền từ khi nhập liệu thay đổi
function saveAnswerText(questionId, textVal, subject) {
  if (progress[currentWeek][subject].completed) {
    return;
  }
  const weekAnswers = progress[currentWeek][subject].answers;
  weekAnswers[questionId] = textVal.trim();
  saveProgress();
}

// Tải ảnh tự luận lên bằng HTML5 Canvas và nén nhỏ lại để giảm dung lượng tải
function handleImageUpload(qId, input) {
  const file = input.files[0];
  if (!file) return;

  const subject = currentSubject;
  if (progress[currentWeek][subject].completed) {
    showToast("Bài làm đã được nộp! Em không thể tải ảnh khác nữa.", true);
    return;
  }

  const reader = new FileReader();
  reader.onload = function(e) {
    const img = new Image();
    img.onload = function() {
      // Giới hạn chiều rộng/dài tối đa 600px để giữ dung lượng siêu nhỏ (~20-50KB)
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;
      const max_size = 600;
      if (width > height) {
        if (width > max_size) {
          height *= max_size / width;
          width = max_size;
        }
      } else {
        if (height > max_size) {
          width *= max_size / height;
          height = max_size;
        }
      }
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      
      const compressedBase64 = canvas.toDataURL("image/jpeg", 0.7);
      
      const weekAnswers = progress[currentWeek][subject].answers;
      weekAnswers[qId] = compressedBase64;
      saveProgress();
      
      // Xóa nội dung văn bản tương ứng nếu có
      const textInput = document.getElementById(`text_${qId}`);
      if (textInput) textInput.value = "";

      const previewContainer = document.getElementById(`preview_${qId}`);
      if (previewContainer) {
        previewContainer.innerHTML = `
          <div class="preview-item">
            <img src="${compressedBase64}" style="max-width: 100%; max-height: 200px; border-radius: 8px; margin-top: 10px; border: 1px solid #cbd5e0;">
            <button type="button" class="remove-img-btn" onclick="removeUploadedImage('${qId}')">Xóa ảnh</button>
          </div>
        `;
      }
      showToast("Tải ảnh bài làm lên thành công!");
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function removeUploadedImage(qId) {
  const subject = currentSubject;
  if (progress[currentWeek][subject].completed) return;
  
  const weekAnswers = progress[currentWeek][subject].answers;
  weekAnswers[qId] = "";
  saveProgress();
  
  const previewContainer = document.getElementById(`preview_${qId}`);
  if (previewContainer) {
    previewContainer.innerHTML = "";
  }
  showToast("Đã xóa ảnh bài làm.");
}

// Cập nhật thống kê hiển thị ở bảng thành tích bên cạnh
function updateSidebarStats() {
  const currentStat = progress[currentWeek];
  const weekData = summerHomeworkData.find(w => w.week === currentWeek);
  if (!weekData) return;

  const totalMath = weekData.math.filter(q => q.type !== 'written').length;
  const totalVn = weekData.vietnamese.questions.length + (weekData.vietnamese.grammar ? weekData.vietnamese.grammar.filter(q => q.type !== 'written').length : 0);
  
  // Math
  const mathStatus = document.getElementById("math-status-badge");
  if (currentStat.math.completed) {
    mathStatus.innerHTML = `
      <div class="trophy-badge" style="background-color: #f0fff4; border: 1px solid #c6f6d5;">
        <span class="trophy-icon" style="color: #38a169;">🏆</span>
        <div class="trophy-details">
          <h4 style="color: #276749;">Đã nộp bài</h4>
          <p>Bài làm đã gửi về cho cô giáo</p>
        </div>
      </div>
    `;
  } else {
    mathStatus.innerHTML = `
      <div class="trophy-badge">
        <span class="trophy-icon" style="color: #cbd5e0;">🔒</span>
        <div class="trophy-details">
          <h4>Chưa nộp bài</h4>
          <p>Môn Toán học (${totalMath} câu)</p>
        </div>
      </div>
    `;
  }

  // Vietnamese
  const vnStatus = document.getElementById("vn-status-badge");
  if (currentStat.vietnamese.completed) {
    vnStatus.innerHTML = `
      <div class="trophy-badge" style="background-color: #f0f4ff; border: 1px solid #c3dafe;">
        <span class="trophy-icon" style="color: #3182ce;">🏆</span>
        <div class="trophy-details">
          <h4 style="color: #2b6cb0;">Đã nộp bài</h4>
          <p>Bài làm đã gửi về cho cô giáo</p>
        </div>
      </div>
    `;
  } else {
    vnStatus.innerHTML = `
      <div class="trophy-badge">
        <span class="trophy-icon" style="color: #cbd5e0;">🔒</span>
        <div class="trophy-details">
          <h4>Chưa nộp bài</h4>
          <p>Môn Tiếng Việt (${totalVn} câu)</p>
        </div>
      </div>
    `;
  }

  // Tiến trình tổng thể (Tỷ lệ phần trăm làm xong trên 8 tuần)
  let completedCount = 0;
  for (let w = 1; w <= 8; w++) {
    if (progress[w].math.completed && progress[w].vietnamese.completed) {
      completedCount++;
    }
  }
  const percent = Math.round((completedCount / 8) * 100);
  document.getElementById("progress-percent").innerText = `${percent}%`;
  document.getElementById("progress-bar-fill").style.width = `${percent}%`;
}

// Nộp bài và chấm điểm tự động
function submitHomework() {
  const studentNameInput = document.getElementById("student-name");
  const studentName = studentNameInput ? studentNameInput.value.trim() : "";
  if (!studentName) {
    showToast("Vui lòng điền họ và tên học sinh ở trên cùng trước khi nộp bài!", true);
    if (studentNameInput) studentNameInput.focus();
    return;
  }

  const weekData = summerHomeworkData.find(w => w.week === currentWeek);
  if (!weekData) return;

  const currentStat = progress[currentWeek][currentSubject];
  const userAnswers = currentStat.answers;

  // 1. Kiểm tra xem học sinh đã làm đầy đủ bài chưa (bao gồm cả tự luận và trắc nghiệm)
  let hasUnanswered = false;

  if (currentSubject === 'math') {
    // Với môn Toán: Kiểm tra toàn bộ bài từ trắc nghiệm đến tự luận
    weekData.math.forEach(q => {
      const userAns = userAnswers[q.id];
      if (userAns === undefined || userAns === null || String(userAns).trim() === "") {
        hasUnanswered = true;
      }
    });
  } else {
    // Với môn Tiếng Việt: Kiểm tra toàn bộ bài từ trắc nghiệm đến tự luận luyện từ và câu
    const readingQs = weekData.vietnamese.questions;
    readingQs.forEach(q => {
      const userAns = userAnswers[q.id];
      if (userAns === undefined || userAns === null || String(userAns).trim() === "") {
        hasUnanswered = true;
      }
    });

    if (weekData.vietnamese.grammar) {
      weekData.vietnamese.grammar.forEach(q => {
        const userAns = userAnswers[q.id];
        if (userAns === undefined || userAns === null || String(userAns).trim() === "") {
          hasUnanswered = true;
        }
      });
    }

    // Tập làm văn
    const essayVal = userAnswers[`w${currentWeek}_essay`];
    if (essayVal === undefined || essayVal === null || String(essayVal).trim() === "") {
      hasUnanswered = true;
    }
  }

  if (hasUnanswered) {
    showToast("Em cần làm đầy đủ tất cả các câu hỏi (kể cả phần tự luận/tải ảnh) mới có thể nộp bài!", true);
    playSound("wrong");
    return; // Dừng nộp bài!
  }

  // 2. Chấm điểm tự động và gửi kết quả (Chỉ tính điểm phần trắc nghiệm + điền số)
  let totalQuestions = 0;
  let correctCount = 0;

  if (currentSubject === 'math') {
    const questionsToGrade = weekData.math.filter(q => q.type !== 'written');
    totalQuestions = questionsToGrade.length;

    questionsToGrade.forEach(q => {
      const userAns = userAnswers[q.id];
      if (q.type === 'multiple-choice') {
        if (userAns === q.correctAnswer) {
          correctCount++;
        }
      } else if (q.type === 'fill-in-the-blank') {
        const cleanUser = String(userAns || "").trim().toLowerCase();
        const cleanCorrect = String(q.correctAnswer).trim().toLowerCase();
        if (cleanUser === cleanCorrect) {
          correctCount++;
        }
      }
    });

  } else {
    const questionsToGrade = [
      ...weekData.vietnamese.questions,
      ...(weekData.vietnamese.grammar ? weekData.vietnamese.grammar.filter(q => q.type !== 'written') : [])
    ];
    totalQuestions = questionsToGrade.length;

    questionsToGrade.forEach(q => {
      const userAns = userAnswers[q.id];
      if (q.type === 'multiple-choice') {
        if (userAns === q.correctAnswer) {
          correctCount++;
        }
      } else if (q.type === 'fill-in-the-blank') {
        const cleanUser = String(userAns || "").trim().toLowerCase().replace(/\s+/g, ' ');
        const cleanCorrect = String(q.correctAnswer).trim().toLowerCase().replace(/\s+/g, ' ');

        if (cleanUser === cleanCorrect || cleanCorrect.includes(cleanUser) && cleanUser.length > 2) {
          correctCount++;
        }
      }
    });
  }

  // Cập nhật dữ liệu tiến trình
  currentStat.completed = true;
  currentStat.score = correctCount;
  saveProgress();
  
  // Vẽ lại map và stats
  renderJourneyMap();
  updateSidebarStats();

  // Khóa các ô nhập liệu và click chuột ngay lập tức
  const allInputs = document.querySelectorAll(".homework-panel input, .homework-panel textarea");
  allInputs.forEach(input => {
    input.disabled = true;
  });
  const allOptions = document.querySelectorAll(".option-item");
  allOptions.forEach(opt => {
    opt.style.pointerEvents = "none";
    opt.style.opacity = "0.8";
  });

  const allUploadBtns = document.querySelectorAll(".homework-panel .upload-btn, .homework-panel .remove-img-btn");
  allUploadBtns.forEach(btn => {
    btn.style.display = "none";
  });

  // Gửi kết quả về hệ thống của cô giáo
  sendHomeworkToTeacher(studentName, currentWeek, currentSubject, correctCount, totalQuestions, userAnswers);

  showToast("Chúc mừng! Em đã hoàn thành và nộp bài làm về cho cô giáo thành công! 🎉");
  playSound("success");
  triggerConfetti();
}

// Hiệu ứng pháo hoa chúc mừng (Confetti tự chế để giữ tính di động không cần thư viện bên ngoài)
function triggerConfetti() {
  const canvasConfetti = document.createElement("canvas");
  canvasConfetti.style.position = "fixed";
  canvasConfetti.style.top = "0";
  canvasConfetti.style.left = "0";
  canvasConfetti.style.width = "100%";
  canvasConfetti.style.height = "100%";
  canvasConfetti.style.pointerEvents = "none";
  canvasConfetti.style.zIndex = "99999";
  document.body.appendChild(canvasConfetti);

  const cCtx = canvasConfetti.getContext("2d");
  canvasConfetti.width = window.innerWidth;
  canvasConfetti.height = window.innerHeight;

  const particles = [];
  const colors = ["#ff7b54", "#ffb295", "#4b86b4", "#fbd46d", "#2ec1ac", "#e94560"];

  for (let i = 0; i < 120; i++) {
    particles.push({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2 - 50,
      radius: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 12 + 6,
      gravity: 0.35,
      opacity: 1,
      decay: Math.random() * 0.015 + 0.015
    });
  }

  function animate() {
    cCtx.clearRect(0, 0, canvasConfetti.width, canvasConfetti.height);
    
    let active = false;
    particles.forEach(p => {
      if (p.opacity > 0) {
        active = true;
        p.x += Math.cos(p.angle) * p.speed;
        p.y += Math.sin(p.angle) * p.speed + p.gravity;
        p.speed *= 0.98; // Lực cản không khí
        p.gravity += 0.05;
        p.opacity -= p.decay;
        
        cCtx.beginPath();
        cCtx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        cCtx.fillStyle = p.color;
        cCtx.globalAlpha = p.opacity;
        cCtx.fill();
      }
    });

    if (active) {
      requestAnimationFrame(animate);
    } else {
      document.body.removeChild(canvasConfetti);
    }
  }

  animate();
}

// Mở khóa Góc Phụ huynh bằng mật khẩu
function unlockParentsCorner() {
  const enteredPass = document.getElementById("lock-pass").value;
  if (enteredPass === summerHomeworkAnswers.unlockCode) {
    isParentsCornerUnlocked = true;
    document.getElementById("parents-lock-screen").style.display = "none";
    document.getElementById("parents-unlocked").classList.add("show");
    showToast("Đã mở khóa thành công Góc Phụ Huynh! Đang hiển thị đáp án và thang điểm.");
    playSound("correct");
    renderJourneyMap(); // Vẽ lại bản đồ để mở khóa tất cả các tuần cho giáo viên
  } else {
    showToast("Mật mã chưa chính xác. Xin vui lòng kiểm tra lại!", true);
    playSound("wrong");
  }
}

// Đặt lại tiến trình tuần hiện tại (Phục vụ giáo viên/phụ huynh test bài làm lại)
function resetWeekProgress() {
  if (confirm("Bạn có chắc chắn muốn đặt lại bài làm của tuần này để làm lại từ đầu không?")) {
    const savedAnswers = progress[currentWeek];
    if (savedAnswers) {
      savedAnswers.math.completed = false;
      savedAnswers.math.score = 0;
      savedAnswers.math.answers = {};
      
      savedAnswers.vietnamese.completed = false;
      savedAnswers.vietnamese.score = 0;
      savedAnswers.vietnamese.answers = {};
      
      saveProgress();
      loadWeek(currentWeek);
      renderJourneyMap();
      updateSidebarStats();
      showToast("Đã đặt lại thành công! Bạn có thể làm lại và chọn lại đáp án.");
    }
  }
}

// Tạo bảng Đáp án chi tiết cho Góc phụ huynh
function renderParentAnswers() {
  const container = document.getElementById("parents-answers-container");
  container.innerHTML = "";

  for (let w = 1; w <= 8; w++) {
    const ansWeek = summerHomeworkAnswers.weeks[w];
    const weekTitle = summerHomeworkData.find(d => d.week === w).title;
    
    const wBox = document.createElement("div");
    wBox.className = "answer-key-week";
    
    let mathHtml = `<p><strong>Môn Toán:</strong></p>`;
    ansWeek.math.forEach(item => {
      mathHtml += `<div class="answer-key-item"><strong>${item.q}:</strong> ${item.a}</div>`;
    });

    let vnHt = `<p style="margin-top:10px;"><strong>Môn Tiếng Việt:</strong></p>`;
    ansWeek.vietnamese.forEach(item => {
      vnHt += `<div class="answer-key-item"><strong>${item.q}:</strong> ${item.a}</div>`;
    });

    wBox.innerHTML = `
      <h4>${weekTitle}</h4>
      ${mathHtml}
      ${vnHt}
    `;
    container.appendChild(wBox);
  }
}

// Dựng phiên bản in Worksheet Tuần hiện tại
function printActiveWorksheet() {
  const weekData = summerHomeworkData.find(w => w.week === currentWeek);
  if (!weekData) return;

  // Dựng Header in
  const printHeader = document.getElementById("print-header-content");
  printHeader.innerHTML = `
    <table class="print-meta-table" style="width: 100%; border-collapse: collapse; margin-bottom: 10px;">
      <tr>
        <td style="width: 55%; vertical-align: top; border: none; padding: 0;">
          <div style="font-weight: bold; font-size: 11pt;">TRƯỜNG TH NGÔI SAO HOÀNG MAI</div>
          <div style="font-size: 10pt; margin-top: 5px;">Lớp: 4C</div>
          <div style="font-size: 10pt; margin-top: 5px;">Họ và tên: .........................................................</div>
        </td>
        <td style="width: 45%; text-align: right; vertical-align: top; border: none; padding: 0;">
          <div style="font-weight: bold; font-size: 11pt;">ĐỀ LUYỆN TẬP HÈ - TUẦN ${currentWeek}</div>
          <div style="font-size: 10pt; margin-top: 5px;">Năm học: 2025 - 2026</div>
          <div style="font-size: 10pt; margin-top: 5px;">Môn: Toán & Tiếng Việt - Lớp 4</div>
          <div style="font-size: 10pt; margin-top: 5px; font-weight: bold;">GVCN: Nguyễn Thị Thu Cúc</div>
        </td>
      </tr>
    </table>
    
    <table class="print-grade-table" style="width: 100%; border-collapse: collapse; margin-top: 15px; margin-bottom: 15px;">
      <tr>
        <td style="width: 20%; text-align: center; font-weight: bold; border: 1px solid black; padding: 6px; font-size: 10pt;">Điểm</td>
        <td style="width: 80%; text-align: center; font-weight: bold; border: 1px solid black; padding: 6px; font-size: 10pt;">Nhận xét của giáo viên</td>
      </tr>
      <tr style="height: 55px;">
        <td style="border: 1px solid black;"></td>
        <td style="border: 1px solid black; font-size: 9pt; padding: 5px; vertical-align: top; color: #555;">
          <div style="margin-top: 2px;">........................................................................................................................................</div>
          <div style="margin-top: 8px;">........................................................................................................................................</div>
        </td>
      </tr>
    </table>

    <div style="font-size: 9.5pt; font-style: italic; margin-bottom: 15px; border-bottom: 1px solid black; padding-bottom: 8px;">
      * Nội dung kiến thức trọng tâm: ${weekData.focus}
    </div>
  `;

  // Thiết lập các khu vực viết ô ly trên giấy in cho học sinh
  // Lấy toàn bộ thẻ câu hỏi để bổ sung dòng kẻ viết ô ly trên trang in nếu cần
  const cards = document.querySelectorAll(".question-card");
  cards.forEach(card => {
    // Xóa tất cả dòng kẻ cũ trước đó nếu có
    const oldLines = card.querySelectorAll(".print-write-lines");
    oldLines.forEach(l => l.remove());

    // Nếu là câu hỏi tự luận (viết giải thích) thì chèn thêm dòng kẻ ô ly khi in
    const isWritten = card.querySelector(".written-textarea") !== null;
    const isEssay = card.classList.contains("essay-card");
    
    if (isWritten) {
      const lines = document.createElement("div");
      lines.className = "print-write-lines";
      if (isEssay) {
        lines.classList.add("writing-essay-lines");
      }
      card.appendChild(lines);
    }
  });

  // Gọi lệnh in của trình duyệt
  window.print();
}

// Cấu hình URL Google Sheets API của cô giáo tại đây
const TEACHER_SHEET_API = "https://script.google.com/macros/s/AKfycbyfkogdPFnQ4XJ3i1yicRhE6wLzPc1utlc1uyi2QqlEmNofskiNOq3Oi7HjOZi0Gy6A/exec"; // Giáo viên copy URL Web App của Google Apps Script dán vào đây để nhận bài

// Quản lý tên học sinh
function saveStudentName(name) {
  localStorage.setItem("student_name", name.trim());
}

function loadStudentName() {
  const name = localStorage.getItem("student_name") || "";
  const inputEl = document.getElementById("student-name");
  if (inputEl) {
    inputEl.value = name;
  }
}

// Gửi kết quả bài làm của học sinh về Google Sheet của cô giáo
function sendHomeworkToTeacher(studentName, week, subject, score, totalQuestions, answers) {
  if (!TEACHER_SHEET_API) {
    console.log("Chưa cấu hình TEACHER_SHEET_API để gửi bài về cho giáo viên.");
    return;
  }

  // Tách riêng: câu trắc nghiệm/điền số, tự luận văn bản, và hình ảnh
  let mcqSummary = "";
  let writtenSummary = "";
  const imageList = []; // [{ questionId, base64 }]

  for (const [qId, ans] of Object.entries(answers)) {
    if (ans === undefined || ans === null || String(ans).trim() === "") continue;

    const ansStr = String(ans);
    if (ansStr.startsWith("data:image")) {
      // Đây là ảnh
      imageList.push({ questionId: qId, base64: ansStr });
    } else if (typeof ans === 'number') {
      // Trắc nghiệm: lưu chỉ số index -> hiển thị là A/B/C/D
      const letter = String.fromCharCode(65 + ans);
      mcqSummary += `[${qId}]: ${letter}\n`;
    } else {
      // Tự luận văn bản
      writtenSummary += `[${qId}]: ${ansStr}\n`;
    }
  }

  const payload = {
    studentName: studentName,
    week: `Tuần ${week}`,
    subject: subject === 'math' ? 'Toán học' : 'Tiếng Việt',
    score: `${score}/${totalQuestions}`,
    mcqAnswers: mcqSummary.trim(),
    writtenAnswers: writtenSummary.trim(),
    images: imageList, // Mảng ảnh base64, GAS sẽ lưu vào Google Drive
    timestamp: new Date().toLocaleString("vi-VN")
  };

  fetch(TEACHER_SHEET_API, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(payload)
  })
  .then(() => {
    showToast("Đã gửi kết quả bài làm của em về cho cô giáo! 📬");
  })
  .catch((error) => {
    console.error("Lỗi gửi bài làm:", error);
    showToast("Gửi bài thất bại. Vui lòng kiểm tra lại kết nối mạng!", true);
  });
}
