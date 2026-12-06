
let notes = JSON.parse(localStorage.getItem("myNotes")) || [
    {
        id: 1,
        title: "JavaScript Learning",
        content: "Learn arrays, objects, functions and DOM manipulation.",
        category: "Study",
        pinned: true
    },
    {
        id: 2,
        title: "My Daily Goals",
        content: "Practice coding for 2 hours.\nComplete college assignments.",
        category: "Personal",
        pinned: false
    },
    {
        id: 3,
        title: "Web Development",
        content: "Build projects using HTML, CSS and JavaScript.",
        category: "Work",
        pinned: false
    },
    {
        id: 4,
        title: "DSA Practice",
        content: "Solve array and string problems. Practice on LeetCode.",
        category: "Study",
        pinned: false
    }
];

let currentFilter = "all";
let editId = null;

// HTML Elements
const notesContainer = document.getElementById("notesContainer");
const emptyState = document.getElementById("emptyState");
const noteModal = document.getElementById("noteModal");

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteCategory = document.getElementById("noteCategory");

const searchInput = document.getElementById("searchInput");
const noteCount = document.getElementById("noteCount");

// Save notes in LocalStorage
function saveToStorage() {
    localStorage.setItem("myNotes", JSON.stringify(notes));
}

// Display notes
function renderNotes() {

    notesContainer.innerHTML = "";

    let searchText = searchInput.value.toLowerCase();

    let filteredNotes = notes.filter(function(note) {

        let matchesSearch =
            note.title.toLowerCase().includes(searchText) ||
            note.content.toLowerCase().includes(searchText);

        let matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "pinned" && note.pinned) ||
            note.category === currentFilter;

        return matchesSearch && matchesFilter;
    });

    // Show note count
    noteCount.textContent = filteredNotes.length + " notes";

    // Show empty message
    emptyState.style.display =
        filteredNotes.length === 0 ? "block" : "none";

    // Create note cards
    filteredNotes.forEach(function(note) {

        let card = document.createElement("div");
        card.className = "note-card";

        let category = document.createElement("span");
        category.className = "category";
        category.textContent = note.category;

        let title = document.createElement("h2");
        title.textContent = note.title;

        let content = document.createElement("p");
        content.textContent = note.content;

        let footer = document.createElement("div");
        footer.className = "note-footer";

        let pinText = document.createElement("span");
        pinText.textContent = note.pinned ? "★ Pinned" : "☆ Note";

        let actions = document.createElement("div");
        actions.className = "note-actions";

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", function() {
            editNote(note.id);
        });

        let pinButton = document.createElement("button");
        pinButton.textContent = note.pinned ? "Unpin" : "Pin";
        pinButton.addEventListener("click", function() {
            togglePin(note.id);
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteNote(note.id);
        });

        actions.append(editButton, pinButton, deleteButton);
        footer.append(pinText, actions);

        card.append(category, title, content, footer);

        notesContainer.appendChild(card);
    });
}

// Open popup for new note
document.getElementById("addNote").addEventListener("click", function() {

    editId = null;

    document.getElementById("modalHeading").textContent = "Create a Note";

    noteTitle.value = "";
    noteContent.value = "";
    noteCategory.value = "Study";

    noteModal.style.display = "flex";
});

// Close popup
document.getElementById("cancelBtn").addEventListener("click", closeModal);

function closeModal() {
    noteModal.style.display = "none";
}

// Save or update note
document.getElementById("saveNote").addEventListener("click", function() {

    let title = noteTitle.value.trim();
    let content = noteContent.value.trim();
    let category = noteCategory.value;

    if (title === "" || content === "") {
        alert("Please enter title and content!");
        return;
    }

    if (editId !== null) {

        let note = notes.find(function(n) {
            return n.id === editId;
        });

        note.title = title;
        note.content = content;
        note.category = category;

    } else {

        let newNote = {
            id: Date.now(),
            title: title,
            content: content,
            category: category,
            pinned: false
        };

        notes.unshift(newNote);
    }

    saveToStorage();
    renderNotes();
    closeModal();
});

// Edit note
function editNote(id) {

    let note = notes.find(function(n) {
        return n.id === id;
    });

    editId = id;

    document.getElementById("modalHeading").textContent = "Edit Note";

    noteTitle.value = note.title;
    noteContent.value = note.content;
    noteCategory.value = note.category;

    noteModal.style.display = "flex";
}

// Delete note
function deleteNote(id) {

    let confirmDelete = confirm("Are you sure you want to delete this note?");

    if (confirmDelete) {
        notes = notes.filter(function(note) {
            return note.id !== id;
        });

        saveToStorage();
        renderNotes();
    }
}

// Pin and unpin note
function togglePin(id) {

    let note = notes.find(function(n) {
        return n.id === id;
    });

    note.pinned = !note.pinned;

    saveToStorage();
    renderNotes();
}

// Search notes
searchInput.addEventListener("input", renderNotes);

// Sidebar filters
document.querySelectorAll(".nav-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        document.querySelector(".nav-btn.active").classList.remove("active");

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        renderNotes();
    });
});

// First display
renderNotes();
