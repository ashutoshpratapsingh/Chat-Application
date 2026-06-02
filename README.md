# Real-Time Chat Application

## Project Overview

Real-Time Chat Application is a web-based chat platform that allows users to communicate instantly using WebSockets. Users can join chat rooms, send and receive messages in real time, create custom chat rooms, and interact through a modern chat interface.

## Features

### User Authentication

* Join chat using a unique username
* Prevents duplicate usernames
* Username validation before joining

### Real-Time Communication

* Instant message delivery using Socket.io
* No page refresh required
* Live communication between users

### Chat Rooms

* Join existing rooms
* Create custom rooms
* Room-specific messaging
* Users only see messages from their selected room

### Messaging Features

* Real-time text messaging
* Sender identification
* Message timestamps
* Auto-scroll to latest message
* Press Enter to send messages

### Text Formatting

* Bold text support using:
  **message**

* Italic text support using:
  *message*

* Clickable links support

### User Experience

* Online users counter
* Join notifications
* Leave notifications
* Typing indicator
* WhatsApp-inspired dark theme
* Responsive design

## Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript

### Backend

* Node.js
* Express.js
* Socket.io

## Project Structure

Chat-Application/

├── public/

│ ├── index.html

│ ├── style.css

│ └── script.js

├── server.js

├── package.json

├── package-lock.json

└── README.md

## Installation

### Clone Repository

git clone https://github.com/YOUR_USERNAME/Chat-Application.git

### Navigate to Project Folder

cd Chat-Application

### Install Dependencies

npm install

### Run Application

node server.js

### Open Browser

http://localhost:3000

## How to Use

1. Enter a username.
2. Select or create a chat room.
3. Click Join Chat.
4. Start sending messages.
5. Open multiple browser tabs to test real-time communication.

## Future Enhancements

* Private messaging
* User profile pictures
* Chat history database
* File sharing
* Emoji support
* Message reactions
* User list per room

## Author

Ashutosh Pratap Singh