let slideIndex = 1;

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    loadNews();
    initializeContactForm();
    initializeSlideshow();
});

function initializeNavigation() {
    const menuLinks = document.querySelectorAll('.menu-link');
    const sections = document.querySelectorAll('section');
    
    document.getElementById('home').style.display = 'block';
    
    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            sections.forEach(section => {
                section.style.display = 'none';
            });
            
            const targetId = this.getAttribute('href').substring(1);
            document.getElementById(targetId).style.display = 'block';
            
            document.getElementById(targetId).classList.add('fade-in');
            
            setTimeout(() => {
                document.getElementById(targetId).classList.remove('fade-in');
            }, 1000);
            
            menuLinks.forEach(item => {
                item.style.backgroundColor = '';
            });
            this.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
        });
    });
}

function loadNews() {

    const news = [
        { title: 'Тест', content: 'хорошо написал тест по web-приложениям' },
        { title: 'Развитие', content: 'Начал изучать язык Javascript и HTML' },
        { title: 'Предстоящая защита', content: 'Буду защищать работу по мобильным и web-приложениям' }
    ];
    
    const newsList = document.getElementById('news-list');
    
    news.forEach(item => {
        const newsItem = document.createElement('div');
        newsItem.className = 'news-item';
        newsItem.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.content}</p>
        `;
        newsList.appendChild(newsItem);
    });
}

function initializeContactForm() {
    document.getElementById('message-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        
        document.getElementById('form-message').innerHTML = `
            <div style="background-color: #d4edda; color: #155724; padding: 15px; border-radius: 4px;">
                Спасибо, ${name}! Ваше сообщение успешно отправлено.
            </div>
        `;
        
        document.getElementById('message-form').reset();
    });
}

function initializeSlideshow() {
    showSlides(slideIndex);
}

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    let dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].style.display = "block";
        dots[slideIndex - 1].className += " active";
    }
    
    setTimeout(() => {
        plusSlides(1);
    }, 10000);
}