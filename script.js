// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Show progress function
function showProgress() {
    const progressText = document.getElementById('progressText');
    const progressFill = document.getElementById('progressFill');
    
    // Animate progress bar
    progressFill.style.width = '37.5%';
    
    // Update text with animation
    progressText.style.opacity = '0';
    setTimeout(() => {
        progressText.textContent = 'Stage 3 of 8 Complete: AWS Deployment Live! 🌐';
        progressText.style.opacity = '1';
        progressText.style.transition = 'opacity 0.5s ease';
    }, 300);
    
    // Scroll to progress section
    document.getElementById('projects').scrollIntoView({
        behavior: 'smooth'
    });
}

// Add scroll effect to header
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.2)';
    } else {
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// Add animation on page load
window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    heroContent.style.opacity = '0';
    heroContent.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
        heroContent.style.transition = 'all 1s ease';
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }, 100);
});

// Console message for developers
console.log('%c🚀 AWS Learning Journey - Stage 3 Complete!', 'color: #667eea; font-size: 20px; font-weight: bold;');
console.log('%cWebsite now live on AWS EC2!', 'color: #28a745; font-size: 16px; font-weight: bold;');
console.log('%cProgress through 8 stages:', 'color: #764ba2; font-size: 14px;');
console.log('Stage 1: Local Website & Git ✅');
console.log('Stage 2: Docker Container ✅');
console.log('Stage 3: AWS Deployment ✅ (Current)');
console.log('Stage 4: Terraform IaC (Next Up)');
console.log('Stage 5: Kubernetes/EKS (Coming Soon)');
console.log('Stage 6: CI/CD Pipeline (Coming Soon)');
console.log('Stage 7: Performance & Monitoring (Coming Soon)');
console.log('Stage 8: Production Hardening (Coming Soon)');