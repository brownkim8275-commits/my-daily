const STORAGE_KEY = 'my-daily-schedules-v1';
const datePicker = document.querySelector('#datePicker');
const scheduleList = document.querySelector('#scheduleList');
const emptyState = document.querySelector('#emptyState');
const dialog = document.querySelector('#scheduleDialog');
const form = document.querySelector('#scheduleForm');
let schedulesByDate = loadSchedules();
let editingId = null;

function localDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function loadSchedules() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved && Object.keys(saved).length) return saved;
  } catch (error) {
    console.warn('저장된 일정을 읽지 못했습니다.', error);
  }
  const today = localDateString();
  return {
    [today]: [
      { id: crypto.randomUUID(), time: '08:00', title: '가볍게 스트레칭하기', category: '건강', memo: '몸을 천천히 깨워요.', completed: true },
      { id: crypto.randomUUID(), time: '09:30', title: '오늘 할 일 정리하기', category: '일상', memo: '가장 중요한 일부터 적어보기', completed: false },
      { id: crypto.randomUUID(), time: '12:00', title: '점심 먹고 잠깐 산책', category: '휴식', memo: '', completed: false },
      { id: crypto.randomUUID(), time: '15:00', title: '집중해서 할 일 마무리', category: '업무', memo: '25분 집중하고 5분 쉬기', completed: false },
      { id: crypto.randomUUID(), time: '20:30', title: '하루 돌아보기', category: '일상', memo: '잘한 일 한 가지 떠올리기', completed: false }
    ]
  };
}

function saveSchedules() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(schedulesByDate));
}

function getTodayItems() {
  return [...(schedulesByDate[datePicker.value] || [])].sort((a, b) => a.time.localeCompare(b.time));
}

function escapeHTML(value = '') {
  return value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
}

function render() {
  const items = getTodayItems();
  const done = items.filter((item) => item.completed).length;
  const percent = items.length ? Math.round(done / items.length * 100) : 0;
  const date = new Date(`${datePicker.value}T12:00:00`);
  document.querySelector('#prettyDate').textContent = new Intl.DateTimeFormat('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(date);
  document.querySelector('#progressText').textContent = `${done}개 완료 · ${items.length}개 일정`;
  document.querySelector('#progressPercent').textContent = `${percent}%`;
  document.querySelector('#progressBar').style.width = `${percent}%`;
  scheduleList.innerHTML = items.map((item) => `
    <article class="schedule-card ${item.completed ? 'completed' : ''}">
      <time class="task-time">${escapeHTML(item.time)}</time>
      <div class="task-main"><div class="task-title">${escapeHTML(item.title)}</div><div class="task-meta"><span class="category-pill">${escapeHTML(item.category || '일상')}</span>${item.memo ? `<span class="task-memo">${escapeHTML(item.memo)}</span>` : ''}</div></div>
      <div class="task-actions"><label class="check-label" title="완료 표시"><input type="checkbox" data-action="toggle" data-id="${escapeHTML(item.id)}" ${item.completed ? 'checked' : ''} aria-label="${escapeHTML(item.title)} 완료"><span class="checkmark">✓</span></label><button class="small-action" data-action="edit" data-id="${escapeHTML(item.id)}" aria-label="일정 수정">수정</button><button class="small-action" data-action="delete" data-id="${escapeHTML(item.id)}" aria-label="일정 삭제">삭제</button></div>
    </article>`).join('');
  emptyState.hidden = items.length > 0;
  scheduleList.hidden = items.length === 0;
}

function openForm(item) {
  editingId = item?.id || null;
  document.querySelector('#dialogTitle').textContent = editingId ? '일정 수정' : '새 일정';
  form.elements.title.value = item?.title || '';
  form.elements.time.value = item?.time || '09:00';
  form.elements.category.value = item?.category || '일상';
  form.elements.memo.value = item?.memo || '';
  dialog.showModal();
  form.elements.title.focus();
}

datePicker.value = localDateString();
saveSchedules();
render();
datePicker.addEventListener('change', render);
document.querySelector('#prevDay').addEventListener('click', () => shiftDate(-1));
document.querySelector('#nextDay').addEventListener('click', () => shiftDate(1));
function shiftDate(amount) {
  const date = new Date(`${datePicker.value}T12:00:00`);
  date.setDate(date.getDate() + amount);
  datePicker.value = localDateString(date);
  render();
}
document.querySelector('#addButton').addEventListener('click', () => openForm());
document.querySelector('#emptyAdd').addEventListener('click', () => openForm());
document.querySelector('#closeDialog').addEventListener('click', () => dialog.close());
document.querySelector('#cancelDialog').addEventListener('click', () => dialog.close());
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const items = schedulesByDate[datePicker.value] || [];
  const value = { id: editingId || crypto.randomUUID(), title: form.elements.title.value.trim(), time: form.elements.time.value, category: form.elements.category.value, memo: form.elements.memo.value.trim(), completed: false };
  if (editingId) {
    const previous = items.find((item) => item.id === editingId);
    value.completed = previous?.completed || false;
    schedulesByDate[datePicker.value] = items.map((item) => item.id === editingId ? value : item);
  } else {
    schedulesByDate[datePicker.value] = [...items, value];
  }
  saveSchedules();
  dialog.close();
  render();
});
scheduleList.addEventListener('change', (event) => {
  if (event.target.dataset.action !== 'toggle') return;
  const items = schedulesByDate[datePicker.value] || [];
  schedulesByDate[datePicker.value] = items.map((item) => item.id === event.target.dataset.id ? { ...item, completed: event.target.checked } : item);
  saveSchedules();
  render();
});
scheduleList.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const items = schedulesByDate[datePicker.value] || [];
  const item = items.find((entry) => entry.id === button.dataset.id);
  if (button.dataset.action === 'edit' && item) openForm(item);
  if (button.dataset.action === 'delete' && item && window.confirm(`“${item.title}” 일정을 삭제할까요?`)) {
    schedulesByDate[datePicker.value] = items.filter((entry) => entry.id !== item.id);
    saveSchedules();
    render();
  }
});

