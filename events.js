const nameInput = document.getElementById("nameInput");
const rollInput = document.getElementById("rollInput");
const batchSelect = document.getElementById("batchSelect");

const outName = document.getElementById("outName");
const outRoll = document.getElementById("outRoll");
const outBatch = document.getElementById("outBatch");

nameInput.addEventListener("input", (e) => {
    outName.textContent = e.target.value || "Your name";
});

rollInput.addEventListener("input", (e) => {
    outRoll.textContent = "Roll no: " + (e.target.value || "");
});

batchSelect.addEventListener("change", (e) => {
    outBatch.textContent = "Batch: " + e.target.value;
});