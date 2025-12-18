# AWS Learning Journey - Portfolio Website

A progressive web development project that evolves through 8 stages, from a simple local website to a production-ready AWS deployment with full DevOps automation.

## 🎯 Project Overview

This project follows a **cumulative building approach** where each stage enhances the previous stage's deliverable:

```
Stage 1: Local Website (Current)
    ↓ (containerize)
Stage 2: + Docker Container
    ↓ (deploy to cloud)
Stage 3: + AWS Manual Deployment
    ↓ (automate infrastructure)
Stage 4: + Terraform Infrastructure as Code
    ↓ (orchestrate containers)
Stage 5: + Kubernetes/EKS
    ↓ (automate deployments)
Stage 6: + CI/CD Pipeline
    ↓ (optimize performance)
Stage 7: + CDN, Database, Monitoring
    ↓ (harden for production)
Stage 8: + Security, Disaster Recovery
```

## 📁 Current Stage: Stage 1 - Foundation Setup

### What's Included
- `index.html` - Main portfolio webpage
- `style.css` - Responsive styling with modern design
- `script.js` - Interactive JavaScript functionality
- `README.md` - Project documentation

### Features
- Responsive design that works on all devices
- Smooth scrolling navigation
- Progress tracking for learning journey
- Modern gradient design
- Interactive elements

### How to Run Locally
1. Clone this repository
2. Open `index.html` in your web browser
3. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

## 🛠️ Technologies Used (Current Stage)
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript
- Git for version control

## 🚀 Upcoming Stages

### Stage 2: Docker Containerization
- Containerize this website with Docker
- Create production-ready Dockerfile
- Push to Docker Hub

### Stage 3: AWS Deployment
- Deploy container to AWS EC2
- Set up VPC and networking
- Configure load balancer and custom domain

### Stage 4: Infrastructure as Code
- Convert manual AWS setup to Terraform
- Version control infrastructure
- Multiple environments (dev/staging/prod)

### Stage 5: Kubernetes Orchestration
- Migrate from EC2 to Amazon EKS
- Container orchestration and auto-scaling
- Service mesh and ingress controllers

### Stage 6: CI/CD Pipeline
- GitHub Actions automation
- Automated testing and deployment
- Security scanning and quality gates

### Stage 7: Performance & Monitoring
- CloudFront CDN integration
- Database integration (RDS)
- Comprehensive monitoring with CloudWatch

### Stage 8: Production Hardening
- Security hardening with WAF
- Disaster recovery planning
- Cost optimization and blue-green deployments

## 📚 Learning Resources
- [AWS Documentation](https://docs.aws.amazon.com/)
- [Docker Documentation](https://docs.docker.com/)
- [Terraform Documentation](https://www.terraform.io/docs)
- [Kubernetes Documentation](https://kubernetes.io/docs/)

## 📝 Progress Log

### ✅ Stage 1 Completed (Current)
- [x] Created responsive portfolio website
- [x] Implemented modern CSS with animations
- [x] Added interactive JavaScript functionality
- [x] Set up Git repository and documentation
- [x] Prepared development environment

### 🔄 Next: Stage 2 - Docker Containerization
- [ ] Create Dockerfile
- [ ] Build and test container locally
- [ ] Optimize with multi-stage build
- [ ] Push to Docker Hub

---

**Last Updated:** December 2024  
**Current Stage:** 1 of 8 (Foundation Setup)