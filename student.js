
let btn = document.getElementById("button");
let arr = [];

function addStudent() {
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let marks = document.getElementById("mark").value;

  //   ---------------------------------------------------
  // Grade system (if-else)
  let grade = "";
  if (marks >= 80) {
    grade = "A";
  } else if (marks >= 60) {
    grade = "B";
  } else if (marks >= 40) {
    grade = "C";
  } else {
    grade = "Fail";
  }
  //   --------------------------------------------------------

  let student = { name, age, marks, grade }; // grade bhi object me
  arr.push(student);
  console.log(arr);

  displaystudent();

  // Reset input fields
  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("mark").value = "";
}
btn.addEventListener("click", addStudent);

// ----------------------------------------------------------------------


function displaystudent() {
  let ul = document.getElementById("ul");
  ul.innerHTML = "";

  if (arr.length === 0) return;

  let table = document.createElement("table");
  table.innerHTML = `
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>Marks</th>
      <th>Grade</th>
      <th>Action</th>
    </tr>
  `;

  arr.forEach((val, index) => {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${val.name}</td>
      <td>${val.age}</td>
      <td>${val.marks}</td>
      <td>${val.grade}</td>
      <td><button class="delete-btn">Delete</button></td>
    `;

    // Delete
    row.querySelector(".delete-btn").addEventListener("click", () => {
      arr.splice(index, 1);
      displaystudent();
    });

    table.appendChild(row);
  });

  ul.appendChild(table);
}


// ----------------------------------------------------------------------


function showTopper() {
  let showresult = arr.reduce((acc, val) => {
    return val.marks > acc.marks ? val : acc;
  });

  let ul = document.getElementById("ul2");
  ul.innerHTML=""
  let li = document.createElement("li");
  li.innerHTML = ` <h2> 🎈 Topper 🎈  </h2> 
    <h2>Name : ${showresult.name}</h2>
    <h3>Age :${showresult.age}</h3>
 <h3>Marks :${showresult.marks}</h3>
 <h3>Grade :${showresult.grade}</h3>`;

  ul.appendChild(li);
}
let topper = document.getElementById("show-topper");
topper.addEventListener("click", showTopper);



function filterbtn() {
  let filterresult = arr.filter((val) => {
    return val.marks >= 40;
  });
  let ul = document.getElementById("ul3");
  let li = document.createElement("li");
  filterresult.forEach((val) => {
    li.innerHTML = `<hr></hr>
                 <h1> 🎈 All Pass Student 🎈  </h1>
    <h2>Name : ${val.name}</h2>
    <h3>Age :${val.age}</h3>
 <h3>Marks :${val.marks}</h3>
 <h3>Grade :${val.grade}</h3>`;
  });

  ul.appendChild(li);
}
let filter = document.getElementById("filter-btn");
filter.addEventListener("click", filterbtn);

// -----------------------------------------------------------------


function Search(){
    let search= document.getElementById("search")
    let srbtn= document.getElementById("search-btn")

    srbtn.addEventListener("click" ,()=>{
        let scvalue =search.value
       let seacrhfilter =  arr.filter((val)=>{
            return val.name === scvalue
        })
        let ul = document.getElementById("ul4");
        ul.innerHTML=""
        seacrhfilter.forEach((val)=>{
      let li = document.createElement("li")
    li.innerHTML = ` <h1>Search Student</h1>
    <p> Name :${val.name}</p>
    <p> Age :${val.age}</p>
    <p>Marks ${val.marks}</p>
    <p>Grade : ${val.grade}</p>`

    ul.appendChild(li)
  })
  document.getElementById("search").value =""
    })
    
}
Search()