// ============================================================
// COURSE CATALOG — single source of truth (72 courses / 8 categories)
// title & level are stored per language (ar / fr / en)
// ============================================================

export const LEVELS = {
  beginner: { ar: 'مبتدئ', fr: 'Débutant', en: 'Beginner' },
  intermediate: { ar: 'متوسط', fr: 'Intermédiaire', en: 'Intermediate' },
  advanced: { ar: 'متقدم', fr: 'Avancé', en: 'Advanced' },
}

export const DURATION_DAYS = 5
export const DURATION_HOURS = '09:00–17:00'

const c = (category, title, level, price, id) => ({ id, category, title, level, price })

export const courses = [
  // ---------- 1. Software & Web Development ----------
  c('software', {
    ar: 'تطوير الويب الشامل (HTML/CSS/JS/React/Node)',
    fr: 'Développement Web Full-Stack (HTML/CSS/JS/React/Node)',
    en: 'Full-Stack Web Development (HTML/CSS/JS/React/Node)',
  }, 'beginner', 25000, 1),
  c('software', {
    ar: 'تطوير تطبيقات الهاتف (React Native / Flutter)',
    fr: "Développement d'Applications Mobiles (React Native / Flutter)",
    en: 'Mobile App Development (React Native / Flutter)',
  }, 'beginner', 25000, 2),
  c('software', {
    ar: 'SaaS — بناء منتجات رقمية ونماذج اشتراك',
    fr: 'SaaS — Création de Produits Numériques & Abonnements',
    en: 'SaaS — Building Digital Products & Subscriptions',
  }, 'intermediate', 30000, 3),
  c('software', {
    ar: 'البرمجة بدون كود (Bubble/Webflow/Framer)',
    fr: 'No-Code / Low-Code (Bubble/Webflow/Framer)',
    en: 'No-Code / Low-Code (Bubble/Webflow/Framer)',
  }, 'beginner', 18000, 4),
  c('software', {
    ar: 'تطوير الواجهات الخلفية مع بايثون (Django/FastAPI)',
    fr: 'Développement Backend avec Python (Django/FastAPI)',
    en: 'Backend Development with Python (Django/FastAPI)',
  }, 'beginner', 25000, 5),
  c('software', {
    ar: 'تطوير الواجهات الأمامية مع Vue.js / Angular',
    fr: 'Développement Frontend avec Vue.js / Angular',
    en: 'Frontend Development with Vue.js / Angular',
  }, 'intermediate', 22000, 6),
  c('software', {
    ar: 'DevOps و CI/CD (Docker/Kubernetes/GitHub Actions)',
    fr: 'DevOps & CI/CD (Docker/Kubernetes/GitHub Actions)',
    en: 'DevOps & CI/CD (Docker/Kubernetes/GitHub Actions)',
  }, 'intermediate', 28000, 7),
  c('software', {
    ar: 'DevSecOps — الأمن في التطوير',
    fr: 'DevSecOps — Sécurité dans le Développement',
    en: 'DevSecOps — Security in Development',
  }, 'intermediate', 25000, 8),
  c('software', {
    ar: 'تصميم الواجهات البرمجية (REST / GraphQL)',
    fr: "Conception d'API & GraphQL / REST",
    en: 'API Design & GraphQL / REST',
  }, 'intermediate', 20000, 9),
  c('software', {
    ar: 'إدارة قواعد البيانات (PostgreSQL/MongoDB)',
    fr: 'Gestion de Bases de Données (PostgreSQL/MongoDB)',
    en: 'Database Management (PostgreSQL/MongoDB)',
  }, 'beginner', 20000, 10),

  // ---------- 2. Networking & Cybersecurity ----------
  c('networking', {
    ar: 'أساسيات الشبكات (CCNA)',
    fr: 'Fondamentaux des Réseaux (CCNA)',
    en: 'Networking Fundamentals (CCNA)',
  }, 'beginner', 20000, 11),
  c('networking', {
    ar: 'أمن الشبكات المتقدم (Fortinet/Sophos/Firewall)',
    fr: 'Sécurité Réseau Avancée (Fortinet/Sophos/Firewall)',
    en: 'Advanced Network Security (Fortinet/Sophos/Firewall)',
  }, 'intermediate', 25000, 12),
  c('networking', {
    ar: 'الأمن السيبراني للمبتدئين (أساسيات الاختراق الأخلاقي)',
    fr: 'Cybersécurité pour Débutants (Bases du Hacking Éthique)',
    en: 'Cybersecurity for Beginners (Ethical Hacking Basics)',
  }, 'beginner', 20000, 13),
  c('networking', {
    ar: 'محلل SOC — مراقبة وتحليل التهديدات',
    fr: 'Analyste SOC — Surveillance et Analyse des Menaces',
    en: 'SOC Analyst — Threat Monitoring & Analysis',
  }, 'intermediate', 28000, 14),
  c('networking', {
    ar: 'اختبار الاختراق القانوني (Pentest)',
    fr: "Pentest & Test d'Intrusion Légal",
    en: 'Pentest & Legal Penetration Testing',
  }, 'advanced', 35000, 15),
  c('networking', {
    ar: 'GRC — الحوكمة وإدارة المخاطر والامتثال',
    fr: 'GRC — Gouvernance, Risque & Conformité',
    en: 'GRC — Governance, Risk & Compliance',
  }, 'intermediate', 25000, 16),
  c('networking', {
    ar: 'إدارة أنظمة لينكس (Red Hat/CentOS)',
    fr: 'Administration Systèmes Linux (Red Hat/CentOS)',
    en: 'Linux System Administration (Red Hat/CentOS)',
  }, 'beginner', 22000, 17),
  c('networking', {
    ar: 'إدارة خوادم ويندوز (Active Directory)',
    fr: 'Administration Windows Server (Active Directory)',
    en: 'Windows Server Administration (Active Directory)',
  }, 'beginner', 20000, 18),
  c('networking', {
    ar: 'الألياف البصرية (FTTH/FTTB)',
    fr: 'Fibre Optique (FTTH/FTTB)',
    en: 'Fiber Optics (FTTH/FTTB)',
  }, 'beginner', 25000, 19),
  c('networking', {
    ar: 'VoIP و PBX (Asterisk/3CX)',
    fr: 'VoIP & PBX (Asterisk/3CX)',
    en: 'VoIP & PBX (Asterisk/3CX)',
  }, 'intermediate', 22000, 20),

  // ---------- 3. Data & AI ----------
  c('data', {
    ar: 'الذكاء الاصطناعي العملي (ChatGPT/Claude/Agents)',
    fr: 'IA Pratique (ChatGPT/Claude/Agents)',
    en: 'Practical AI (ChatGPT/Claude/Agents)',
  }, 'beginner', 25000, 21),
  c('data', {
    ar: 'تحليل البيانات مع بايثون (Pandas/NumPy)',
    fr: 'Analyse de Données avec Python (Pandas/NumPy)',
    en: 'Data Analysis with Python (Pandas/NumPy)',
  }, 'beginner', 20000, 22),
  c('data', {
    ar: 'الذكاء التنظيمي (Power BI / Tableau)',
    fr: 'Business Intelligence (Power BI / Tableau)',
    en: 'Business Intelligence (Power BI / Tableau)',
  }, 'beginner', 18000, 23),
  c('data', {
    ar: 'البيانات الضخمة — مقدمة إلى Hadoop/Spark',
    fr: 'Big Data — Introduction à Hadoop/Spark',
    en: 'Big Data — Intro to Hadoop/Spark',
  }, 'intermediate', 25000, 24),
  c('data', {
    ar: 'التعلم الآلي للمبتدئين (Scikit-learn)',
    fr: 'Machine Learning pour Débutants (Scikit-learn)',
    en: 'Machine Learning for Beginners (Scikit-learn)',
  }, 'intermediate', 28000, 25),
  c('data', {
    ar: 'هندسة البيانات (ETL/Airflow/dbt)',
    fr: "Ingénierie des Données (ETL/Airflow/dbt)",
    en: 'Data Engineering (ETL/Airflow/dbt)',
  }, 'advanced', 30000, 26),
  c('data', {
    ar: 'الأتمتة الذكية (Zapier/Make/n8n)',
    fr: 'Automatisation Intelligente (Zapier/Make/n8n)',
    en: 'Smart Automation (Zapier/Make/n8n)',
  }, 'beginner', 18000, 27),
  c('data', {
    ar: 'هندسة الأوامر المتقدمة (Prompt Engineering)',
    fr: "Ingénierie de Prompts Avancée",
    en: 'Advanced Prompt Engineering',
  }, 'beginner', 15000, 28),
  c('data', {
    ar: 'وكلاء الذكاء الاصطناعي — بناء مساعدين أذكياء',
    fr: "Création d'Assistants Intelligents (Agents IA & AutoGPT)",
    en: 'AI Agents & AutoGPT — Building Smart Assistants',
  }, 'intermediate', 25000, 29),
  c('data', {
    ar: 'مقدمة في الرؤية الحاسوبية (OpenCV)',
    fr: 'Introduction à la Vision par Ordinateur (OpenCV)',
    en: 'Computer Vision Intro (OpenCV)',
  }, 'intermediate', 25000, 30),

  // ---------- 4. Digital Marketing & E-commerce ----------
  c('marketing', {
    ar: 'التسويق الرقمي المتقدم (Meta/TikTok/Google Ads)',
    fr: 'Marketing Digital Avancé (Meta/TikTok/Google Ads)',
    en: 'Advanced Digital Marketing (Meta/TikTok/Google Ads)',
  }, 'beginner', 18000, 31),
  c('marketing', {
    ar: 'التجارة الإلكترونية المتقدمة (Shopify/Dropshipping)',
    fr: 'E-commerce Avancé (Shopify/Dropshipping)',
    en: 'Advanced E-commerce (Shopify/Dropshipping)',
  }, 'beginner', 20000, 32),
  c('marketing', {
    ar: 'تحسين محركات البحث المتقدم (SEO)',
    fr: 'SEO Avancé',
    en: 'Advanced SEO',
  }, 'beginner', 15000, 33),
  c('marketing', {
    ar: 'إدارة المجتمعات وصناعة المحتوى',
    fr: 'Community Management & Contenu',
    en: 'Community Management & Content',
  }, 'beginner', 15000, 34),
  c('marketing', {
    ar: 'التسويق عبر البريد الإلكتروني والأتمتة (Klaviyo/Mailchimp)',
    fr: 'Email Marketing & Automatisation (Klaviyo/Mailchimp)',
    en: 'Email Marketing & Automation (Klaviyo/Mailchimp)',
  }, 'intermediate', 18000, 35),
  c('marketing', {
    ar: 'التسويق بالعمولة (Affiliate)',
    fr: "Marketing d'Affiliation",
    en: 'Affiliate Marketing',
  }, 'beginner', 15000, 36),
  c('marketing', {
    ar: 'صناعة المحتوى وتحقيق الدخل من يوتيوب/تيك توك',
    fr: 'Création de Contenu & Monétisation YouTube/TikTok',
    en: 'Content Creation & YouTube/TikTok Monetization',
  }, 'beginner', 18000, 37),
  c('marketing', {
    ar: 'استراتيجية العلامة التجارية',
    fr: 'Stratégie de Marque',
    en: 'Brand Strategy',
  }, 'intermediate', 20000, 38),
  c('marketing', {
    ar: 'التحليلات — GA4 / Tag Manager',
    fr: 'Analytics — GA4 / Tag Manager',
    en: 'Analytics — GA4 / Tag Manager',
  }, 'beginner', 15000, 39),
  c('marketing', {
    ar: 'التسويق عبر المؤثرين',
    fr: "Marketing d'Influence",
    en: 'Influencer Marketing',
  }, 'intermediate', 18000, 40),

  // ---------- 5. Design & Creativity ----------
  c('design', {
    ar: 'تصميم واجهات المستخدم وتجربة المستخدم مع Figma',
    fr: 'Design UI/UX avec Figma',
    en: 'UI/UX Design with Figma',
  }, 'beginner', 20000, 41),
  c('design', {
    ar: 'التصميم الجرافيكي الاحترافي (Photoshop/Illustrator)',
    fr: 'Design Graphique Professionnel (Photoshop/Illustrator)',
    en: 'Professional Graphic Design (Photoshop/Illustrator)',
  }, 'beginner', 15000, 42),
  c('design', {
    ar: 'الموشن ديزاين ومقدمة في After Effects',
    fr: 'Motion Design & Introduction à After Effects',
    en: 'Motion Design & After Effects Intro',
  }, 'beginner', 18000, 43),
  c('design', {
    ar: 'تصميم الهوية والشعارات',
    fr: 'Branding & Design de Logo',
    en: 'Branding & Logo Design',
  }, 'intermediate', 20000, 44),
  c('design', {
    ar: 'تصميم المطبوعات الاحترافي (InDesign)',
    fr: 'Conception de Publications Professionnelles (InDesign)',
    en: 'Professional Publication Design (InDesign)',
  }, 'beginner', 15000, 45),
  c('design', {
    ar: 'تصوير المنتجات ومعالجة الصور',
    fr: 'Photographie Produit & Retouche Photo',
    en: 'Product Photography & Photo Editing',
  }, 'beginner', 18000, 46),
  c('design', {
    ar: 'تصميم تطبيقات الهاتف',
    fr: "Design d'Applications Mobiles",
    en: 'Mobile App Design',
  }, 'intermediate', 22000, 47),
  c('design', {
    ar: 'أنظمة التصميم ومكتبات المكونات',
    fr: 'Systèmes de Design & Bibliothèques de Composants',
    en: 'Design Systems & Component Libraries',
  }, 'intermediate', 20000, 48),
  c('design', {
    ar: 'مقدمة في التصميم ثلاثي الأبعاد (Blender)',
    fr: 'Introduction au Design 3D (Blender)',
    en: '3D Design Intro (Blender)',
  }, 'beginner', 18000, 49),

  // ---------- 6. ERP & Enterprise Management ----------
  c('erp', {
    ar: 'نظام Odoo — مستخدم نهائي (المبيعات/المشتريات/المخزون)',
    fr: 'ERP Odoo — Utilisateur Final (Ventes/Achats/Stock)',
    en: 'ERP Odoo — End User (Sales/Purchases/Stock)',
  }, 'beginner', 18000, 50),
  c('erp', {
    ar: 'نظام Odoo — إدارة تقنية/إعدادات',
    fr: 'ERP Odoo — Administration Technique/Config',
    en: 'ERP Odoo — Technical Admin/Config',
  }, 'intermediate', 22000, 51),
  c('erp', {
    ar: 'نظام Odoo — تطوير (Python/XML/QWeb)',
    fr: 'ERP Odoo — Développement (Python/XML/QWeb)',
    en: 'ERP Odoo — Development (Python/XML/QWeb)',
  }, 'advanced', 30000, 52),
  c('erp', {
    ar: 'منصة Microsoft Power Platform (Power Apps/Automate/BI)',
    fr: 'Microsoft Power Platform (Power Apps/Automate/BI)',
    en: 'Microsoft Power Platform (Power Apps/Automate/BI)',
  }, 'beginner', 20000, 53),
  c('erp', {
    ar: 'إدارة Google Workspace و Apps Script',
    fr: 'Administration Google Workspace & Apps Script',
    en: 'Google Workspace Admin & Apps Script',
  }, 'intermediate', 18000, 54),
  c('erp', {
    ar: 'إدارة المشاريع التقنية (Agile/Scrum/Jira)',
    fr: 'Gestion de Projets Techniques (Agile/Scrum/Jira)',
    en: 'Technical Project Management (Agile/Scrum/Jira)',
  }, 'intermediate', 15000, 55),
  c('erp', {
    ar: 'الإدارة الرقمية للموارد البشرية',
    fr: 'Gestion RH Digitale',
    en: 'Digital HR Management',
  }, 'beginner', 15000, 56),
  c('erp', {
    ar: 'إدارة علاقات العملاء المتقدمة (HubSpot/Salesforce)',
    fr: 'CRM Avancé (HubSpot/Salesforce Intro)',
    en: 'Advanced CRM (HubSpot/Salesforce Intro)',
  }, 'intermediate', 20000, 57),

  // ---------- 7. Cloud & Infrastructure ----------
  c('cloud', {
    ar: 'مقدمة في AWS Cloud Practitioner',
    fr: 'Introduction AWS Cloud Practitioner',
    en: 'AWS Cloud Practitioner Intro',
  }, 'beginner', 25000, 58),
  c('cloud', {
    ar: 'أساسيات Microsoft Azure',
    fr: 'Fondamentaux Microsoft Azure',
    en: 'Microsoft Azure Fundamentals',
  }, 'beginner', 25000, 59),
  c('cloud', {
    ar: 'مقدمة في Google Cloud Platform',
    fr: 'Introduction Google Cloud Platform',
    en: 'Google Cloud Platform Intro',
  }, 'beginner', 22000, 60),
  c('cloud', {
    ar: 'المحاكاة الافتراضية (VMware/Proxmox/Hyper-V)',
    fr: 'Virtualisation (VMware/Proxmox/Hyper-V)',
    en: 'Virtualization (VMware/Proxmox/Hyper-V)',
  }, 'intermediate', 22000, 61),
  c('cloud', {
    ar: 'النسخ الاحتياطي واستعادة الكوارث (Veeam/Acronis)',
    fr: 'Sauvegarde & Reprise Après Sinistre (Veeam/Acronis)',
    en: 'Backup & Disaster Recovery (Veeam/Acronis)',
  }, 'intermediate', 20000, 62),
  c('cloud', {
    ar: 'مراقبة الشبكات (Zabbix/Prometheus/Grafana)',
    fr: 'Supervision Réseau (Zabbix/Prometheus/Grafana)',
    en: 'Network Monitoring (Zabbix/Prometheus/Grafana)',
  }, 'intermediate', 22000, 63),
  c('cloud', {
    ar: 'البنية كرمز (Terraform/Ansible)',
    fr: 'Infrastructure as Code (Terraform/Ansible)',
    en: 'Infrastructure as Code (Terraform/Ansible)',
  }, 'advanced', 28000, 64),

  // ---------- 8. Other Specialties ----------
  c('other', {
    ar: 'المحاسبة الرقمية والمالية ERP (SCF/Odoo Compta)',
    fr: 'Comptabilité Digitale & ERP Financier (SCF/Odoo Compta)',
    en: 'Digital Accounting & Financial ERP (SCF/Odoo Compta)',
  }, 'beginner', 15000, 65),
  c('other', {
    ar: 'اللغة الإنجليزية للأعمال التقنية',
    fr: 'Anglais des Affaires pour la Tech',
    en: 'Business English for Tech',
  }, 'beginner', 12000, 66),
  c('other', {
    ar: 'اللغة الفرنسية للأعمال التقنية',
    fr: 'Français des Affaires pour la Tech',
    en: 'Business French for Tech',
  }, 'beginner', 12000, 67),
  c('other', {
    ar: 'الكتابة التقنية والتوثيق',
    fr: 'Rédaction Technique & Documentation',
    en: 'Technical Writing & Documentation',
  }, 'intermediate', 15000, 68),
  c('other', {
    ar: 'ريادة الأعمال التقنية والشركات الناشئة',
    fr: 'Entrepreneuriat Tech & Startups',
    en: 'Tech Entrepreneurship & Startups',
  }, 'beginner', 18000, 69),
  c('other', {
    ar: 'Pitch Deck وجمع التمويل',
    fr: 'Pitch Deck & Levée de Fonds',
    en: 'Pitch Deck & Investor Fundraising',
  }, 'intermediate', 15000, 70),
  c('other', {
    ar: 'القانون الرقمي وحماية البيانات (GDPR/قانون 18-07)',
    fr: 'Droit Numérique & Protection des Données (RGPD/Loi 18-07)',
    en: 'Digital Law & Data Protection (GDPR/Law 18-07)',
  }, 'intermediate', 15000, 71),
  c('other', {
    ar: 'المهارات الناعمة للمطورين',
    fr: 'Soft Skills pour Développeurs',
    en: 'Soft Skills for Developers',
  }, 'beginner', 10000, 72),
]

// Category keys (in fixed order). Category display names live in the locale files.
export const CATEGORY_KEYS = [
  'software',
  'networking',
  'data',
  'marketing',
  'design',
  'erp',
  'cloud',
  'other',
]

// Helpers
export const getCourse = (id) => courses.find((course) => course.id === Number(id))
export const coursesByCategory = (category) =>
  courses.filter((course) => course.category === category)
export const courseTitle = (course, lang) => course.title[lang] || course.title.ar
export const levelLabel = (levelKey, lang) => LEVELS[levelKey][lang] || LEVELS[levelKey].ar

// Price formatting in DZD
export const formatPrice = (price) =>
  new Intl.NumberFormat('fr-DZ', { maximumFractionDigits: 0 }).format(price) + ' DA'
