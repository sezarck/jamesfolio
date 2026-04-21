// Base de données centrale des certificats
const certificatesData = {
    web: {
        title: "Développement Web",
        icon: "code",
        description: "Certifications en développement web moderne",
        certificates: [
            {
                id: "html-essentials",
                title: "HTML Essentials",
                description: "Formation complète en développement web avec HTML",
                badge: "Fondamentaux",
                date: "Janvier 2026",
                file: "HTML_Essentials_certificate_jamesngnimpea06-gmail-com_83f5b04e-2da7-4c1e-8121-b7d40403fbae.pdf"
            },
            {
                id: "css-essentials",
                title: "CSS Essentials",
                description: "Formation complète en développement web avec CSS",
                badge: "Design",
                date: "Mars 2026",
                file: "CSS_Essentials_certificate_jamesngnimpea06-gmail-com_f86932c9-335a-41db-8df7-a667fada179c.pdf"
            },
            {
                id: "javascript-essentials",
                title: "JavaScript Essentials 1",
                description: "Formation complète en développement web avec JavaScript",
                badge: "Dynamique",
                date: "Février 2026",
                file: "JavaScript_Essentials_1_certificate_jamesngnimpea06-gmail-com_929af99a-436c-4bcb-a83d-651cce56bb73.pdf"
            }
        ]
    },
    cybersecurity: {
        title: "Cybersécurité",
        icon: "shield",
        description: "Certifications en sécurité informatique",
        certificates: [
            {
                id: "cybersecurity-intro",
                title: "Introduction to Cybersecurity",
                description: "Fondamentaux de la cybersécurité, menaces et contre-mesures",
                badge: "Fondamentaux",
                date: "Décembre 2025",
                file: "Introduction_to_Cybersecurity_certificate_jamesngnimpea06-gmail-com_71aa131c-bd51-4306-bb2f-87d75f31552e (2).pdf"
            }
        ]
    },
    hardware: {
        title: "Matériel Informatique",
        icon: "cpu",
        description: "Certifications en matériel et maintenance",
        certificates: [
            {
                id: "computer-hardware",
                title: "Computer Hardware Basics",
                description: "Fondamentaux du matériel informatique",
                badge: "Matériel",
                date: "Novembre 2025",
                file: "Computer_Hardware_Basics_certificate_jamesngnimpea06-gmail-com_d84b12c9-2ce6-49d0-94fb-c57d33b5ba4d.pdf"
            }
        ]
    },
    support: {
        title: "Support IT",
        icon: "headphones",
        description: "Certifications en support technique",
        certificates: [
            {
                id: "it-customer-support",
                title: "IT Customer Support Basics",
                description: "Fondamentaux du support client informatique",
                badge: "Support",
                date: "Octobre 2025",
                file: "IT_Customer_Support_Basics_certificate_jamesngnimpea06-gmail-com_d70be0e9-b41a-40e5-911a-54d2d7a5a0e7.pdf"
            }
        ]
    },
    english: {
        title: "Anglais IT",
        icon: "globe",
        description: "Certifications en anglais pour l'informatique",
        certificates: [
            {
                id: "english-it-1",
                title: "English for IT 1",
                description: "Anglais spécialisé pour le domaine informatique - Niveau 1",
                badge: "Langue",
                date: "Septembre 2025",
                file: "English_for_IT_1_certificate_jamesngnimpea06-gmail-com_0c580a90-61a1-4155-aa61-1682cee6b04b.pdf"
            },
            {
                id: "english-it-2",
                title: "English for IT 2",
                description: "Anglais spécialisé pour le domaine informatique - Niveau 2",
                badge: "Langue",
                date: "Novembre 2025",
                file: "English_for_IT_2_certificate_jamesngnimpea06-gmail-com_2b75d8ad-0e9e-489c-8991-d42ee34f56a5.pdf"
            }
        ]
    }
};

// Fonction pour générer les cartes de certificats
function generateCertificateCards() {
    const container = document.getElementById('certificates-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    Object.entries(certificatesData).forEach(([category, data]) => {
        const card = document.createElement('a');
        card.href = `certificats-${category}.html`;
        card.className = 'certificate-card';
        
        const count = data.certificates.length;
        const latestDate = data.certificates.reduce((latest, cert) => {
            return cert.date > latest ? cert.date : latest;
        }, data.certificates[0]?.date || '2024');
        
        // Récupérer les traductions
        const currentLang = window.currentLang || 'fr';
        const translations = window.translations || {};
        const t = translations[currentLang] || {};
        
        card.innerHTML = `
            <div class="certificate-icon">
                <i data-lucide="${data.icon}" size="28"></i>
            </div>
            <h3>${t[category] || data.title}</h3>
            <p>${count} ${t.certificates || 'certifications'} en ${(t[category + 'CertDesc'] || data.description).toLowerCase()}</p>
            <div class="certificate-meta">
                <span class="certificate-date">${latestDate}</span>
                <span class="certificate-badge">${count} ${t.certificates || 'certificats'}</span>
            </div>
        `;
        
        container.appendChild(card);
    });
    
    // Réinitialiser les icônes Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Fonction pour générer une page de certificats spécifique
function generateCategoryCertificates(category) {
    const data = certificatesData[category];
    if (!data) return;
    
    const container = document.getElementById('certificates-grid');
    if (!container) return;
    
    container.innerHTML = '';
    
    data.certificates.forEach(cert => {
        const item = document.createElement('div');
        item.className = 'certificate-item';
        
        item.innerHTML = `
            <div class="certificate-header">
                <div class="certificate-title">
                    <h3>${cert.title}</h3>
                    <p>${cert.description}</p>
                </div>
                <span class="certificate-badge">${cert.badge}</span>
            </div>
            <div class="certificate-meta">
                <span class="certificate-date">
                    <i data-lucide="calendar" size="14"></i>
                    ${cert.date}
                </span>
                <div class="certificate-actions">
                    <a href="${cert.file}" target="_blank" class="view-btn">
                        <i data-lucide="eye" size="14"></i>
                        Voir
                    </a>
                    <a href="${cert.file}" download class="download-btn">
                        <i data-lucide="download" size="14"></i>
                        Télécharger
                    </a>
                </div>
            </div>
        `;
        
        container.appendChild(item);
    });
    
    // Réinitialiser les icônes Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Export pour utilisation dans les pages
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { certificatesData, generateCertificateCards, generateCategoryCertificates };
}
