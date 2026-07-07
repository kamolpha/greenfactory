// navbar-component.js

function loadNavbar() {
    const container = document.getElementById('navbar-container');
    if (!container) return;

    // โครงสร้าง HTML ของเมนูบาร์ในรูปแบบ String Template
    const navbarHTML = `
    <header class="navbar">
        <div class="logo">
            <span class="logo-icon">🍃</span>
            <div>
                <span class="logo-title">GREENFACTORY</span>
                <span class="logo-subtitle">INSIGHT</span>
            </div>
        </div>
        <nav class="nav-links">
            <a href="index.html" id="nav-index">หน้าแรก</a>
            <a href="about.html" id="nav-about">เกี่ยวกับเรา</a>
            <a href="solutions.html" id="nav-solutions">โซลูชัน</a>
            <a href="news.html" id="nav-news">ข่าวสารและกิจกรรม</a>
            <a href="#" id="nav-contact">ติดต่อเรา</a>
        </nav>
        <div class="nav-right">
            <a href="#" class="btn-text-login">เข้าสู่ระบบ</a>
            <a href="#" class="btn-consult">ขอรับคำปรึกษา</a>
        </div>
    </header>
    `;

    // พ่นโค้ด HTML เข้าไปในกล่องรับของแต่ละหน้า
    container.innerHTML = navbarHTML;

    // ดึงชื่อไฟล์ปัจจุบันจาก URL (เช่น index.html, about.html)
    const currentPath = window.location.pathname.split("/").pop();
    
    // ตรวจสอบและเติมคลาส active เพื่อไฮไลต์เมนูตามหน้าจริง
    if (currentPath === "index.html" || currentPath === "") {
        document.getElementById('nav-index')?.classList.add('active');
    } else if (currentPath === "about.html") {
        document.getElementById('nav-about')?.classList.add('active');
    } else if (currentPath === "solutions.html") {
        document.getElementById('nav-solutions')?.classList.add('active');
    } else if (currentPath === "news.html") {
        document.getElementById('nav-news')?.classList.add('active');
    }
}

// สั่งให้ทำงานทันทีเมื่อโครงสร้างหน้าเว็บหลักโหลดเสร็จ
document.addEventListener("DOMContentLoaded", loadNavbar);