const fs = require("fs");

const command = process.argv[2];
const input = process.argv[3];

function loadNotes() {
  try {
    const dataBuffer = fs.readFileSync("notes.json");
    const dataJSON = dataBuffer.toString();
    return JSON.parse(dataJSON);
  } catch (error) {
    return [];
  }
}

function saveNotes(notes) {
  const dataJSON = JSON.stringify(notes);
  fs.writeFileSync("notes.json", dataJSON);
}

if (command === "add") {
  const notes = loadNotes();
  notes.push(input);
  saveNotes(notes);
  console.log("Note added!");
} else if (command === "list") {
  const notes = loadNotes();
  console.log("Your Notes:");
  notes.forEach((note, index) => {
    console.log(index + 1 + ". " + note);
  });
} else if (command === "delete") {
  const notes = loadNotes();
  const filteredNotes = notes.filter((note) => note !== input);
  saveNotes(filteredNotes);
  console.log("Note deleted!");
} else {
  console.log("Invalid command");
}
