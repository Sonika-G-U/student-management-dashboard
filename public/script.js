let students = [];

async function loadStudents(){
  const res = await fetch("/api/students");
  students = await res.json();
  render();
}

function render(){
  const query = document.getElementById("search").value.toLowerCase();
  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.course.toLowerCase().includes(query) ||
    s.email.toLowerCase().includes(query)
  );

  document.getElementById("studentRows").innerHTML = filtered.map(s => `
    <tr>
      <td>#${s.id}</td>
      <td><strong>${escapeHtml(s.name)}</strong></td>
      <td>${escapeHtml(s.email)}</td>
      <td><span class="badge">${escapeHtml(s.course)}</span></td>
      <td>${escapeHtml(s.year)}</td>
      <td><button class="delete" onclick="deleteStudent(${s.id})">Delete</button></td>
    </tr>
  `).join("");

  document.getElementById("total").textContent = students.length;
  document.getElementById("courses").textContent = new Set(students.map(s => s.course)).size;
  document.getElementById("thirdYear").textContent = students.filter(s => s.year === "3rd Year").length;
}

async function deleteStudent(id){
  if(!confirm("Delete this student?")) return;
  await fetch(`/api/students/${id}`, {method:"DELETE"});
  await loadStudents();
}

function openModal(){ document.getElementById("modal").classList.add("show"); }
function closeModal(){ document.getElementById("modal").classList.remove("show"); }

document.getElementById("studentForm").addEventListener("submit", async e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  await fetch("/api/students", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify(data)
  });
  e.target.reset();
  closeModal();
  await loadStudents();
});

function escapeHtml(value){
  return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

loadStudents();