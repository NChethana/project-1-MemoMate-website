// Load notes when page opens
document.addEventListener("DOMContentLoaded", showNotes);

// Add a new note
function addNote() {

    let noteText = document.getElementById("noteText").value;

    if (noteText.trim() === "") {
        alert("Please write something before adding a note!");
        return;
    }

    // Get old notes from localStorage
    let notes = JSON.parse(localStorage.getItem("notes")) || [];

    // Add new note
    notes.push(noteText);

    // Save back to localStorage
    localStorage.setItem("notes", JSON.stringify(notes));

    // Clear textarea
    document.getElementById("noteText").value = "";

    // Refresh note list
    showNotes();
}

// Display notes on screen
function showNotes() {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    let container = document.getElementById("notesContainer");

    container.innerHTML = "";  // Clear old notes

    notes.forEach((note, index) => {
        container.innerHTML += `
            <div class="note">
                <p>${note}</p>

                <button class="deleteBtn" onclick="deleteNote(${index})">
                    Delete
                </button>
            </div>
        `;
    });
}

// Delete a note
function deleteNote(index) {
    let notes = JSON.parse(localStorage.getItem("notes")) || [];
    
    notes.splice(index, 1);

    localStorage.setItem("notes", JSON.stringify(notes));

    showNotes();
}

// Searching notes
document.addEventListener("keyup", function (event) {
    if (event.target.id === "searchBox") {
        let searchValue = event.target.value.toLowerCase();
        let notes = document.querySelectorAll(".note");

        notes.forEach(note => {
            let text = note.innerText.toLowerCase();
            note.style.display = text.includes(searchValue) ? "block" : "none";
        });
    }
});
