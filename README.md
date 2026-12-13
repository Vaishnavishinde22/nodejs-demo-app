# nodejs-demo-app
My First DevOps Project

# DevOps Internship - Task 1

## Project Title
Automate Code Deployment Using CI/CD Pipeline
(GitHub Actions)

## Project Objective
To create an automated CI/CD pipeline for a
Node.js web application using GitHub Actions
and Docker.

## Tools Used
- GitHub
- GitHub Actions
- Node.js
- Docker
- Docker Hub

## Project Files
- server.js - Node.js application
- package.json - Project configuration
- Dockerfile - Docker image configuration
- .github/workflows/main.yml - CI/CD workflow
- README.md - Project documentation

## CI/CD Workflow

1. Code is stored in GitHub.
2. GitHub Actions starts automatically when
   code is pushed to the main branch.
3. Node.js environment is configured.
4. Dependencies are installed.
5. Application tests are executed.
6. Docker image is created.
7. GitHub Actions logs in to Docker Hub.
8. Docker image is pushed to Docker Hub.

## Docker Hub
Docker Image:
YOUR-DOCKER-USERNAME/nodejs-demo-app:latest

Replace the username with your actual
Docker Hub username.

## Result
The CI/CD pipeline automatically tests the
Node.js application, builds a Docker image
and pushes it to Docker Hub.

## Conclusion
This project helped me understand CI/CD
automation, GitHub Actions, Docker
containerization and Docker Hub image publishing.
