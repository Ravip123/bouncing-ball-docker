# BounceArena – Interactive Arcade Game | Docker & Nginx

## Project Overview

BounceArena is a browser-based arcade game built using HTML, CSS, JavaScript, and HTML5 Canvas. Players control a bouncing ball, collect stars, avoid obstacles, and try to achieve the highest score.

The application is containerized using Docker and served through Nginx Alpine.

## Game Features

- Interactive ball movement using WASD or arrow keys.
- Collect stars to increase your score.
- Avoid obstacles to protect your lives.
- Increasing difficulty across levels.
- Pause and resume gameplay using Space.
- Score, lives, and level tracking.
- High-score persistence using browser localStorage.
- Responsive game interface.

## Controls

| Key | Action |
|---|---|
| Arrow Keys / WASD | Move |
| Space | Pause / Resume |
| Start Game | Begin gameplay |
| Restart | Restart game |

## Technologies Used

- HTML5
- CSS3
- JavaScript
- HTML5 Canvas
- Docker
- Nginx Alpine
- Linux

## Project Structure

```text
bouncing-ball-docker/
├── website/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── images/
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

## Docker Setup

### Build Docker Image

```bash
docker build -t bouncing-ball:v2 .
```

### Run Container

```bash
docker run -d --name bouncing-ball -p 8000:80 bouncing-ball:v2
```

### Access Application

Open:

```text
http://localhost:8000
```

### Pull Existing Docker Image

```bash
docker pull ravip8446/bouncing-ball:v1
```

## Docker Concepts Demonstrated

- Docker image creation
- Container deployment
- Port mapping
- Nginx web server configuration
- Static website hosting
- Container lifecycle management

## Maintainer

Ravi Paikine

GitHub: [Ravip123](https://github.com/Ravip123)
