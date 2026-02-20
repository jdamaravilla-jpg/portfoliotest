
// FOR ACTIVE NAV
const sections = document.querySelectorAll("section");
const navLi = document.querySelectorAll("header ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 100) {
      current = section.getAttribute("id");
    }
  });

  navLi.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});


function openLightbox(src) {
  document.getElementById("lightbox-img").src = src;
  document.getElementById("lightbox").style.display = "flex";
}

function closeLightbox() {
  document.getElementById("lightbox").style.display = "none";
}

// Weather API
async function getWeather() {
    const lat = 14.12;   
    const lon = 122.95;  
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`
        );
        const data = await response.json();
        document.getElementById("temp").innerText = 
            Math.round(data.current_weather.temperature);
    } catch (error) {
        console.log("Weather error:", error);
        document.getElementById("temp").innerText = "N/A";
    }
}
getWeather();



// This is GIT API
async function fetchGitHubRepos() {
    const username = "coldzzblanks-code"; 
    const container = document.getElementById("github-projects");

    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?sort=updated`);
        const repos = await response.json();

     
        container.innerHTML = "";

      
        repos.filter(repo => !repo.fork).slice(0, 6).forEach(repo => {
            const card = document.createElement("div");
            card.className = "project-card"; 

            card.innerHTML = `
                <div class="project-info">
                    <h3>${repo.name.replace(/-/g, ' ')}</h3>
                    <p>${repo.description || "No description provided. Click to view more on GitHub."}</p>
                    <div class="lang-use">
                        <span>Main Tech:</span>
                        <span class="highlight">${repo.language || "Various"}</span>
                    </div>
                    <a href="${repo.html_url}" target="_blank" class="btn">View Repo &rarr;</a>
                </div>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        container.innerHTML = "<p>Error loading projects. Check your connection.</p>";
        console.error("GitHub API Error:", error);
    }
}
fetchGitHubRepos();

// EMAIL API
document.addEventListener('DOMContentLoaded', function() {
    (function() {
        emailjs.init("opih_2w6ZG6lg0X3F"); 
    })();

    const contactForm = document.getElementById('contact-form1'); 
    const statusMsg = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();
            const btn = document.getElementById('send-btn');
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            emailjs.sendForm('service_asn2u0y', 'template_irxhb4r', this)
                .then(function() {
                    statusMsg.innerText = "Message sent successfully! 🚀";
                    statusMsg.style.color = "#64ffda";
                    contactForm.reset();
                    btn.innerText = 'Send Message';
                    btn.disabled = false;
                }, function(error) {
                    statusMsg.innerText = "Failed to send. Please try again.";
                    statusMsg.style.color = "#ff4d4d";
                    btn.innerText = 'Send Message';
                    btn.disabled = false;
                    console.log('FAILED...', error);
                });
        });
    } else {
        console.error("ID Mismatch: Could not find 'contact-form1' in the HTML.");
    }
});

document.addEventListener('DOMContentLoaded', function() {
    const menuIcon = document.querySelector('#menu-icon');
    const navLinks = document.querySelector('.nav-links');

    if (menuIcon) {
        menuIcon.onclick = () => {
         
            navLinks.classList.toggle('active');
            menuIcon.classList.toggle('bx-x');
        };
    }

    // Close menu when clicking a link 
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.onclick = () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('bx-x');
        };
    });
});