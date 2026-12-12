const BASE_URL="http://localhost:3000/students",btn=document.getElementById("get-students-btn"),tbody=document.querySelector("tbody"),form=document.getElementById("add-student-form");let students=[];function getStudents(){fetch(BASE_URL).then(t=>{if(!t.ok)throw Error(t.status);return t.json()}).then(t=>renderStudents(t)).catch(t=>console.log(t))}function renderStudents(t){students=t,tbody.innerHTML="";let e=students.map(t=>`
      <tr>
        <td>${t.id}</td>
        <td>${t.name}</td>
        <td>${t.age}</td>
        <td>${t.course}</td>
        <td>${t.skills.map(t=>`
            <p>${t}</p>
          `).join("")}</td>
        <td>${t.email}</td>
        <td>${t.isEnrolled?"Записаний":"Не записаний"}</td>
        <td>
          <button class="edit-btn" data-id="${t.id}">Оновити</button>
          <button class="delete-btn" data-id="${t.id}">Видалити</button>
        </td>
      </tr>
    `).join("");tbody.insertAdjacentHTML("beforeend",e)}function addStudent(t){t.preventDefault();let e=document.getElementById("name").value,n=document.getElementById("age").value,d=document.getElementById("course").value,o=document.getElementById("skills").value,l=document.getElementById("email").value,s=document.getElementById("isEnrolled").checked;fetch(BASE_URL,{method:"POST",body:JSON.stringify({name:e,age:Number(n),course:d,skills:o.split(",").map(t=>t.trim()),email:l,isEnrolled:s}),headers:{"Content-Type":"application/json; charset=UTF-8"}}).then(t=>{if(!t.ok)throw Error(t.status);return t.json()}).then(()=>{getStudents(),form.reset()}).catch(t=>console.log(t))}function updateStudent(t,e){let n=prompt("Нове ім'я:",e.name);if(null===n)return;let d=prompt("Нове вік:",e.age);if(null===d)return;let o=prompt("Новий курс:",e.course);if(null===o)return;let l=prompt("Нові навички (через кому):",e.skills.join(", "));if(null===l)return;let s=prompt("Новий email:",e.email);if(null===s)return;let r=prompt("Новий статус (true або false):",e.isEnrolled);null===r||fetch(`${BASE_URL}/${t}`,{method:"PATCH",body:JSON.stringify({name:n,age:Number(d),course:o,skills:l.split(",").map(t=>t.trim()),email:s,isEnrolled:"true"===r}),headers:{"Content-Type":"application/json; charset=UTF-8"}}).then(t=>{if(!t.ok)throw Error(t.status);return t.json()}).then(()=>{getStudents()}).catch(t=>console.log(t))}function deleteStudent(t){fetch(`${BASE_URL}/${t}`,{method:"DELETE"}).then(t=>{if(!t.ok)throw Error(t.status);getStudents()}).catch(t=>console.log(t))}btn.addEventListener("click",getStudents),form.addEventListener("submit",addStudent),tbody.addEventListener("click",t=>{let e=t.target.dataset.id;if(t.target.classList.contains("edit-btn")){let t=students.find(t=>t.id===e);t&&updateStudent(e,t)}t.target.classList.contains("delete-btn")&&deleteStudent(e)});
//# sourceMappingURL=ft4-hw18.e61c6c7d.js.map
