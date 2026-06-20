# Asynchronous Single-Page Email Client

A dynamic, front-end heavy single-page email application built using an asynchronous architecture. The client interfaces with a custom Python/Django backend REST API to process, archive, read, and manage correspondence in real time without triggering full-page web reloads.

## 📺 Live Video Demonstration

[![Watch the Email Client Demo](https://img.youtube.com/vi/HPyG_h0RdQE/0.jpg)](https://youtu.be/HPyG_h0RdQE)

*Click the image thumbnail above to watch the unlisted video walkthrough demonstrating single-page view transitions, real-time archive toggles, dynamic read-state mutations, and the pre-populated email reply system.*

## 🚀 Key Features Implemented
- **Single-Page Application (SPA) Architecture:** Entirely decouples user workflows—switching between composing messages, reading entries, and browsing folders is handled instantly via JavaScript UI manipulation.
- **Dynamic Mailbox Provisioning:** Queries the backend data models dynamically to fetch and display isolated user streams for the `Inbox`, `Sent`, and `Archive` repositories.
- **Asynchronous Read-State Mutation:** Expanding an email opens a dedicated detail panel and seamlessly dispatches background `PUT` requests to the data API to update database read-flags on the fly.
- **Background Archive Toggling:** Implements state-toggle buttons within the interface that silently communicate with the server to archive or unarchive messages, instantly updating mailbox layouts without disrupting user context.
- **Intelligent Response System:** Features a smart reply engine that automatically captures the sender, appends a standardized `Re:` string to the subject sequence, and pre-populates a text block with the original timestamped message data.

## 🛠️ Technical Stack
- **Frontend Core:** JavaScript (Vanilla ES6 DOM & Fetch API), HTML5, CSS3, Bootstrap
- **Backend Architecture:** Python, Django
- **Database Model:** SQLite
