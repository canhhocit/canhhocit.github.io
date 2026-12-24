import type { Lang } from '../contexts/languageCtx'

export interface BilingualText {
  en: string
  vi: string
}

export interface CvProject {
  id: string
  repoName?: string
  title: BilingualText
  period: string
  role: BilingualText
  techStack: string
  bullets: {
    en: string[]
    vi: string[]
  }
  githubUrl?: string
  isEnterprise?: boolean
  defaultSelected: boolean
}

export const PROFILE_DATA = {
  fullName: {
    en: 'Pham Huu Canh',
    vi: 'Phạm Hữu Cảnh',
  },
  title: {
    en: 'Java Backend Intern / Full-Stack Developer',
    vi: 'Java Backend Intern / Full-Stack Developer',
  },
  dob: '26/06/2005',
  phone: '0387217252',
  email: 'canhhuu26@gmail.com',
  address: {
    en: 'Thanh Xuan, Hanoi',
    vi: 'Thanh Xuân, Hà Nội',
  },
  github: 'https://github.com/canhhocit',
  linkedin: 'https://www.linkedin.com/in/c%E1%BA%A3nh-ph%E1%BA%A1m-bb67ab3a7/',
  avatar: '/avt.jpg',
  education: {
    school: {
      en: 'University of Transport Technology (UTT)',
      vi: 'Trường Đại học Công nghệ Giao thông Vận tải',
    },
    major: {
      en: 'Information Technology',
      vi: 'Công nghệ thông tin',
    },
    period: '2023 – 2027',
    degree: {
      en: 'Final-year student · Expected graduation 2027',
      vi: 'Sinh viên năm cuối · Dự kiến tốt nghiệp 2027',
    },
    gpa: '3.3 / 4.0',
  },
  summary: {
    en: 'Final-year Information Technology student (expected 2027) specializing in Java Backend development. Strong foundation in Java, Spring Boot, Microservices (Spring Cloud Gateway, Kafka), PostgreSQL, and Redis, with hands-on experience building React/TypeScript interfaces and deploying CI/CD pipelines via Docker, GitHub Actions, Jenkinsfile, and ArgoCD (GitOps).',
    vi: 'Sinh viên năm cuối ngành Công nghệ thông tin (dự kiến tốt nghiệp 2027), phát triển theo hướng Java Backend Developer. Nền tảng chính về Java, Spring Boot, Microservices (Spring Cloud Gateway, Kafka), PostgreSQL và Redis; có khả năng xây dựng giao diện bằng React/TypeScript và triển khai CI/CD với Docker, GitHub Actions, Jenkinsfile và ArgoCD (GitOps).',
  },
  skills: {
    en: [
      { label: 'Languages', value: 'Java (Core), TypeScript, JavaScript, SQL' },
      { label: 'Backend', value: 'Spring Boot, Spring Security, Spring Data JPA/Hibernate, Spring Cloud Gateway, RESTful API, Flyway, JWT/OAuth2' },
      { label: 'Data & Messaging', value: 'Apache Kafka, PostgreSQL, MySQL, Redis, MinIO' },
      { label: 'Frontend', value: 'React, TypeScript, Tailwind CSS, Vite, HTML/CSS' },
      { label: 'DevOps & CI/CD', value: 'Docker, Docker Compose, Nginx, GitHub Actions, Jenkinsfile, ArgoCD & Kubernetes (GitOps)' },
      { label: 'Integrations', value: 'PayOS (VietQR), GWN Cloud API, Brevo, Cloudinary, FastAPI OCR, iText PDF' },
      { label: 'Soft Skills', value: 'Problem analysis, fast self-learning, teamwork with Git (Branching, PR, Merge)' },
    ],
    vi: [
      { label: 'Ngôn ngữ', value: 'Java (Core), TypeScript, JavaScript, SQL' },
      { label: 'Backend', value: 'Spring Boot, Spring Security, Spring Data JPA/Hibernate, Spring Cloud Gateway, RESTful API, Flyway, JWT/OAuth2' },
      { label: 'Dữ liệu & Message', value: 'Apache Kafka, PostgreSQL, MySQL, Redis, MinIO' },
      { label: 'Frontend', value: 'React, TypeScript, Tailwind CSS, Vite, HTML/CSS' },
      { label: 'DevOps & CI/CD', value: 'Docker, Docker Compose, Nginx, GitHub Actions, Jenkinsfile, ArgoCD & Kubernetes (GitOps)' },
      { label: 'Tích hợp', value: 'PayOS (VietQR), GWN Cloud API, Brevo, Cloudinary, FastAPI OCR, iText PDF' },
      { label: 'Kỹ năng mềm', value: 'Phân tích bài toán, chủ động tự học công nghệ mới, làm việc nhóm với Git (Branching, PR, Merge)' },
    ],
  },
}

export const CV_PROJECTS: CvProject[] = [
  {
    id: 'wifi-captive-portal',
    title: {
      en: 'Wi-Fi Captive Portal — Public Wi-Fi Access & Management',
      vi: 'Wi-Fi Captive Portal — Hệ thống Quản trị & Cổng truy cập Wi-Fi Công cộng',
    },
    period: '10/2026 – Present',
    role: {
      en: 'Java Backend / Full-Stack',
      vi: 'Java Backend / Full-Stack',
    },
    techStack: 'Java, Spring Boot, Spring Security, PostgreSQL, React, TypeScript, Docker, Jenkinsfile, ArgoCD, K8s',
    bullets: {
      en: [
        'Developed Spring Boot backend for Hai Phong City public Wi-Fi portal: session lifecycle management and audit logging.',
        'Integrated GWN Cloud API to authorize/block network devices dynamically.',
        'Built React/TypeScript Captive Portal UI and admin dashboard to monitor active sessions.',
        'Configured CI/CD with Jenkinsfile (Docker build, Kustomize tag updates) and ArgoCD auto-sync to Kubernetes.',
        'Configured dual-server DC/DR architecture with failover fallback and data synchronization.',
      ],
      vi: [
        'Phát triển backend Spring Boot cho cổng truy cập Wi-Fi công cộng TP. Hải Phòng: quản lý phiên truy cập (session lifecycle), audit log.',
        'Tích hợp API GWN Cloud, cho phép/chặn thiết bị truy cập vào mạng.',
        'Tham gia phát triển giao diện Captive Portal (React/TypeScript) và trang quản trị theo dõi phiên truy cập.',
        'Cấu hình CI/CD trên server với Jenkinsfile (build Docker image, cập nhật tag Kustomize) kết hợp ArgoCD tự động sync lên Kubernetes.',
        'Cấu hình 2 server theo cơ chế DC/DR, fallback và đồng bộ dữ liệu.',
      ],
    },
    isEnterprise: true,
    defaultSelected: true,
  },
  {
    id: 'dnt-hub',
    title: {
      en: 'DNT Hub — Enterprise Management System (HRM, CRM, ERP)',
      vi: 'DNT Hub — Hệ thống Quản trị Doanh nghiệp (HRM, CRM, ERP)',
    },
    period: '08/2026 – 10/2026',
    role: {
      en: 'Java Backend / Full-Stack',
      vi: 'Java Backend / Full-Stack',
    },
    techStack: 'Java, Spring Boot, Spring Cloud Gateway, Kafka, Redis, PostgreSQL, Flyway, MinIO, React, TypeScript, Jenkinsfile, ArgoCD, K8s',
    bullets: {
      en: [
        'Developed & maintained Microservices (auth, org, attendance, leave-balance, workflow, crm, inventory, notification, storage).',
        'Built shared dynamic RBAC authorization mechanism across services.',
        'Implemented multi-level/multi-role approval workflows, GPS branch attendance, timesheet sync, leave calculation, and async Kafka notifications.',
        'Developed CRM reporting APIs, inventory export/transfer operations, and file storage via MinIO.',
      ],
      vi: [
        'Tham gia phát triển và bảo trì hệ thống Microservices (auth, org, attendance, leave-balance, workflow, crm, inventory, notification, storage).',
        'Tham gia phát triển cơ chế phân quyền động RBAC dùng chung giữa các service.',
        'Phát triển luồng phê duyệt đơn từ nhiều cấp/multi-role, chấm công GPS theo chi nhánh, đồng bộ bảng chấm công, tính phép năm và gửi thông báo bất đồng bộ qua Kafka.',
        'Phát triển API báo cáo CRM, nghiệp vụ kho (xuất/chuyển kho) và lưu trữ tệp tin qua MinIO.',
      ],
    },
    isEnterprise: true,
    defaultSelected: true,
  },
  {
    id: 'campushub',
    repoName: 'CampusHub-Microservice',
    title: {
      en: 'CampusHub — Student Marketplace & Smart Locker IoT',
      vi: 'CampusHub — Nền tảng mua bán, cho thuê đồ sinh viên & Tủ thông minh (Smart Locker IoT)',
    },
    period: '01/2026 – Present',
    role: {
      en: 'Java Backend / Full-Stack',
      vi: 'Java Backend / Full-Stack',
    },
    techStack: 'Java, Spring Boot, Spring Security, PostgreSQL, Flyway, Redis, MQTT (Mosquitto), PayOS, React, TypeScript, Docker Compose, Nginx, GitHub Actions',
    bullets: {
      en: [
        'Designed Modular Monolith backend (Spring Boot + PostgreSQL/Flyway) for buying, renting, digital wallet, and reconciliation.',
        'Built smart locker handover flow using MQTT (Mosquitto) integrated with ESP32 devices.',
        'Integrated PayOS payments (HMAC webhook verification) and FastAPI AI OCR service for eKYC verification.',
        'Built React/TypeScript frontend, Docker Compose setup, and GitHub Actions CI/CD pipeline.',
      ],
      vi: [
        'Thiết kế backend Modular Monolith (Spring Boot + PostgreSQL/Flyway) cho nghiệp vụ mua bán, cho thuê đồ, ví điện tử và đối soát.',
        'Xây dựng luồng giao nhận qua tủ thông minh (MQTT với ESP32).',
        'Tích hợp thanh toán PayOS (xác thực HMAC webhook) và kết nối dịch vụ AI OCR (FastAPI) phục vụ xác minh eKYC.',
        'Phát triển frontend React/TypeScript và thiết lập CI/CD bằng GitHub Actions, đóng gói Docker Compose.',
      ],
    },
    githubUrl: 'https://github.com/canhhocit/CampusHub-Microservice',
    defaultSelected: true,
  },
  {
    id: 'learninghub-lms',
    repoName: 'LMS-backend',
    title: {
      en: 'LearningHub — Modular Monolith University LMS',
      vi: 'LearningHub — Hệ thống Quản lý Học tập Đại học (LMS)',
    },
    period: '2026',
    role: {
      en: 'Java Backend',
      vi: 'Java Backend',
    },
    techStack: 'Java 17, Spring Boot 3, Modular Monolith, PostgreSQL, Flyway, Spring Security, JWT, Cloudinary, Brevo, Docker',
    bullets: {
      en: [
        'Architected 8 decoupled domain modules (user, academic, assessment, quiz, grading, attendance, registration, notification).',
        'Automated attendance enforcement with exam ban alerts when absences exceed 20%.',
        'Built dynamic timed quiz engine with instant grading and GPA/CPA calculation.',
        'Managed PostgreSQL schema migrations with Flyway, Brevo SMTP alerts, and Cloudinary storage.',
      ],
      vi: [
        'Thiết kế 8 domain module tách biệt (user, academic, assessment, quiz, grading, attendance, registration, notification).',
        'Tự động kiểm tra chuyên cần và cảnh báo cấm thi khi vắng quá 20%.',
        'Xây dựng hệ thống quiz tính giờ, chấm điểm tức thì và tính GPA/CPA tự động.',
        'Quản lý migration PostgreSQL bằng Flyway, gửi thông báo qua Brevo SMTP và lưu trữ Cloudinary.',
      ],
    },
    githubUrl: 'https://github.com/canhhocit/LMS-backend',
    defaultSelected: false,
  },
  {
    id: 'eventhub',
    repoName: 'be-event-mng-v3',
    title: {
      en: 'EventHub — Event Ticketing & Distribution System',
      vi: 'EventHub — Hệ thống Quản lý & Phân phối Vé sự kiện',
    },
    period: '03/2026 – 05/2026',
    role: {
      en: 'Java Backend',
      vi: 'Java Backend',
    },
    techStack: 'Java 17, Spring Boot, MySQL, Spring Security (JWT), PayOS, Brevo API, iText',
    bullets: {
      en: [
        'Designed backend architecture following Domain-Driven Design (DDD).',
        'Integrated PayOS (VietQR) payments with real-time Webhook handling for order status updates.',
        'Generated QR e-tickets, PDF invoices (iText), and automated confirmation emails (Brevo API).',
        'Handled concurrent ticket inventory booking and 4-role RBAC (Admin, Organizer, Staff, Customer).',
      ],
      vi: [
        'Thiết kế hệ thống theo kiến trúc Domain-Driven Design (DDD).',
        'Tích hợp cổng thanh toán PayOS (VietQR), xử lý Webhook cập nhật trạng thái đơn hàng thời gian thực.',
        'Tự động sinh vé điện tử (QR Code), xuất hóa đơn PDF (iText) và gửi Email xác nhận (Brevo API).',
        'Quản lý tồn kho vé realtime đồng thời và phân quyền RBAC cho 4 vai trò: Admin, Organizer, Staff, Customer.',
      ],
    },
    githubUrl: 'https://github.com/canhhocit/be-event-mng-v3',
    defaultSelected: false,
  },
  {
    id: 'ecommerce-api',
    repoName: 'e-commerce',
    title: {
      en: 'E-Commerce Backend API',
      vi: 'E-Commerce Backend API',
    },
    period: '02/2026 – 03/2026',
    role: {
      en: 'Java Backend',
      vi: 'Java Backend',
    },
    techStack: 'Java, Spring Boot, MySQL, Spring Data JPA, JWT, Swagger',
    bullets: {
      en: [
        'Built RESTful APIs for e-commerce sales workflows with JWT authentication.',
        'Designed relational schema for User, Product, Category, Cart, and Order.',
        'Implemented Global Exception Handling and OpenAPI/Swagger documentation.',
      ],
      vi: [
        'Xây dựng RESTful API cho hệ thống bán hàng tích hợp xác thực JWT.',
        'Thiết kế cơ sở dữ liệu gồm: User, Product, Category, Cart, Order.',
        'Áp dụng Global Exception Handling và tài liệu API bằng Swagger.',
      ],
    },
    githubUrl: 'https://github.com/canhhocit/e-commerce',
    defaultSelected: false,
  },
]

export function t(text: BilingualText, lang: Lang): string {
  return text[lang]
}
