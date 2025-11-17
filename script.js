// script.js - Portfolio Version (Uses LocalStorage)
$(document).ready(function(){

  // Helper to prevent XSS
  function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"'`]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','`':'&#96;'}[ch])); }

  // Render the table
  function renderTable(list){
    const tbody = $('#studentsTable tbody');
    tbody.empty();
    if(!list || list.length===0){
      tbody.append('<tr><td colspan="3">No records found</td></tr>');
      return;
    }
    list.forEach(s => {
      const tr = $('<tr></tr>');
      tr.append(`<td>${escapeHtml(s.name)}</td>`);
      tr.append(`<td>${escapeHtml(s.roll)}</td>`);
      tr.append(`<td>${escapeHtml(s.marks)}</td>`);
      tbody.append(tr);
    });
  }

  // Load data from LocalStorage instead of Server
  function loadAll(){
    const students = JSON.parse(localStorage.getItem('studentsData')) || [];
    renderTable(students);
  }

  // ADD Student
  $('#addForm').submit(function(e){
    e.preventDefault();
    const name = $('#name').val().trim();
    const roll = $('#roll').val().trim();
    const marks = $('#marks').val().trim();

    if(!name || !roll || !marks){ alert('Fill all fields'); return; }

    // Get existing data, add new, save back to LocalStorage
    const students = JSON.parse(localStorage.getItem('studentsData')) || [];
    students.push({ name, roll, marks });
    localStorage.setItem('studentsData', JSON.stringify(students));

    $('#name').val(''); $('#roll').val(''); $('#marks').val(''); 
    loadAll();
    alert('Student Added!');
  });

  // SEARCH Student
  $('#searchBtn').click(function(){
    const q = $('#searchBox').val().trim().toLowerCase();
    const students = JSON.parse(localStorage.getItem('studentsData')) || [];
    if(!q){ loadAll(); return; }
    
    const filtered = students.filter(s => s.name.toLowerCase().includes(q));
    renderTable(filtered);
  });

  $('#showAllBtn').click(loadAll);

  // EXPORT (Simple CSV download from Browser)
  $('#exportBtn').click(function(){
    const students = JSON.parse(localStorage.getItem('studentsData')) || [];
    let csvContent = "data:text/csv;charset=utf-8,Name,Roll,Marks\n";
    students.forEach(s => {
        csvContent += `${s.name},${s.roll},${s.marks}\n`;
    });
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "students.csv");
    document.body.appendChild(link);
    link.click();
  });

  // Initial load
  loadAll();
});