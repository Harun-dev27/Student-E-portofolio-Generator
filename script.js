// Selectors
const fullName = document.querySelector("#fname");
const admissionNumber = document.querySelector("#admno");
const assessmentNumber = document.querySelector("#assno");
const gender = document.querySelectorAll('input[name="gender"]');
const grade = document.querySelector("#grade");
const pathWay = document.querySelector("#pathway");
const groupFields = document.querySelector("#group-fields");
const workType = document.querySelectorAll('input[name="worktype"]');
const learnerDetails = document.querySelector("#learners-details");
const addTaskButton = document.querySelector("#add-task");
const taskList = document.querySelector("#task-list");
const subjectSelect = document.querySelector("#subject");
const taskNumber = document.querySelector("#task-number");
const taskTitle = document.querySelector("#task-title");
const groupName = document.querySelector("#group-name");
const groupNumber = document.querySelector("#group-number");
const submitForm = document.querySelector("#portfolio");
const submitButton = document.querySelector("#submit-btn");

// Data
const tasks = [];
const learners = [];

// Show the group fields only when "Group" is chosen
workType.forEach(function (radio) {
  radio.addEventListener("change", function () {
    if (radio.value === "Group") {
      groupFields.classList.remove("hidden");
    } else {
      groupFields.classList.add("hidden");
    }
  });
});

addTaskButton.addEventListener("click", function () {
  const subject = subjectSelect.value.trim();
  console.log("Subject: ", subject);
  const taskNum = taskNumber.value.trim();
  console.log("Task number: ", taskNum);
  const title = taskTitle.value.trim();
  console.log("Task title: ", title);
  const type = document.querySelector('input[name="worktype"]:checked');

  if (subject === "" || taskNum === "" || title === "") {
    alert("Kindly fill all the fields");
    return;
  }
  if (type === null) {
    alert("Kindly choose Individual or Group.");
    return;
  } else if (type.value === "Group") {
    const groupname = groupName.value.trim();
    const groupnumber = groupNumber.value.trim();
    if (groupname === "" || groupnumber === "") {
      alert("Kindly fill the group name and number");
      return;
    }
    console.log("Work type: ", type.value);
    console.log("Group name: ", groupname);
    console.log("Group number: ", groupnumber);
    tasks.push({
      subject: subject,
      number: taskNum,
      title: title,
      type: type.value,
      groupName: groupname,
      groupNumber: groupnumber,
    });
    console.log(tasks);
  } else {
    console.log("Work type: ", type.value);
    tasks.push({
      subject: subject,
      number: taskNum,
      title: title,
      type: type.value,
    });
    console.log(tasks);
  }
  taskList.textContent = "";

  subjectSelect.value = "";
  taskNumber.value = "";
  taskTitle.value = "";
  groupName.value = "";
  groupNumber.value = "";

  workType.forEach(function (radio) {
    radio.checked = false;
  });
  groupFields.classList.add("hidden");
  const subjects = [];
  tasks.forEach(function (task) {
    if (!subjects.includes(task.subject)) {
      subjects.push(task.subject);
    }
  });
  console.log(subjects);
  subjects.forEach(function (subjectName) {
    const h4 = document.createElement("h4");
    h4.textContent = subjectName;
    taskList.appendChild(h4);
    tasks.forEach(function (t) {
      if (t.subject === subjectName) {
        const li = document.createElement("li");
        li.textContent = t.number + " - " + t.title + "  ( " + t.type + " )";
        if (t.type === "Group") {
          li.textContent +=
            " Group name: " +
            t.groupName +
            " | " +
            "Group number: " +
            t.groupNumber;
        }
        taskList.appendChild(li);
      }
    });
  });
});

submitForm.addEventListener("submit", function (event) {
  event.preventDefault();
  console.log("Submitted");
  if (tasks.length === 0) {
    alert("Kindly add the task.");

    return;
  }
  const fullname = fullName.value.trim();
  console.log("Full name: ", fullname);
  const admNumber = admissionNumber.value.trim();
  console.log("Admission number: ", admNumber);
  const assNumber = assessmentNumber.value.trim();
  console.log("Assessment number: ", assNumber);
  const genderGroup = document.querySelector('input[name="gender"]:checked');
  console.log("Gender: ", genderGroup.value);
  const gradeLevel = grade.value;
  console.log("Grade: ", gradeLevel);
  const pathway = pathWay.value;
  console.log("Pathway: ", pathway);

  learners.push({
    fullname: fullname,
    admNumber: admNumber,
    assNumber: assNumber,
    gender: genderGroup.value,
    gradeLevel: gradeLevel,
    pathway: pathway,
    tasks: [...tasks],
  });
  console.log(learners);
  learnerDetails.textContent = "";

  learners.forEach(function (details) {
    const li = document.createElement("li");
    li.textContent =
      "Full Name: " +
      details.fullname +
      " | " +
      "Adm no: " +
      details.admNumber +
      " | " +
      "Assessment no: " +
      details.assNumber +
      " | " +
      "Gender: " +
      details.gender +
      " | " +
      "Grade: " +
      details.gradeLevel +
      " | " +
      "Pathway: " +
      details.pathway;

    const taskCount = details.tasks.length;

    const learnerSubjects = [];
    details.tasks.forEach(function (task) {
      if (!learnerSubjects.includes(task.subject)) {
        learnerSubjects.push(task.subject);
      }
    });
    li.textContent +=
      " | Task: " + taskCount + "| Subjects: " + learnerSubjects.join(", ");
    learnerDetails.appendChild(li);
  });

  submitForm.reset();
  tasks.length = 0;
  taskList.textContent = "";
  groupFields.classList.add("hidden");
});
