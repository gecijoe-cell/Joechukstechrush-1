const STORAGE_KEY = 'school_attendance_records';
const form = document.getElementById('studentForm');
const recordList = document.getElementById('recordList');
const clearBtn = document.getElementById('clearBtn');
const resetBtn = document.getElementById('resetBtn');

let records = [];
let editIndex = null;

function loadRecords() {
  const stored = localStorage.getItem(STORAGE_KEY);
  records = stored ? JSON.parse(stored) : [];
}

function saveRecords() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
}

function formatRow(record, index) {
  return `
    <tr>
      <td>${record.name}</td>
      <td>${record.className}</td>
      <td>${record.rollNumber}</td>
      <td class="${record.attendance === 'Present' ? 'status-present' : 'status-absent'}">${record.attendance}</td>
      <td>${record.remarks || ''}</td>
      <td>
        <button type="button" class="action-btn" data-action="edit" data-index="${index}">Edit</button>
        <button type="button" class="action-btn" data-action="delete" data-index="${index}">Delete</button>
      </td>
    </tr>
  `;
}

function renderTable() {
  if (!records.length) {
    recordList.innerHTML = '<tr><td colspan="6">No records yet. Add a student to begin.</td></tr>';
    return;
  }

  recordList.innerHTML = records
    .map((record, index) => formatRow(record, index))
    .join('');
}

function clearForm() {
  form.reset();
  editIndex = null;
}

function populateForm(record) {
  form.studentName.value = record.name;
  form.studentClass.value = record.className;
  form.studentRoll.value = record.rollNumber;
  form.attendanceStatus.value = record.attendance;
  form.studentRemarks.value = record.remarks;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const newRecord = {
    name: form.studentName.value.trim(),
    className: form.studentClass.value.trim(),
    rollNumber: form.studentRoll.value.trim(),
    attendance: form.attendanceStatus.value,
    remarks: form.studentRemarks.value.trim(),
  };

  if (editIndex !== null) {
    records[editIndex] = newRecord;
  } else {
    records.push(newRecord);
  }

  saveRecords();
  renderTable();
  clearForm();
});

clearBtn.addEventListener('click', () => {
  clearForm();
});

resetBtn.addEventListener('click', () => {
  if (confirm('Reset all student records?')) {
    records = [];
    saveRecords();
    renderTable();
    clearForm();
  }
});

recordList.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  const action = button.dataset.action;
  const index = Number(button.dataset.index);

  if (action === 'edit') {
    populateForm(records[index]);
    editIndex = index;
  }

  if (action === 'delete') {
    if (confirm('Delete this student record?')) {
      records.splice(index, 1);
      saveRecords();
      renderTable();
      clearForm();
    }
  }
});

window.addEventListener('DOMContentLoaded', () => {
  loadRecords();
  renderTable();
});
