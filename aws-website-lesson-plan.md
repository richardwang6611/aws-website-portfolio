# AWS Website Development Lesson Plan
*A progressive guide building from basic website to production-ready AWS deployment*

## Course Overview
This lesson plan follows a **cumulative building approach** where each stage enhances and builds upon the previous stage's deliverables. You'll evolve the same project from a simple local website to a fully automated, scalable production system.

**Duration:** 8-10 weeks (2-3 hours per week)
**Prerequisites:** Basic HTML/CSS/JS knowledge, command line familiarity

---

## 🏗️ **Stage 1: Foundation - Local Website & Git** (Week 1)
### What You're Building
A simple portfolio website running locally with version control

### Learning Objectives
- Create a basic website structure
- Set up development environment
- Initialize version control

### Topics Covered
- HTML/CSS/JS project structure
- Git fundamentals and GitHub
- Development environment setup
- AWS account creation (for future stages)

### Hands-on Activities
1. Build a simple portfolio website (index.html, style.css, script.js)
2. Initialize Git repository and push to GitHub
3. Create AWS account and configure CLI
4. Install Docker Desktop and Terraform (for upcoming stages)

### Stage Deliverable
✅ **Portfolio website running locally + GitHub repository**

---

## 📦 **Stage 2: Containerization - Same Website in Docker** (Week 2)
### What You're Building
**Building on Stage 1:** Take your existing website and containerize it

### Learning Objectives
- Containerize the website from Stage 1
- Understand Docker fundamentals
- Create production-ready container

### Topics Covered
- Docker basics (images, containers, Dockerfile)
- Nginx web server configuration
- Multi-stage builds for optimization
- Container registries (Docker Hub)

### Hands-on Activities
1. Create Dockerfile for your Stage 1 website
2. Build and run container locally (replaces local file serving)
3. Optimize with multi-stage build and Nginx
4. Push container image to Docker Hub
5. Test container deployment locally

### Stage Deliverable
✅ **Same website now running in Docker container + published to Docker Hub**

---

## ☁️ **Stage 3: AWS Deployment - Container to Cloud** (Week 3)
### What You're Building
**Building on Stage 2:** Deploy your containerized website to AWS manually

### Learning Objectives
- Deploy container from Stage 2 to AWS
- Understand core AWS networking
- Manual cloud infrastructure setup

### Topics Covered
- EC2 instances and security groups
- VPC and subnet configuration
- Application Load Balancer
- Route 53 DNS management

### Hands-on Activities
1. Create VPC and subnets for your website
2. Launch EC2 instance and deploy your Docker container
3. Configure Application Load Balancer for your website
4. Set up custom domain pointing to your AWS-hosted site
5. Secure with proper security groups

### Stage Deliverable
✅ **Your containerized website now running on AWS with custom domain**

---

## 🏗️ **Stage 4: Infrastructure as Code - Automate Your AWS Setup** (Week 4-5)
### What You're Building
**Building on Stage 3:** Convert your manual AWS infrastructure to Terraform code

### Learning Objectives
- Recreate Stage 3 infrastructure with Terraform
- Version control infrastructure
- Enable multiple environments

### Topics Covered
- Terraform fundamentals and HCL syntax
- AWS provider and resource management
- State management and remote backends
- Terraform modules and best practices

### Hands-on Activities
1. Write Terraform code to recreate your Stage 3 VPC/EC2/ALB setup
2. Destroy manual infrastructure and recreate with Terraform
3. Set up remote state storage in S3
4. Create reusable modules for your infrastructure
5. Deploy dev/staging/prod environments of your website

### Stage Deliverable
✅ **Same AWS website now managed by Terraform with multiple environments**

---

## 🚢 **Stage 5: Kubernetes - Scale Your Container** (Week 6)
### What You're Building
**Building on Stage 4:** Replace EC2 deployment with Kubernetes (EKS)

### Learning Objectives
- Migrate from EC2 to Kubernetes orchestration
- Understand container orchestration benefits
- Implement auto-scaling

### Topics Covered
- Kubernetes fundamentals (pods, services, deployments)
- Amazon EKS cluster management
- Ingress controllers and load balancing
- Horizontal Pod Autoscaling

### Hands-on Activities
1. Add EKS cluster to your existing Terraform infrastructure
2. Create Kubernetes manifests for your website container
3. Migrate your website from EC2 to EKS
4. Configure ingress and auto-scaling
5. Update DNS to point to EKS load balancer

### Stage Deliverable
✅ **Your website now running on Kubernetes with auto-scaling capabilities**

---

## 🔄 **Stage 6: CI/CD Pipeline - Automate Everything** (Week 7)
### What You're Building
**Building on Stage 5:** Add automated deployment pipeline to your GitHub repository

### Learning Objectives
- Automate the entire deployment process
- Implement testing and security scanning
- Enable continuous deployment

### Topics Covered
- GitHub Actions workflows
- Automated testing strategies
- Docker image building and scanning
- Multi-environment deployment automation

### Hands-on Activities
1. Create GitHub Actions workflow for your existing repository
2. Automate Docker image building and pushing
3. Add automated testing for your website
4. Implement security scanning
5. Automate deployment to your EKS environments

### Stage Deliverable
✅ **Full CI/CD pipeline: Git push → automated build → test → deploy to Kubernetes**

---

## 🚀 **Stage 7: Performance & Monitoring - Optimize Your System** (Week 8)
### What You're Building
**Building on Stage 6:** Add CDN, database, and monitoring to your automated system

### Learning Objectives
- Enhance performance with CDN and caching
- Add database functionality
- Implement comprehensive monitoring

### Topics Covered
- CloudFront CDN integration
- RDS database setup
- ElastiCache for performance
- CloudWatch monitoring and alerting

### Hands-on Activities
1. Add CloudFront distribution to your Terraform infrastructure
2. Integrate RDS database for dynamic content
3. Update your website to use the database
4. Implement caching with ElastiCache
5. Set up monitoring and alerting for your entire system

### Stage Deliverable
✅ **High-performance website with CDN, database, caching, and monitoring**

---

## 🔒 **Stage 8: Production Hardening - Secure & Resilient** (Week 9-10)
### What You're Building
**Building on Stage 7:** Harden your system for production with security and disaster recovery

### Learning Objectives
- Implement production security measures
- Add disaster recovery capabilities
- Optimize costs and performance

### Topics Covered
- AWS WAF and security hardening
- Backup and disaster recovery
- Blue-green deployment strategies
- Cost optimization techniques

### Hands-on Activities
1. Add WAF protection to your existing infrastructure
2. Implement automated backup strategies
3. Create disaster recovery procedures
4. Set up blue-green deployment in your CI/CD pipeline
5. Optimize costs with reserved instances and auto-scaling

### Stage Deliverable
✅ **Production-ready, secure, resilient website with disaster recovery**

---

## 📈 **Progressive Evolution Summary**

```
Stage 1: Local Website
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
Stage 8: + Security, Disaster Recovery, Cost Optimization
```

## 🎯 **Cumulative Skills Gained**
Each stage adds new capabilities while maintaining everything from previous stages:
- **Stage 1-2:** Local development and containerization
- **Stage 3-4:** Cloud deployment and infrastructure automation
- **Stage 5-6:** Container orchestration and deployment automation
- **Stage 7-8:** Performance optimization and production readiness

---

## Assessment and Projects

### Weekly Assessments
- **Week 1-2:** Basic website containerization
- **Week 3-4:** Manual AWS deployment
- **Week 5-6:** Terraform infrastructure automation
- **Week 7-8:** Kubernetes deployment
- **Week 9-10:** Complete CI/CD pipeline

### Final Project
Build and deploy a full-stack web application with:
- Frontend (React/Vue/Angular)
- Backend API (Node.js/Python/Go)
- Database (RDS PostgreSQL/MySQL)
- Complete CI/CD pipeline
- Production monitoring
- Multi-environment setup

---

## Resources and Tools

### Required Tools
- AWS CLI
- Docker Desktop
- Terraform
- kubectl
- Git
- Code editor (VS Code recommended)

### Recommended Reading
- AWS Well-Architected Framework
- Terraform documentation
- Kubernetes documentation
- Docker best practices
- GitHub Actions documentation

### Practice Environments
- AWS Free Tier
- Docker Hub free account
- GitHub free account
- Local development environment

---

## Success Metrics
By the end of this course, you will be able to:
- Deploy scalable websites on AWS
- Automate infrastructure with Terraform
- Implement CI/CD pipelines
- Manage containers with Kubernetes
- Follow DevOps best practices
- Monitor and optimize production systems

---

## Next Steps
After completing this lesson plan, consider:
- AWS certifications (Solutions Architect, DevOps Engineer)
- Advanced Kubernetes topics (service mesh, operators)
- Infrastructure security specialization
- Site Reliability Engineering (SRE) practices
- Multi-cloud deployments