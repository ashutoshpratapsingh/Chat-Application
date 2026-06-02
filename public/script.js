const socket = io();

let username = "";
let room = "";

const loginScreen = document.getElementById("login-screen");
const chatScreen = document.getElementById("chat-screen");

const joinBtn = document.getElementById("joinBtn");
const usernameInput = document.getElementById("usernameInput");

const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const messages = document.getElementById("messages");

const userCount = document.getElementById("userCount");
const roomSelect = document.getElementById("roomSelect");

const createRoomBtn = document.getElementById("createRoomBtn");

const newRoomInput = document.getElementById("newRoomInput");

joinBtn.addEventListener("click", () => {

    const name = usernameInput.value.trim();

    if (name === "") {
        alert("Enter Username");
        return;
    }

    username = name;
    room = roomSelect.value;

    document.getElementById("currentRoom")
        .textContent = `Room: ${room}`;

    loginScreen.style.display = "none";
    chatScreen.style.display = "block";

    socket.emit("join-room", {
        username,
        room
    });

});

sendBtn.addEventListener("click", sendMessage);

messageInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {
        sendMessage();
    }

});

function sendMessage() {

    const message = messageInput.value.trim();

    if (message !== "") {

        socket.emit("chat message", {
            username,
            room,
            message
        });

        messageInput.value = "";
    }

}

socket.on("chat message", (data) => {

    const li = document.createElement("li");

    if (data.username === username) {
        li.classList.add("sent");
    } else {
        li.classList.add("received");
    }

    let formattedMessage = data.message
        .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
        .replace(/\*(.*?)\*/g, "<i>$1</i>");

    formattedMessage = formattedMessage.replace(
        /(https?:\/\/[^\s]+)/g,
        '<a href="$1" target="_blank">$1</a>'
    );

    li.innerHTML = `
        <strong>${data.username}</strong><br>
        ${formattedMessage}
        <div style="font-size:11px;margin-top:4px;opacity:.7">
            ${data.time || ""}
        </div>
    `;

    messages.appendChild(li);

    messages.scrollTop = messages.scrollHeight;

});

socket.on("user count", (count) => {

    if (userCount) {
        userCount.textContent = `Online Users: ${count}`;
    }

});

messageInput.addEventListener("input", () => {

    socket.emit("typing", {
        username,
        room
    });

});

socket.on("typing", (data) => {

    const typingStatus =
        document.getElementById("typingStatus");

    if (data.username !== username) {

        typingStatus.textContent =
            `${data.username} is typing...`;

        setTimeout(() => {
            typingStatus.textContent = "";
        }, 3000);

    }

});

socket.on("username taken", () => {

    alert("Username already in use. Please choose another username.");

    loginScreen.style.display = "block";
    chatScreen.style.display = "none";

});

createRoomBtn.addEventListener("click", () => {

    const roomName =
    newRoomInput.value.trim();

    if(roomName === ""){
        alert("Enter Room Name");
        return;
    }

    const option =
    document.createElement("option");

    option.value = roomName;
    option.textContent = roomName;

    roomSelect.appendChild(option);

    roomSelect.value = roomName;

    newRoomInput.value = "";

});