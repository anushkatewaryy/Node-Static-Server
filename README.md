# Node Static Server

A small static web server I built from scratch using Node.js (`http`, `fs`, and `path`) without any external frameworks.

## Why I Built This

I wanted to see what actually happens behind the scenes when a browser asks for a webpage—how a request URL turns into a file on disk, how the server picks the right `Content-Type` header, and how status codes like `200` and `404` work before jumping straight into Express.

## What It Does

- Listens for incoming HTTP requests on `localhost:3000`
- Maps `/` to `index.html` and other paths to matching files in the project folder
- Checks file extensions (`.html`, `.css`, `.js`, `.png`) to set `Content-Type`, falling back to `application/octet-stream` for unknown types
- Reads files with `fs.readFile` and returns `404` when a requested file doesn't exist (`ENOENT`)

## Project Structure

```text
.
├── server.js
├── index.html
├── about.html
├── contact.html
├── rainbow.css
└── README.md
