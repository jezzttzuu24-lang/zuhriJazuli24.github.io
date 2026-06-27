document.addEventListener("DOMContentLoaded", () => {


    const navbar = document.querySelector("nav");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll(".content-section");
    const backToTop = document.getElementById("backToTop");

    navLinks.forEach(link => {
        link.addEventListener("click", function(e){
            e.preventDefault();
            const targetID = this.getAttribute("href");
            const target = document.querySelector(targetID);
            if(target){
                const navbarHeight = navbar.offsetHeight;
                const position =
                    target.offsetTop - navbarHeight;
                window.scrollTo({
                    top: position,
                    behavior: "smooth"
                });
            }
        });
    });

   
    window.addEventListener("scroll", ()=>{
        if(window.scrollY > 60){
            navbar.classList.add("scrolled");
        }else{
            navbar.classList.remove("scrolled");
        }
    });

    function activeMenu(){
        let current = "";
        sections.forEach(section=>{
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if(pageYOffset >= sectionTop){
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link=>{
            link.classList.remove("active");
            if(link.getAttribute("href") === "#" + current){
                link.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", activeMenu);
    activeMenu();
    const reveals = document.querySelectorAll(".reveal");
    function revealSection(){
        const windowHeight = window.innerHeight;
        reveals.forEach(reveal=>{
            const revealTop = reveal.getBoundingClientRect().top;
            if(revealTop < windowHeight - 100){
                reveal.classList.add("active");
            }
        });
    }

    window.addEventListener("scroll", revealSection);
    revealSection();

    if(backToTop){
        window.addEventListener("scroll", ()=>{
            if(window.scrollY > 400){
                backToTop.style.display = "block";
            }else{
                backToTop.style.display = "none";
            }
        });

        backToTop.addEventListener("click", ()=>{
            window.scrollTo({
                top:0,
                behavior:"smooth"
            });
        });
    }

    const title = document.querySelector("header h1");
    if(title){
        const text = title.innerText;
        title.innerText = "";
        let i = 0;
        function typing(){
            if(i < text.length){
                title.innerHTML += text.charAt(i);
                i++;
                setTimeout(typing,80);
            }
        }
        typing();

    }

    const galleryItems = document.querySelectorAll(".gallery-item");
    galleryItems.forEach(item=>{
        item.addEventListener("mouseenter",()=>{
            item.style.transform="translateY(-8px) scale(1.02)";
        });
        item.addEventListener("mouseleave",()=>{
            item.style.transform="translateY(0) scale(1)";
        });
    });

    const header = document.querySelector("header");
    window.addEventListener("scroll",()=>{
        let offset = window.pageYOffset;
        header.style.backgroundPositionY = offset * 0.4 + "px";
    });

    navLinks.forEach(link=>{
        link.addEventListener("click",function(){
            this.style.transform="scale(.92)";
            setTimeout(()=>{
                this.style.transform="scale(1)";
            },150);
        });
    });

    window.addEventListener("load",()=>{
        document.body.style.opacity="1";
    });
});