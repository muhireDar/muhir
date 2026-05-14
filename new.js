const work = document.getElementById("work");
const add = document.getElementById("add");
const errormessage = document.getElementById("errormessage");
const tolist = document.getElementById("tolist");

add.addEventListener("click", function() {
    if (work.value === "") {
        errormessage.textContent = 'write any thing ';
        errormessage.style.color = 'blue';
        return;
    }

    errormessage.textContent = '';
    const li = document.createElement("li");

    const taskText = document.createTextNode(work.value);
    li.appendChild(taskText);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';

    deleteBtn.addEventListener('click', function() {
        tolist.removeChild(li);
    });

    li.appendChild(deleteBtn);
    tolist.appendChild(li);
    work.value = "";
});
