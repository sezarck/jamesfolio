// Système de traduction pour le portfolio
const translations = {
    fr: {
        // Navigation
        home: "Accueil",
        skills: "Compétences",
        portfolio: "Projets",
        certificates: "Certificats",
        contact: "Contact",
        
        // Hero section
        heroTitle: "Solutions Digitales",
        heroSubtitle1: "Développeur Web Full Stack",
        heroSubtitle2: "Expert Cybersécurité",
        heroSubtitle3: "Designer UI/UX",
        heroDescription: "Futur ingénieur logiciel spécialisé dans la conception d'applications robustes et l'optimisation de systèmes. Je transforme les problèmes complexes en solutions numériques fluides.",
        studentStatus: "Étudiant en Génie Logiciel à l'IUGET",
        contactMe: "Me contacter",
        downloadCV: "Télécharger CV",
        
        // Section Skills
        mySkills: "Expertise <span>Technique</span>",
        webDevelopment: "Développement",
        systemsTools: "Systèmes & Outils",
        maintenanceSecurity: "Maintenance & Sécurité",
        webDevDesc: "HTML5, CSS3, JavaScript ES6+, React, Vue.js, Node.js, PHP",
        cybersecurity: "Cybersécurité", 
        cyberDesc: "Sécurité réseau, cryptographie, audit de vulnérabilités, pentesting",
        uiDesign: "Design UI/UX",
        uiDesc: "Figma, Adobe XD, prototypage, design responsive, accessibilité",
        database: "Bases de Données",
        dbDesc: "MySQL, PostgreSQL, MongoDB, Redis, optimisation SQL",
        cloud: "Cloud & DevOps",
        cloudDesc: "AWS, Docker, Kubernetes, CI/CD, monitoring",
        mobile: "Développement Mobile",
        mobileDesc: "React Native, Flutter, Swift, Kotlin, PWA",
        
        // Section Portfolio
        myProjects: "Mes <span>Réalisations</span>",
        project1Title: "E-Commerce Platform",
        project1Desc: "Boutique en ligne moderne avec panier intégré et paiement sécurisé",
        project2Title: "Task Management App",
        project2Desc: "Application de gestion de tâches collaborative en temps réel",
        project3Title: "Security Dashboard",
        project3Desc: "Tableau de bord de monitoring de sécurité réseau",
        
        // Section Certificates
        myCertificates: "Mes Certifications",
        seeOtherCertificates: "Voir autres certificats",
        webDev: "Développement Web",
        webDevCertDesc: "Certifications en développement web moderne",
        mobileDev: "Développement Mobile",
        mobileDevCertDesc: "Certifications en développement mobile natif et multiplateforme",
        cyberSec: "Cybersécurité",
        cyberSecCertDesc: "Certifications en sécurité informatique",
        hardware: "Matériel Informatique",
        hardwareCertDesc: "Certifications en matériel et maintenance",
        support: "Support IT",
        supportCertDesc: "Certifications en support technique",
        englishIT: "Anglais IT",
        englishITCertDesc: "Certifications en anglais pour l'informatique",
        
        // Contact section
        startProject: "Démarrons <span>un Projet</span>",
        contactDirect: "Contact direct",
        contactInfo: "N'hésitez pas à me contacter pour discuter de vos projets",
        sendButton: "Envoyer Message",
        
        // Certificate pages
        backToPortfolio: "Retour au Portfolio",
        see: "Voir",
        download: "Télécharger",
        certificates: "Certifications",
        moreCertificates: "Plus de certificats",
        discoverMore: "Découvrir plus de certificats",
        
        // Form labels
        name: "Nom",
        email: "Email",
        subject: "Sujet",
        message: "Message"
    },
    
    en: {
        // Navigation
        home: "Home",
        skills: "Skills",
        portfolio: "Portfolio",
        certificates: "Certificates",
        contact: "Contact",
        
        // Hero section
        heroTitle: "Digital Solutions",
        heroSubtitle1: "Full Stack Web Developer",
        heroSubtitle2: "Cybersecurity Expert",
        heroSubtitle3: "UI/UX Designer",
        heroDescription: "Future software engineer specializing in robust application design and system optimization. I transform complex problems into fluid digital solutions.",
        studentStatus: "Software Engineering Student at IUGET",
        contactMe: "Contact Me",
        downloadCV: "Download CV",
        
        // Section Skills
        mySkills: "Technical <span>Expertise</span>",
        webDevelopment: "Development",
        systemsTools: "Systems & Tools",
        maintenanceSecurity: "Maintenance & Security",
        webDevDesc: "HTML5, CSS3, JavaScript ES6+, React, Vue.js, Node.js, PHP",
        cybersecurity: "Cybersecurity", 
        cyberDesc: "Network security, cryptography, vulnerability assessment, pentesting",
        uiDesign: "UI/UX Design",
        uiDesc: "Figma, Adobe XD, prototyping, responsive design, accessibility",
        database: "Databases",
        dbDesc: "MySQL, PostgreSQL, MongoDB, Redis, SQL optimization",
        cloud: "Cloud & DevOps",
        cloudDesc: "AWS, Docker, Kubernetes, CI/CD, monitoring",
        mobile: "Mobile Development",
        mobileDesc: "React Native, Flutter, Swift, Kotlin, PWA",
        
        // Section Portfolio
        myProjects: "My <span>Projects</span>",
        project1Title: "E-Commerce Platform",
        project1Desc: "Modern online store with integrated cart and secure payment",
        project2Title: "Task Management App",
        project2Desc: "Real-time collaborative task management application",
        project3Title: "Security Dashboard",
        project3Desc: "Network security monitoring dashboard",
        
        // Section Certificates
        myCertificates: "My Certifications",
        seeOtherCertificates: "See other certificates",
        webDev: "Web Development",
        webDevCertDesc: "Certifications in modern web development",
        mobileDev: "Mobile Development",
        mobileDevCertDesc: "Certifications in native and cross-platform mobile development",
        cyberSec: "Cybersecurity",
        cyberSecCertDesc: "Certifications in computer security",
        hardware: "Hardware",
        hardwareCertDesc: "Certifications in hardware and maintenance",
        support: "IT Support",
        supportCertDesc: "Certifications in technical support",
        englishIT: "English IT",
        englishITCertDesc: "Certifications in English for IT",
        
        // Contact section
        startProject: "Let's Start <span>a Project</span>",
        contactDirect: "Direct Contact",
        contactInfo: "Feel free to contact me to discuss your projects",
        sendButton: "Send Message",
        
        // Certificate pages
        backToPortfolio: "Back to Portfolio",
        see: "View",
        download: "Download",
        certificates: "Certificates",
        moreCertificates: "More certificates",
        discoverMore: "Discover more certificates",
        
        // Form labels
        name: "Name",
        email: "Email",
        subject: "Subject",
        message: "Message"
    }
};

// Langue actuelle
let currentLang = localStorage.getItem('language') || 'fr';

// Fonction pour changer la langue
function changeLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    updateLanguage();
    updateLanguageButton();
}

// Fonction pour mettre à jour les traductions
function updateLanguage() {
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[currentLang][key]) {
            // Gérer les éléments avec du contenu mixte (texte + spans)
            if (element.querySelector('span')) {
                const span = element.querySelector('span');
                const translation = translations[currentLang][key];
                // Extraire le texte avant et après le span
                const parts = translation.split('<span>');
                if (parts.length === 2) {
                    const beforeSpan = parts[0];
                    const afterSpan = parts[1].replace('</span>', '');
                    element.childNodes[0].textContent = beforeSpan;
                    span.textContent = afterSpan;
                } else {
                    element.innerHTML = translation;
                }
            } else {
                element.textContent = translations[currentLang][key];
            }
        }
    });
    
    // Mettre à jour les attributs placeholder
    const placeholderElements = document.querySelectorAll('[data-translate-placeholder]');
    placeholderElements.forEach(element => {
        const key = element.getAttribute('data-translate-placeholder');
        if (translations[currentLang][key]) {
            element.placeholder = translations[currentLang][key];
        }
    });
    
    // Mettre à jour les attributs href pour les pages de certificats
    const linkElements = document.querySelectorAll('[data-translate-href]');
    linkElements.forEach(element => {
        const key = element.getAttribute('data-translate-href');
        if (translations[currentLang][key]) {
            element.textContent = translations[currentLang][key];
        }
    });
}

// Fonction pour mettre à jour le bouton de langue
function updateLanguageButton() {
    const langButton = document.getElementById('lang-toggle');
    if (langButton) {
        langButton.innerHTML = currentLang === 'fr' ? 
            '<i data-lucide="globe" size="16"></i> EN' : 
            '<i data-lucide="globe" size="16"></i> FR';
        
        // Réinitialiser les icônes Lucide
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
}

// Fonction d'initialisation
function initTranslation() {
    updateLanguage();
    updateLanguageButton();
    
    // Ajouter l'écouteur d'événement pour le bouton de langue
    const langButton = document.getElementById('lang-toggle');
    if (langButton) {
        langButton.addEventListener('click', () => {
            changeLanguage(currentLang === 'fr' ? 'en' : 'fr');
        });
    }
}

// Export pour utilisation dans les pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, changeLanguage, updateLanguage, initTranslation };
}
