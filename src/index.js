const BASE_URL = "http://localhost:3000/students";

const btn = document.getElementById("get-students-btn");
const tbody = document.querySelector("tbody");
const form = document.getElementById("add-student-form");
let students = []

function getStudents() {
  fetch(BASE_URL)
    .then((resp) => {
      if (!resp.ok) {
        throw new Error(resp.status);
      }
      return resp.json();
    })
    .then((data) => renderStudents(data))
    .catch((err) => console.log(err));
}
btn.addEventListener("click", getStudents);

function renderStudents(s) {
  students = s
  tbody.innerHTML = "";
  const markup = students
    .map(
      (student) =>
        `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.course}</td>
        <td>${student.skills
          .map(
            (skill) =>
              `
            <p>${skill}</p>
          `,
          )
          .join("")}</td>
        <td>${student.email}</td>
        <td>${student.isEnrolled ? "Записаний" : "Не записаний"}</td>
        <td>
          <button class="edit-btn" data-id="${student.id}">Оновити</button>
          <button class="delete-btn" data-id="${student.id}">Видалити</button>
        </td>
      </tr>
    `,
    )
    .join("");
  tbody.insertAdjacentHTML("beforeend", markup);
}

function addStudent(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const course = document.getElementById("course").value;
  const skills = document.getElementById("skills").value;
  const email = document.getElementById("email").value;
  const isEnrolled = document.getElementById("isEnrolled").checked;

  const student = {
    name,
    age: Number(age),
    course,
    skills: skills.split(",").map((skill) => skill.trim()),
    email,
    isEnrolled,
  };
  fetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(student),
    headers: { "Content-Type": "application/json; charset=UTF-8" },
  })
    .then((resp) => {
      if (!resp.ok) {
        throw new Error(resp.status);
      }
      return resp.json();
    })
    .then(() => {
      getStudents();
      form.reset();
    })
    .catch(err => console.log(err));
    
}
form.addEventListener('submit', addStudent)

function updateStudent(id, student) {
  const newName = prompt(`Нове ім'я:`, student.name)
  if(newName === null) return;
  const newAge = prompt(`Нове вік:`, student.age)
  if(newAge === null) return;
  const newCourse = prompt(`Новий курс:`, student.course)
  if(newCourse === null) return;
  const newSkills = prompt(`Нові навички (через кому):`, student.skills.join(', '))
  if(newSkills === null) return;
  const newEmail = prompt(`Новий email:`, student.email)
  if(newEmail === null) return;
  const newIsEnrolled = prompt(`Новий статус (true або false):`, student.isEnrolled)
  if(newIsEnrolled === null) return;

  const updateInfo = {
    name: newName,
    age: Number(newAge),
    course: newCourse,
    skills: newSkills.split(",").map((skill) => skill.trim()),
    email: newEmail,
    isEnrolled: newIsEnrolled === 'true',
  }
  fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(updateInfo),
    headers: { "Content-Type": "application/json; charset=UTF-8" },
  })
    .then((resp) => {
      if (!resp.ok) {
        throw new Error(resp.status);
      }
      return resp.json();
    })
    .then(() => {
      getStudents()
    })
    .catch(err => console.log(err));
}

function deleteStudent(id) {
  fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  })
    .then((resp) => {
      if (!resp.ok) {
        throw new Error(resp.status);
      }
      getStudents()
    })
    .catch(err => console.log(err));
}
tbody.addEventListener('click', e => {
  const id = e.target.dataset.id
  if(e.target.classList.contains('edit-btn')){
    const student = students.find(student => student.id === id)
    if(student){
      updateStudent(id, student)
    }
  }
  if(e.target.classList.contains('delete-btn')){
    deleteStudent(id)
  }
})