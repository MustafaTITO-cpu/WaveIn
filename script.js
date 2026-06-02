let stream;

let micEnabled = true;
let cameraEnabled = true;

let currentRoom = "";

async function startCamera() {

    try {

        stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: true
        });

        document.getElementById("localVideo").srcObject = stream;

        micEnabled = true;
        cameraEnabled = true;

        updateButtons();

    } catch (err) {

        alert("Camera or microphone access denied");
        console.log(err);

    }
}

function toggleMic() {

    if (!stream) return;

    micEnabled = !micEnabled;

    stream.getAudioTracks().forEach(track => {
        track.enabled = micEnabled;
    });

    updateButtons();
}

function stopCamera() {

    if (!stream) return;

    cameraEnabled = !cameraEnabled;

    stream.getVideoTracks().forEach(track => {
        track.enabled = cameraEnabled;
    });

    updateButtons();
}

function updateButtons() {

    const micBtn = document.querySelector(".mic");
    const cameraBtn = document.querySelector(".stop");

    if (micEnabled) {

        micBtn.textContent = "Mic OFF";
        micBtn.style.background = "#f44336";

    } else {

        micBtn.textContent = "Mic ON";
        micBtn.style.background = "#00c896";

    }

    if (cameraEnabled) {

        cameraBtn.textContent = "Camera OFF";
        cameraBtn.style.background = "#f44336";

    } else {

        cameraBtn.textContent = "Camera ON";
        cameraBtn.style.background = "#00c896";

    }
}

function joinRoom() {

    const roomInput =
        document.getElementById("roomId");

    const roomId =
        roomInput.value.trim();

    if (!roomId) {

        alert("Please enter a Room ID");
        return;

    }

    currentRoom = roomId;

    document.getElementById("roomStatus")
        .textContent =
        "Connected to room: " + currentRoom;
  alert("joined room : " + currentRoom);
  
    console.log("Room:", currentRoom);
}