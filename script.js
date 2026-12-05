// Selectors
const groupFields = document.querySelector("#group-fields");
const workType = document.querySelectorAll('input[name="worktype"]');
const addTaskButton = document.querySelector("#add-task");
const taskList = document.querySelector("#task-list");
const subjectSelect = document.querySelector("#subject");
const taskNumber = document.querySelector("#task-number");
const taskTitle = document.querySelector("#task-title");
const groupName = document.querySelector("#group-name");
const groupNumber = document.querySelector("#group-number");

// Data
const tasks = [];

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
