let jobs = [];

const tableBody = document.getElementById("tableBody");
const form = document.getElementById("jobForm");

const search = document.getElementById("search");
const statusFilter = document.getElementById("statusFilter");

const loadingMessage = document.getElementById("loadingMessage");
const emptyMessage = document.getElementById("emptyMessage");

function saveData() {
    localStorage.setItem("jobs", JSON.stringify(jobs));
}

function displayData(data = jobs) {

    tableBody.innerHTML = "";

    if (data.length === 0) {
        emptyMessage.style.display = "block";
        return;
    }

    emptyMessage.style.display = "none";

    data.forEach((job, index) => {

        tableBody.innerHTML += `
        <tr>

        <td>${job.job_id}</td>

        <td>${job.vehicle_no}</td>

        <td>${job.customer}</td>

        <td>${job.work_description}</td>

        <td>₹${job.parts_cost}</td>

        <td>₹${job.labour_cost}</td>
<td>${job.phone || ""}</td>
<td>₹${job.total}</td>

        <td>${job.date_in}</td>

        <td>${job.date_out}</td>

        <td>${job.status}</td>

        <td>

        <button class="edit-btn" onclick="editJob(${index})">

        Edit

        </button>

        <button class="delete-btn" onclick="deleteJob(${index})">

        Delete

        </button>

        </td>

        </tr>

        `;

    });

    saveData();
}

async function loadJobs() {
    const response = await fetch("http://localhost:3000/jobcards");
    jobs = await response.json();
    displayData(jobs);
}

loadJobs();

function calculateTotal() {

    const parts = Number(partsInput.value) || 0;
    const labour = Number(labourInput.value) || 0;

    totalInput.value = parts + labour;

}

partsInput.addEventListener("input", calculateTotal);
labourInput.addEventListener("input", calculateTotal);


// ================= ADD / UPDATE =================

form.addEventListener("submit", function(e){

    e.preventDefault();

    const job = {

        job_id:document.getElementById("jobId").value,

        vehicle_no:document.getElementById("vehicleNo").value,

        customer:document.getElementById("customer").value,

        work_description:document.getElementById("work").value,

        parts_cost:Number(partsInput.value),

        labour_cost:Number(labourInput.value),

        total:Number(totalInput.value),

        date_in:document.getElementById("dateIn").value,

        date_out:document.getElementById("dateOut").value,

        status:document.getElementById("status").value,

        phone: document.getElementById("phone").value,

    };

    const index = form.dataset.editIndex;

    if(index){

        jobs[index]=job;

        delete form.dataset.editIndex;

    }

    else{

        jobs.push(job);

    }

    displayData();

    form.reset();

    totalInput.value="";

});


// ================= EDIT =================

function editJob(index){

    const job = jobs[index];

    document.getElementById("jobId").value = job.job_id;

    document.getElementById("vehicleNo").value = job.vehicle_no;

    document.getElementById("customer").value = job.customer;

    document.getElementById("phone").value = job.phone || "";

    document.getElementById("work").value = job.work_description;

    partsInput.value = job.parts_cost;

    labourInput.value = job.labour_cost;

    totalInput.value = job.total;

    document.getElementById("dateIn").value = job.date_in;

    document.getElementById("dateOut").value = job.date_out;

    document.getElementById("status").value = job.status;

    form.dataset.editIndex = index;

}


// ================= DELETE =================

function deleteJob(index){

    if(confirm("Delete this Job Card?")){

        jobs.splice(index,1);

        displayData();

    }

}
// ================= SEARCH =================

search.addEventListener("keyup", filterData);

statusFilter.addEventListener("change", filterData);

function filterData() {

    const searchText = search.value.toLowerCase();
    const status = statusFilter.value;

    const filtered = jobs.filter(job => {

        const matchSearch =
            job.vehicle_no.toLowerCase().includes(searchText) ||
            job.customer.toLowerCase().includes(searchText);

        const matchStatus =
            status === "All" || job.status === status;

        return matchSearch && matchStatus;

    });

    displayData(filtered);

}


// ================= LOADING =================

loadingMessage.style.display = "block";

setTimeout(() => {

    loadingMessage.style.display = "none";

    displayData();

},1000);


// ================= LOCAL STORAGE =================

window.addEventListener("beforeunload",()=>{

    saveData();

});


// ================= EMPTY STATE =================

if(jobs.length===0){

    emptyMessage.style.display="block";

}

else{

    emptyMessage.style.display="none";

}