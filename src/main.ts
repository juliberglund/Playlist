console.log("Playlist Builder startar...");

const form = document.querySelector("#track-form") as HTMLFormElement;
const titleInput = document.querySelector("#title") as HTMLInputElement;
const durationInput = document.querySelector("#duration") as HTMLInputElement;
const list = document.querySelector("#list") as HTMLUListElement;
const totalEl = document.querySelector("#total") as HTMLSpanElement;

// Track
type Track = {
  title: string;
  duration: number; // in seconds
};

// Array to store tracks
const tracks: Track[] = [];

// Parse mm:ss → sekunder
function formatTime(input: string): null | number {
  const parts = input.split(":");
  if (parts.length !== 2) return null;

  const minutes = parseInt(parts[0] ?? "0", 10);
  const seconds = parseInt(parts[1] ?? "0", 10);

  if (
    isNaN(minutes) ||
    isNaN(seconds) ||
    seconds < 0 ||
    seconds >= 60 ||
    minutes < 0
  )
    return null;

  return minutes * 60 + seconds;
}

// Format sekunder → mm:ss
function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function renderTracks() {
  list.innerHTML = "";

  const emptyState = document.querySelector(".empty-state") as HTMLElement;
  if (tracks.length === 0) {
    emptyState.style.display = "";
  } else {
    emptyState.style.display = "none";
  }

  let totalSeconds = 0;

  tracks.forEach((track, index) => {
    totalSeconds += track.duration;

    // list item
    const li = document.createElement("li");
    li.className = "track-item";

    // info container (titel + duration)
    const infoContainer = document.createElement("div");
    infoContainer.className = "track-info";

    const titleSpan = document.createElement("span");
    titleSpan.className = "track-title";
    titleSpan.textContent = track.title;

    const durationSpan = document.createElement("span");
    durationSpan.className = "track-duration";
    durationSpan.textContent = formatDuration(track.duration);

    infoContainer.appendChild(titleSpan);
    infoContainer.appendChild(durationSpan);

    // delete button
    const deleteButton = document.createElement("button");
    deleteButton.className = "delete-button";
    deleteButton.setAttribute("aria-label", `Delete ${track.title}`);
    deleteButton.title = `Delete ${track.title}`;
    deleteButton.innerHTML = `<i class="fa-solid fa-trash-can"></i>`;

    deleteButton.addEventListener("click", () => {
      tracks.splice(index, 1);
      renderTracks();
    });

    li.appendChild(infoContainer);
    li.appendChild(deleteButton);
    list.appendChild(li);
  });

  // update total duration
  totalEl.textContent = formatDuration(totalSeconds);
}

// Form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const durationStr = durationInput.value.trim();
  const duration = formatTime(durationStr);

  if (!title || duration === null) {
    return;
  }

  const track: Track = { title, duration };
  tracks.push(track);

  titleInput.value = "";
  durationInput.value = "";

  renderTracks();
});

// Init render
renderTracks();
