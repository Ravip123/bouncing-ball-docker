# Bouncing Ball Game - Docker DevOps Project

## Project Overview
A simple browser-based bouncing ball game deployed
using Docker and Nginx.

## Technologies Used
- HTML
- CSS
- JavaScript
- Docker
- Nginx Alpine
- Docker Hub
- Linux

## Project Structure
bouncing-ball-docker/
├── website/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images/
├── Dockerfile
├── .dockerignore
└── .gitignore

## Docker Image
ravip8446/bouncing-ball:v1

## Build Image
docker build -t bouncing-ball:v1 .

## Run Container
docker run -d --name bouncing-ball -p 8000:80 bouncing-ball:v1

## Access Application
http://localhost:8000

## Pull Image
docker pull ravip8446/bouncing-ball:v1

## Maintainer
Ravi Paikine
