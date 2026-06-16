let count = 0;

const countElement = document.getElementById("count");
const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const clearBtn = document.getElementById("clear");
const errorElement = document.getElementById("error");

function updateUI() {
    // Update count text
    countElement.innerText = count;

    // Disable decrement button when count is 0
    decrementBtn.disabled = (count === 0);

    // Show clear button only if count > 0
    if (count > 0) {
        clearBtn.style.display = "inline-block";
    } else {
        clearBtn.style.display = "none";
    }
}

// Increment
incrementBtn.addEventListener("click", function () {
    count++;
    errorElement.innerText = "";
    updateUI();
});

// Decrement
decrementBtn.addEventListener("click", function () {
    if (count > 0) {
        count--;
    }

    if (count === 0) {
        errorElement.innerText = "Error : Cannot go below 0";
    } else {
        errorElement.innerText = "";
    }

    updateUI();
});

// Clear
clearBtn.addEventListener("click", function () {
    count = 0;
    errorElement.innerText = "Error : Cannot go below 0";
    updateUI();
});

// Initial page load
errorElement.innerText = "Error : Cannot go below 0";
updateUI();