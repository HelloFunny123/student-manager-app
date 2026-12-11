let students = []

// NEW: Load saved students
let savedStudents = localStorage.getItem('students')

if (savedStudents) {
    students = JSON.parse(savedStudents)
}

// NEW: Save students to localStorage of Browser
function saveStudents() {
    localStorage.setItem(
        'students', JSON.stringify(students)
    )
}

function displayStudents() {
    let list = document.getElementById("studentList")
    list.textContent = ''

    let totalScore = 0

    for (let i = 0; i < students.length; i++) {
        let student = students[i]
        // let student = { name: "Alex", age: 12, score: 9 }

        let item = document.createElement("div")
        item.className = 'student'
       
        let info = document.createElement("span")
        info.textContent = student.name + ' - Age: ' + student.age + ' - Score: ' + student.score 

        let button = document.createElement("button")
        button.textContent = "Delete"
        button.className = "delete-btn"

        button.onclick = function() {
            deleteStudent(i)
        }

        item.appendChild(info)
        item.appendChild(button)
        list.appendChild(item)

        totalScore += students[i].score
    }

    document.getElementById('total').textContent = 'Total students: ' + students.length

    let average = 0

    if (students.length > 0) {
        average = totalScore / students.length
    }

    document.getElementById('average').textContent = 'Average score: ' + average.toFixed(2)
}

displayStudents()

let addBtn = document.getElementById('addBtn')

addBtn.onclick = function() {
    addStudent()
}

function addStudent() {
    let nameInput = document.getElementById("name")
    let ageInput = document.getElementById("age")
    let scoreInput = document.getElementById("score")

    let name = nameInput.value.trim() 
    let age = ageInput.value 
    let score = scoreInput.value 

    if (name == "" || age == "" || score == "") {
        alert("Please fill in all fields!");
        return
    }

    if (Number(age) <= 0 || Number(score) < 0 || Number(score) > 10) {
        alert('Invalid age or score!')
        return
    }

    let newStudent = {
        name: name, 
        age: Number(age),
        score: Number(score)
    }

    students.push(newStudent)

    saveStudents() // NEW

    displayStudents()

    nameInput.value = ''
    ageInput.value = ''
    scoreInput.value = ''
}

function deleteStudent(i) {
    students.splice(i, 1)

    saveStudents() // NEW 

    displayStudents()
}
