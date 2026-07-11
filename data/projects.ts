export type ProjectCategory = 'developer' | 'cyber';

export interface Project {
  id: number;
  category: ProjectCategory;
  title: string;
  description: string;
  shortDescription: string;
  technologies: string[];
  images: string[];
  githubLink?: string;
  youtubeLink?: string;
  liveLink?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    category: 'developer',
    title: 'VIGO POS System',
    shortDescription: 'Full-stack Developed a POS system using Next.js and Supabase featuring inventory management, stock opname, and transaction monitoring.',
    description:
      'Final Thesis Project - A comprehensive Point of Sale (POS) system built with Next.js and Supabase to support retail operational workflows. The system provides inventory management, stock opname, and real-time transaction monitoring to improve accuracy and efficiency. It implements role-based access control (RBAC) for different user roles such as admin and cashier, ensuring secure and structured access to system features. The application is deployed as both a web platform and Android wrapper to support multi-device usage in daily operations. Developed collaboratively by a team consisting of two Hackers (developers) and one Hustler (business strategist), where I contributed as a Full-Stack Developer, responsible for designing and implementing both frontend and backend features, database integration, authentication, and system deployment.',
    technologies: ['Next.js', 'React', 'PostgreSQL', 'Supabase', 'Tailwind CSS', 'Capacitor/TWA', 'WebView wrapper'],
    images: ['/projects/image.png', '/projects/kkk1.png', '/projects/kk3.png', '/projects/kk5.png', '/projects/kk7.png'],
    githubLink: 'https://github.com/officialvigopos/VigoPOS',
    liveLink: 'https://www.instagram.com/vigoofficial.id?igsh=OGhpaHY4a2x2ejZl',
  },
  {
    id: 2,
    category: 'developer',
    title: 'Website Padukuhan Samiranan',
    shortDescription: 'Developed static profile site with Next.js for UMKM, history, andcommunity info. Completed independently.',
    description:
      'I developed the Samiranan Hamlet landing page website (samiranan.my.id) with the goal of supporting the digitalization of village information, promoting tourism, and increasing the visibility of local MSMEs. The website was designed using Next.js & React, with a responsive design and a custom domain, making it easily accessible to the wider community. The website displays the latest hamlet map, information on tourism and MSME potential, and a schedule of routine community activities. Through this project, Samiranan Hamlet can digitally promote the villages potential and reach a wider audience.',
    technologies: ['React', 'Next.js', 'Vercel', 'Tailwind CSS'],
    images: ['/projects/samiranan1.png', '/projects/samiranan2.png', '/projects/samiranan3.png'],
    githubLink: 'https://github.com/rizkimln/samiranan',
    liveLink: 'https://www.samiranan.my.id/',
  },
  {
    id: 3,
    category: 'developer',
    title: 'Aplikasi Mobile Android NutriPlan',
    shortDescription: 'Served as Project Manager and Developer in a team of 4 members, building a health application featuring BMI calculation, personalized meal programs, and an AI-powered nutrition chatbot.',
    description:
      'NutriPlan is a health-focused Android application developed by a team of four members to help users maintain a healthier lifestyle. As the Project Manager, I coordinated project planning, task distribution, and development progress while actively contributing to the application development. The application provides several key features, including BMI calculation, healthy food recommendations, 30-day bulking and diet programs, and an AI-powered chatbot that offers nutrition guidance and health-related assistance. The project was designed to deliver an accessible and user-friendly digital solution for health and wellness management.',
    technologies: ['Kotlin', 'Firebase', 'Android Studio', 'OpenAI API'],
    images: ['/projects/kkk.jpg', '/projects/nutrii1.png', '/projects/nutrii2.png', '/projects/plan4.jpg'],
    githubLink: 'https://github.com/rizkimln/NutriPlan',
    youtubeLink: 'https://youtu.be/TAOYfq-LBXs?si=U-3ENJ48NkaxAgDM',
  },
  {
    id: 4,
    category: 'developer',
    title: 'Web app Path Health (Mental Health App)',
    shortDescription: 'Designed a mental health application that enables users to consult with psychologists, monitor stress levels, and access mental health support through an intuitive user experience.',
    description:
      'PathHealth is a mental health application designed by a team of four members to help users manage their mental well-being. As the UI/UX Designer, I was responsible for designing user flows, wireframes, high-fidelity interfaces, and the application logo using Figma. The application provides features such as stress level assessment, psychologist consultation, AI-powered chatbot support, and supervision by authorized mental health professionals. The design focused on creating an intuitive, accessible, and user-friendly experience to encourage users to seek mental health support comfortably and efficiently.',
    technologies: ['Figma', 'UI Design', 'UX Research', 'Wireframing', 'Prototyping', 'Logo Design'],
    images: ['/projects/pathhealt0.jpg', '/projects/zzzz.jpg', '/projects/zzzz1.jpg'],
    githubLink: 'https://github.com/rizkimln/PathHealth',
  },
  {
    id: 5,
    category: 'developer',
    title: 'Website DePrambanan Tour',
    shortDescription: 'Collaborated in a 4-member team as a Frontend Developer to build a responsive tourism and accommodation website for the Prambanan area using Bootstrap and web technologies.',
    description:
      'DePrambanan Tour is a tourism and accommodation website developed by a team of four members to promote tourist destinations and lodging services around Prambanan Temple. As a Frontend Developer, I was responsible for developing responsive user interfaces, implementing website layouts, and enhancing navigation to provide a seamless user experience across desktop and mobile devices. The website enables users to explore tourism attractions, accommodation options, and travel-related information in the Prambanan area. The system was built using HTML, CSS, JavaScript, PHP, and Bootstrap, with a MySQL database managed through phpMyAdmin for data storage and administration.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'PHP', 'MySQL'],
    images: ['/projects/pramban1.png'],
    githubLink: 'https://github.com/rizkimln/deprambanantour',
  },
  {
    id: 6,
    category: 'cyber',
    title: 'Applied Cryptography Laboratory',
    shortDescription: 'Implementation of encryption, hashing, steganography, and digital signatures using industry-standard cryptographic tools.',
    description:
      'A hands-on cryptography laboratory project focused on implementing classical and modern encryption techniques, steganography, hashing, and digital signatures within a controlled cybersecurity environment. The project explores the practical application of Caesar Cipher, AES, RSA, SHA-256, SHA-512, and Steghide to understand data confidentiality, integrity, authentication, and non-repudiation. All activities were documented in a professional technical report based on cybersecurity laboratory practices.',
    technologies: ['OpenSSL', 'JCrypTool', 'Steghide', 'AES', 'RSA', 'SHA-256', 'SHA-512', 'Linux'],
    images: ['/projects/cryptography.png'],
    liveLink: 'https://drive.google.com/drive/folders/11tL2DTpYDV1OiJrjyrSTPCeKqlcz2V_i?usp=sharing',
  },
  {
    id: 7,
    category: 'cyber',
    title: 'OS & Endpoint Security Laboratory',
    shortDescription: 'Hands-on cybersecurity laboratory covering Linux hardening, password auditing, file integrity verification, and AES encryption using industry-standard security tools.',
    description:
      'A practical cybersecurity laboratory focused on securing Linux endpoints through host hardening, password security assessment, file integrity verification, and data encryption. Activities included performing security audits with Lynis, offline password recovery using John the Ripper, integrity validation using hashing and HMAC, and protecting sensitive files with OpenSSL AES-256-CBC encryption in a simulated enterprise network environment. All findings and remediation steps were documented in a professional technical security report.',
    technologies: ['Linux (Ubuntu)', 'Lynis', 'John the Ripper', 'OpenSSL', 'AES-256-CBC', 'SHA-256', 'HMAC', 'MD5', 'Cisco Packet Tracer'],
    images: ['/projects/Os.png'],
    liveLink: 'https://drive.google.com/drive/folders/1M4L_g2Sdsqarq90cCskUZZJRElrBm9F9?usp=sharing',
  },
  {
    id: 8,
    category: 'cyber',
    title: 'PathHealth Web Security Assessment',
    shortDescription: 'Conducted a manual web application security assessment to identify SQL Injection and Broken Access Control vulnerabilities based on OWASP Top 10.',
    description:
      'Performed a manual black-box security assessment of the PathHealth web application to evaluate common OWASP Top 10 vulnerabilities. The assessment covered SQL Injection authentication bypass, Cross-Site Scripting (XSS) input validation testing, and Broken Access Control through direct URL access. The project identified High and Critical severity vulnerabilities, provided technical remediation recommendations, and documented all findings in a professional Web Application Security Assessment Report.',
    technologies: ['OWASP Top 10', 'Manual Black-Box Testing', 'Browser DevTools', 'SQL Injection', 'Cross-Site Scripting (XSS)', 'Broken Access Control'],
    images: ['/projects/pt7.png'],
    liveLink: 'https://drive.google.com/drive/folders/1MNgo4uyGKc2NrhTis2kWv_fCpnQTRBk_?usp=sharing',
  },
  {
    id: 9,
    category: 'cyber',
    title: 'Web Application Penetration Testing Practice',
    shortDescription: 'Hands-on web penetration testing practice using DVWA to identify and understand common OWASP Top 10 vulnerabilities.',
    description:
      'Completed hands-on web penetration testing exercises using Damn Vulnerable Web Application (DVWA) as a controlled training environment during the Cyber Academy Web Penetration Testing course. The practice focused on identifying, exploiting, and understanding common web application vulnerabilities, including SQL Injection, Cross-Site Scripting (XSS), Command Injection, Brute Force, CSRF, File Upload, and File Inclusion. Throughout the laboratory exercises, I utilized Kali Linux, Burp Suite, and OWASP testing concepts to strengthen my understanding of web application security and secure mitigation practices.',
    technologies: ['DVWA', 'Kali Linux', 'Burp Suite', 'OWASP Top 10', 'SQL Injection', 'XSS', 'CSRF', 'Command Injection'],
    images: ['/projects/sss.png'],
    liveLink: 'https://www.cyberacademy.id/certificate/BWH01112254767',
  },
];
