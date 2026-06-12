let count = 0;

const countElement = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const clearBtn = document.getElementById("clear");
const errorElement = document.getElementById("error");

function updateUI() {
    countElement.textContent = count;

    if (count > 0) {
        clearBtn.style.display = "inline-block";
    } else {
        clearBtn.style.display = "none";
    }
}

incrementBtn.addEventListener("click", () => {
    count++;
    errorElement.textContent = "";
    updateUI();
});

decrementBtn.addEventListener("click", () => {
    if (count === 0) {
        errorElement.textContent = "Error : Cannot go below 0";
        return;
    }

    count--;
    errorElement.textContent = "";
    updateUI();
});

clearBtn.addEventListener("click", () => {
    count = 0;
    errorElement.textContent = "";
    updateUI();
});

updateUI();