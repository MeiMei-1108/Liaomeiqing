/* ===================================
   全局脚本 - 设计师个人网站
   =================================== */

document.addEventListener('DOMContentLoaded', function() {
  
  // 导航栏滚动效果
  const navbar = document.querySelector('.navbar');
  let lastScroll = 0;
  
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
  });
  
  // 移动端汉堡菜单
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
    
    // 点击导航链接后关闭菜单
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }
  
  // 当前页面导航高亮
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
  
  // 作品详情弹窗
  const workCards = document.querySelectorAll('.work-card');
  const modal = document.getElementById('workModal');
  const modalClose = document.querySelector('.modal-close');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalTags = document.getElementById('modalTags');
  
  workCards.forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('.work-title').textContent;
      const description = card.querySelector('.work-description').textContent;
      const imageSrc = card.querySelector('.work-image').src;
      const tags = card.querySelectorAll('.work-tag');
      
      if (modalImage) modalImage.src = imageSrc;
      if (modalTitle) modalTitle.textContent = title;
      if (modalDescription) modalDescription.textContent = description;
      
      if (modalTags) {
        modalTags.innerHTML = '';
        tags.forEach(tag => {
          const tagSpan = document.createElement('span');
          tagSpan.className = 'work-tag';
          tagSpan.textContent = tag.textContent;
          modalTags.appendChild(tagSpan);
        });
      }
      
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });
  
  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    });
    
    // 点击弹窗外部关闭
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
      }
    });
  }
  
  // 关闭弹窗的 ESC 键
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
  
  // 技能进度条动画
  const skillBars = document.querySelectorAll('.skill-progress');
  
  const animateSkillBars = () => {
    skillBars.forEach(bar => {
      const percentage = bar.getAttribute('data-percentage');
      const rect = bar.getBoundingClientRect();
      const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
      
      if (isVisible && !bar.classList.contains('animated')) {
        bar.style.width = percentage + '%';
        bar.classList.add('animated');
      }
    });
  };
  
  if (skillBars.length > 0) {
    window.addEventListener('scroll', animateSkillBars);
    animateSkillBars();
  }
  
  // 联系表单提交
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('name')?.value;
      const email = document.getElementById('email')?.value;
      const message = document.getElementById('message')?.value;
      
      if (!name || !email || !message) {
        showNotification('请填写所有必填字段', 'error');
        return;
      }
      
      if (!isValidEmail(email)) {
        showNotification('请输入有效的邮箱地址', 'error');
        return;
      }
      
      showNotification('留言提交成功！我会尽快与您联系', 'success');
      contactForm.reset();
    });
  }
  
  // 邮箱验证
  function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  
  // 提示通知
  function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      background: ${type === 'success' ? '#52C41A' : type === 'error' ? '#FF4D4F' : '#165DFF'};
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 12px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      z-index: 3000;
      animation: slideIn 0.3s ease-out;
      font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
      notification.style.animation = 'slideOut 0.3s ease-out';
      setTimeout(() => {
        notification.remove();
      }, 300);
    }, 3000);
  }
  
  // 添加通知动画
  if (!document.getElementById('notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      @keyframes slideIn {
        from {
          transform: translateX(400px);
          opacity: 0;
        }
        to {
          transform: translateX(0);
          opacity: 1;
        }
      }
      @keyframes slideOut {
        from {
          transform: translateX(0);
          opacity: 1;
        }
        to {
          transform: translateX(400px);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }
  
  // 页面元素淡入动画
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  const animateElements = document.querySelectorAll('.card, .work-card, .timeline-item, .contact-item');
  animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
  });
  
});

// 返回上一页函数
function goBack() {
  // 如果有历史记录，返回上一页
  if (window.history.length > 1) {
    window.history.back();
  } else {
    // 如果没有历史记录，默认跳转到作品列表页
    window.location.href = 'works.html';
  }
}
