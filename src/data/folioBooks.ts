import type { Lang } from '../contexts/languageCtx'
import { CV_PROJECTS, PROFILE_DATA } from './resumeData'

export type FolioCategory = 'Projects' | 'Engineering' | 'Journey' | 'Connect'

export interface FolioBook {
  id: string
  index: number
  title: string
  author: string
  category: FolioCategory
  categoryLabel: string
  year: string
  metaA: { label: string; value: string }
  metaB: { label: string; value: string }
  metaC: { label: string; value: string }
  coverBg: string
  coverInk: string
  spineBg: string
  endpaperBg: string
  endpaperInk: string
  accentBg: string
  baseTilt: number
  seed: number
  edition: string
  note: string
  pageExcerpt: string
  bullets: string[]
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  isPrivate?: boolean
  actionType?: 'terminal' | 'game' | 'resume' | 'coffee' | 'email' | 'github' | 'linkedin'
  coverStyle: 'grid' | 'loud' | 'ring' | 'arch' | 'wave' | 'type' | 'bars' | 'mono' | 'orb' | 'motion' | 'editorial' | 'signal'
}

const BASE_TILTS = [-16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7]
const makeSeed = (i: number) => Math.sin(i * 91.7) * 0.5 + 0.5

export const FOLIO_CATEGORIES: FolioCategory[] = ['Projects', 'Engineering', 'Journey', 'Connect']

export const CATEGORY_LABELS: Record<Lang, Record<FolioCategory, string>> = {
  en: {
    Projects: 'Projects',
    Engineering: 'Engineering',
    Journey: 'Journey',
    Connect: 'Connect',
  },
  vi: {
    Projects: 'Dự án',
    Engineering: 'Kỹ thuật',
    Journey: 'Hành trình',
    Connect: 'Kết nối',
  },
}

const wifiProject = CV_PROJECTS[0]
const dntHubProject = CV_PROJECTS[1]
const campusHubProject = CV_PROJECTS[2]

export function getFolioBooks(lang: Lang): FolioBook[] {
  const isVi = lang === 'vi'
  const cl = CATEGORY_LABELS[lang]

  return [
    {
      id: 'wifi-captive-portal',
      index: 0,
      title: 'Wi-Fi Portal',
      author: 'DNT Group · AMZ',
      category: 'Projects',
      categoryLabel: cl.Projects,
      year: '2026',
      metaA: { label: isVi ? 'Phạm vi' : 'Scope', value: isVi ? 'TP. Hải Phòng' : 'Hai Phong' },
      metaB: { label: isVi ? 'Triển khai' : 'Deploy', value: 'K8s · ArgoCD' },
      metaC: { label: 'HA', value: 'DC / DR' },
      coverBg: '#1f4a3a',
      coverInk: '#efe6d4',
      spineBg: '#163629',
      endpaperBg: '#efe6d4',
      endpaperInk: '#163629',
      accentBg: '#f26b1d',
      baseTilt: BASE_TILTS[0],
      seed: makeSeed(0),
      edition: isVi ? 'Tập 01 · Doanh nghiệp' : 'Vol. 01 · Enterprise',
      note: wifiProject.bullets[lang].join(' '),
      pageExcerpt: isVi
        ? 'Cổng truy cập Wi-Fi công cộng TP. Hải Phòng tích hợp GWN Cloud API, Jenkinsfile + ArgoCD trên Kubernetes và cơ chế DC/DR.'
        : 'Public Wi-Fi captive portal for Hai Phong City with GWN Cloud API, Jenkinsfile + ArgoCD on Kubernetes, and DC/DR failover.',
      bullets: wifiProject.bullets[lang],
      tags: ['Spring Boot', 'Spring Security', 'GWN Cloud', 'React', 'ArgoCD', 'K8s'],
      isPrivate: true,
      coverStyle: 'arch',
    },
    {
      id: 'dnt-hub',
      index: 1,
      title: 'DNT Hub',
      author: 'HRM · CRM · ERP',
      category: 'Projects',
      categoryLabel: cl.Projects,
      year: '2026',
      metaA: { label: isVi ? 'Kiến trúc' : 'Pattern', value: 'Microservices' },
      metaB: { label: 'Broker', value: 'Apache Kafka' },
      metaC: { label: 'Storage', value: 'MinIO · PG' },
      coverBg: '#f26b1d',
      coverInk: '#141414',
      spineBg: '#c9520f',
      endpaperBg: '#141414',
      endpaperInk: '#f4f1ea',
      accentBg: '#f4f1ea',
      baseTilt: BASE_TILTS[1],
      seed: makeSeed(1),
      edition: isVi ? 'Tập 02 · Hệ thống lõi' : 'Vol. 02 · Enterprise',
      note: dntHubProject.bullets[lang].join(' '),
      pageExcerpt: isVi
        ? 'Hệ thống quản trị doanh nghiệp gồm nhiều microservice (auth, org, attendance, workflow, crm, inventory, notification, storage).'
        : 'Enterprise suite built with microservices (auth, org, attendance, workflow, crm, inventory, notification, storage) and shared RBAC.',
      bullets: dntHubProject.bullets[lang],
      tags: ['Spring Cloud', 'Kafka', 'Redis', 'Flyway', 'MinIO', 'RBAC'],
      isPrivate: true,
      coverStyle: 'loud',
    },
    {
      id: 'campushub',
      index: 2,
      title: 'CampusHub',
      author: 'Smart Locker IoT',
      category: 'Projects',
      categoryLabel: cl.Projects,
      year: '2026',
      metaA: { label: isVi ? 'Kiến trúc' : 'Pattern', value: 'Modular Mono' },
      metaB: { label: 'IoT', value: 'MQTT · ESP32' },
      metaC: { label: 'AI / Pay', value: 'OCR · PayOS' },
      coverBg: '#1d4fd6',
      coverInk: '#f4f1ea',
      spineBg: '#153ba3',
      endpaperBg: '#f4f1ea',
      endpaperInk: '#141414',
      accentBg: '#ffe066',
      baseTilt: BASE_TILTS[2],
      seed: makeSeed(2),
      edition: isVi ? 'Tập 03 · Nổi bật' : 'Vol. 03 · Flagship',
      note: campusHubProject.bullets[lang].join(' '),
      pageExcerpt: isVi
        ? 'Nền tảng mua bán, cho thuê đồ sinh viên kết hợp tủ thông minh ESP32 (MQTT), xác minh eKYC FastAPI OCR và thanh toán PayOS HMAC.'
        : 'Student marketplace & rental platform with MQTT smart lockers (ESP32), FastAPI OCR eKYC, and PayOS HMAC webhook verification.',
      bullets: campusHubProject.bullets[lang],
      tags: ['Spring Boot', 'PostgreSQL', 'MQTT', 'ESP32', 'PayOS', 'Docker'],
      githubUrl: campusHubProject.githubUrl,
      coverStyle: 'type',
    },
    {
      id: 'backend-stack',
      index: 3,
      title: isVi ? 'Backend' : 'Backend Craft',
      author: 'Java & Spring',
      category: 'Engineering',
      categoryLabel: cl.Engineering,
      year: '2026',
      metaA: { label: isVi ? 'Ngôn ngữ' : 'Primary', value: 'Java 17' },
      metaB: { label: 'Framework', value: 'Spring Boot 3' },
      metaC: { label: isVi ? 'Trọng tâm' : 'Focus', value: 'REST · JWT' },
      coverBg: '#121212',
      coverInk: '#f4f1ea',
      spineBg: '#000000',
      endpaperBg: '#d7ff3a',
      endpaperInk: '#141414',
      accentBg: '#d7ff3a',
      baseTilt: BASE_TILTS[3],
      seed: makeSeed(3),
      edition: isVi ? 'Tập 04 · Hệ thống' : 'Vol. 04 · Server-side',
      note: isVi
        ? 'Xây dựng API và dịch vụ backend có cấu trúc rõ ràng với Spring Boot, Spring Security, JPA/Hibernate, Spring Cloud Gateway, JWT/OAuth2 và Apache Kafka.'
        : 'Structured server-side services with Spring Boot, Spring Security, JPA/Hibernate, Spring Cloud Gateway, JWT/OAuth2, and Apache Kafka.',
      pageExcerpt: isVi
        ? 'Tập trung vào kiến trúc Modular Monolith, Microservices, bảo mật phiên và độ tin cậy của hệ thống.'
        : 'Clean domain boundaries, reactive gateway security, session lifecycles, and reliable event-driven workflows.',
      bullets: PROFILE_DATA.skills[lang].slice(0, 3).map((s) => `${s.label}: ${s.value}`),
      tags: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'JWT', 'Flyway'],
      coverStyle: 'motion',
    },
    {
      id: 'frontend-craft',
      index: 4,
      title: isVi ? 'Frontend' : 'Frontend Craft',
      author: 'React & TS',
      category: 'Engineering',
      categoryLabel: cl.Engineering,
      year: '2026',
      metaA: { label: 'UI', value: 'React 19' },
      metaB: { label: 'Typing', value: 'TypeScript' },
      metaC: { label: 'Style', value: 'Tailwind CSS' },
      coverBg: '#ecebe6',
      coverInk: '#141414',
      spineBg: '#cfccc4',
      endpaperBg: '#1a1a1a',
      endpaperInk: '#ecebe6',
      accentBg: '#1d4fd6',
      baseTilt: BASE_TILTS[4],
      seed: makeSeed(4),
      edition: isVi ? 'Tập 05 · Giao diện' : 'Vol. 05 · Interfaces',
      note: isVi
        ? 'Phát triển giao diện web responsive, tối ưu cho mobile và dashboard quản trị bằng React, TypeScript, Tailwind CSS và Vite.'
        : 'Responsive, mobile-first interfaces and admin dashboards built with React, TypeScript, Tailwind CSS, and Vite.',
      pageExcerpt: isVi
        ? 'Kết nối trải nghiệm người dùng mạch lạc với dữ liệu backend thực tế.'
        : 'Connecting expressive digital experiences with reliable backend APIs.',
      bullets: [
        isVi ? 'React + TypeScript component sạch, dễ mở rộng' : 'React + TypeScript modular component architecture',
        isVi ? 'Thiết kế mobile-first và dashboard quản trị' : 'Mobile-first captive UI & admin monitoring dashboards',
        isVi ? 'Chuyển động mượt mà với Framer Motion' : 'Tactile micro-interactions & accessible layouts',
      ],
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML/CSS'],
      coverStyle: 'grid',
    },
    {
      id: 'data-cloud',
      index: 5,
      title: isVi ? 'Data & DevOps' : 'Data & Cloud',
      author: 'DB · CI/CD · K8s',
      category: 'Engineering',
      categoryLabel: cl.Engineering,
      year: '2026',
      metaA: { label: 'DB', value: 'PG · MySQL' },
      metaB: { label: 'Cache', value: 'Redis · MinIO' },
      metaC: { label: 'GitOps', value: 'ArgoCD · K8s' },
      coverBg: '#c9b8ee',
      coverInk: '#141414',
      spineBg: '#a995d8',
      endpaperBg: '#f7d23e',
      endpaperInk: '#141414',
      accentBg: '#141414',
      baseTilt: BASE_TILTS[5],
      seed: makeSeed(5),
      edition: isVi ? 'Tập 06 · Hạ tầng' : 'Vol. 06 · Infrastructure',
      note: isVi
        ? 'Thiết kế database PostgreSQL/MySQL với Flyway, caching Redis, lưu trữ MinIO/Cloudinary và triển khai CI/CD qua Docker, GitHub Actions, Jenkinsfile, ArgoCD & Kubernetes.'
        : 'PostgreSQL/MySQL schema design with Flyway, Redis caching, MinIO/Cloudinary storage, and CI/CD via Docker, GitHub Actions, Jenkinsfile, ArgoCD & Kubernetes.',
      pageExcerpt: isVi
        ? 'Tự động hóa build, đóng gói container và đồng bộ lên môi trường vận hành.'
        : 'Keeping data consistent, fast, and continuously deployed across environments.',
      bullets: PROFILE_DATA.skills[lang].slice(2, 6).map((s) => `${s.label}: ${s.value}`),
      tags: ['PostgreSQL', 'Redis', 'Docker', 'GitHub Actions', 'Jenkinsfile', 'ArgoCD'],
      coverStyle: 'wave',
    },
    {
      id: 'about-me',
      index: 6,
      title: isVi ? 'Về tôi' : 'About Me',
      author: PROFILE_DATA.fullName[lang],
      category: 'Journey',
      categoryLabel: cl.Journey,
      year: '2027',
      metaA: { label: isVi ? 'Tốt nghiệp' : 'Graduation', value: '2027' },
      metaB: { label: 'GPA', value: PROFILE_DATA.education.gpa },
      metaC: { label: isVi ? 'Khu vực' : 'Base', value: isVi ? 'Hà Nội' : 'Hanoi' },
      coverBg: '#f4f0e6',
      coverInk: '#141414',
      spineBg: '#d8d2c3',
      endpaperBg: '#d62b20',
      endpaperInk: '#f4f0e6',
      accentBg: '#d62b20',
      baseTilt: BASE_TILTS[6],
      seed: makeSeed(6),
      edition: isVi ? 'Tập 07 · Giới thiệu' : 'Vol. 07 · Biography',
      note: PROFILE_DATA.summary[lang],
      pageExcerpt: `${PROFILE_DATA.education.school[lang]} (${PROFILE_DATA.education.period}) · GPA ${PROFILE_DATA.education.gpa}.`,
      bullets: [
        `${PROFILE_DATA.education.school[lang]} — ${PROFILE_DATA.education.major[lang]}`,
        `${isVi ? 'Ngày sinh' : 'DOB'}: ${PROFILE_DATA.dob} · ${PROFILE_DATA.address[lang]}`,
        `${isVi ? 'Liên hệ' : 'Contact'}: ${PROFILE_DATA.phone} · ${PROFILE_DATA.email}`,
      ],
      tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'UTT 2023–2027'],
      coverStyle: 'editorial',
    },
    {
      id: 'experience',
      index: 7,
      title: isVi ? 'Kinh nghiệm' : 'Experience',
      author: 'DNT Group · AMZ',
      category: 'Journey',
      categoryLabel: cl.Journey,
      year: '2026',
      metaA: { label: isVi ? 'Vị trí' : 'Role', value: 'Java / FS' },
      metaB: { label: isVi ? 'Thời gian' : 'Period', value: '08/2026–Now' },
      metaC: { label: isVi ? 'Lĩnh vực' : 'Domain', value: 'GovTech · ERP' },
      coverBg: '#efe6d4',
      coverInk: '#141414',
      spineBg: '#1f4fd6',
      endpaperBg: '#f26b1d',
      endpaperInk: '#141414',
      accentBg: '#1f4fd6',
      baseTilt: BASE_TILTS[7],
      seed: makeSeed(7),
      edition: isVi ? 'Tập 08 · Công việc' : 'Vol. 08 · Career Log',
      note: isVi
        ? 'Trực tiếp tham gia phát triển hai hệ thống thực tế: Wi-Fi Captive Portal TP. Hải Phòng (10/2026–Hiện tại) và DNT Hub HRM/CRM/ERP Microservices (08/2026–10/2026).'
        : 'Contributed to two enterprise systems: Hai Phong Public Wi-Fi Captive Portal (10/2026–Present) and DNT Hub HRM/CRM/ERP Microservices (08/2026–10/2026).',
      pageExcerpt: isVi
        ? 'Làm việc với Spring Boot, Kafka, Kubernetes, ArgoCD và quy trình CI/CD thực tế.'
        : 'Hands-on with Spring Boot, Kafka, Kubernetes, ArgoCD, and production CI/CD workflows.',
      bullets: [
        isVi ? 'Wi-Fi Captive Portal TP. Hải Phòng (GWN Cloud, DC/DR)' : 'Hai Phong Wi-Fi Captive Portal (GWN Cloud, DC/DR)',
        isVi ? 'DNT Hub Microservices (Kafka, RBAC, MinIO, Flyway)' : 'DNT Hub Microservices (Kafka, RBAC, MinIO, Flyway)',
        isVi ? 'Jenkinsfile + Kustomize + ArgoCD GitOps lên K8s' : 'Jenkinsfile + Kustomize + ArgoCD GitOps to K8s',
      ],
      tags: ['Spring Boot', 'Kafka', 'K8s', 'ArgoCD', 'GovTech'],
      coverStyle: 'ring',
    },
    {
      id: 'more-projects',
      index: 8,
      title: isVi ? 'Kho dự án' : 'Archive',
      author: 'LMS · Event · Shop',
      category: 'Journey',
      categoryLabel: cl.Journey,
      year: '2026',
      metaA: { label: 'LMS', value: '8 modules' },
      metaB: { label: 'EventHub', value: 'DDD · PayOS' },
      metaC: { label: 'Shop API', value: 'JPA · JWT' },
      coverBg: '#b9b7b2',
      coverInk: '#141414',
      spineBg: '#8f8d88',
      endpaperBg: '#141414',
      endpaperInk: '#f4f1ea',
      accentBg: '#141414',
      baseTilt: BASE_TILTS[8],
      seed: makeSeed(8),
      edition: isVi ? 'Tập 09 · Lưu trữ' : 'Vol. 09 · More Work',
      note: isVi
        ? 'Các dự án nền tảng khác đều có sẵn trong mục CV Builder để bạn chọn lọc trước khi in PDF: LearningHub LMS, EventHub (bán vé QR/PDF) và E-Commerce Backend API.'
        : 'Additional backend projects available to toggle inside the CV Builder before printing: LearningHub LMS, EventHub (QR/PDF ticketing), and E-Commerce Backend API.',
      pageExcerpt: isVi
        ? 'Bấm "CV Builder" để xem trước bản A4 1 trang và chọn dự án phù hợp từng vị trí ứng tuyển.'
        : 'Open the CV Builder to preview your 1-page A4 resume and pick which projects to include.',
      bullets: [
        'LearningHub LMS — 8 domain modules, Flyway, Quiz engine',
        'EventHub — DDD, PayOS Webhook, QR Ticket, iText PDF, Brevo',
        'E-Commerce API — Spring Data JPA, JWT, Swagger',
      ],
      tags: ['LearningHub', 'EventHub', 'E-Commerce', 'DDD', 'PayOS'],
      actionType: 'resume',
      coverStyle: 'mono',
    },
    {
      id: 'open-source',
      index: 9,
      title: 'Open Source',
      author: 'github/canhhocit',
      category: 'Connect',
      categoryLabel: cl.Connect,
      year: '2026',
      metaA: { label: isVi ? 'Nền tảng' : 'Platform', value: 'GitHub' },
      metaB: { label: 'Handle', value: '@canhhocit' },
      metaC: { label: 'CI/CD', value: 'GH Pages' },
      coverBg: '#f5e72d',
      coverInk: '#141414',
      spineBg: '#d6c61b',
      endpaperBg: '#141414',
      endpaperInk: '#f5e72d',
      accentBg: '#141414',
      baseTilt: BASE_TILTS[9],
      seed: makeSeed(9),
      edition: isVi ? 'Tập 10 · Mã nguồn' : 'Vol. 10 · Codebase',
      note: isVi
        ? 'Xem toàn bộ mã nguồn, commit history và workflow triển khai tự động trên GitHub cá nhân của Phạm Hữu Cảnh.'
        : 'Browse source repositories, commit history, and automated GitHub Actions deployment pipelines.',
      pageExcerpt: 'https://github.com/canhhocit',
      bullets: [
        'CampusHub-Microservice',
        'LMS-backend',
        'be-event-mng-v3 & e-commerce',
      ],
      tags: ['GitHub', 'Git', 'GitHub Actions', 'Open Source'],
      githubUrl: PROFILE_DATA.github,
      actionType: 'github',
      coverStyle: 'signal',
    },
    {
      id: 'direct-mail',
      index: 10,
      title: isVi ? 'Liên hệ' : 'Direct Mail',
      author: PROFILE_DATA.phone,
      category: 'Connect',
      categoryLabel: cl.Connect,
      year: '2026',
      metaA: { label: 'Email', value: 'Direct' },
      metaB: { label: isVi ? 'Điện thoại' : 'Phone', value: PROFILE_DATA.phone },
      metaC: { label: isVi ? 'Trạng thái' : 'Status', value: isVi ? 'Sẵn sàng' : 'Open' },
      coverBg: '#f0491f',
      coverInk: '#141414',
      spineBg: '#c23612',
      endpaperBg: '#141414',
      endpaperInk: '#f4f1ea',
      accentBg: '#f4f1ea',
      baseTilt: BASE_TILTS[10],
      seed: makeSeed(10),
      edition: isVi ? 'Tập 11 · Kết nối' : 'Vol. 11 · Correspondence',
      note: isVi
        ? 'Luôn sẵn sàng trao đổi về cơ hội thực tập / công việc Java Backend & Full-Stack, thảo luận kỹ thuật hoặc hợp tác dự án mới.'
        : 'Always happy to connect about Java Backend & Full-Stack opportunities, technical discussions, or collaborations.',
      pageExcerpt: `${PROFILE_DATA.email} · ${PROFILE_DATA.phone} · ${PROFILE_DATA.address[lang]}`,
      bullets: [
        `Email: ${PROFILE_DATA.email}`,
        `${isVi ? 'SĐT' : 'Phone'}: ${PROFILE_DATA.phone}`,
        `GitHub: ${PROFILE_DATA.github}`,
      ],
      tags: ['Email', 'Phone', 'LinkedIn', 'GitHub'],
      liveUrl: PROFILE_DATA.linkedin,
      actionType: 'email',
      coverStyle: 'bars',
    },
    {
      id: 'dev-lab',
      index: 11,
      title: 'Dev Lab',
      author: isVi ? 'CLI · Game · CV' : 'CLI · Game · CV',
      category: 'Connect',
      categoryLabel: cl.Connect,
      year: '2026',
      metaA: { label: isVi ? 'Phím tắt' : 'Shortcut', value: 'Ctrl + K' },
      metaB: { label: 'Game', value: 'Bug Hunter' },
      metaC: { label: 'CV', value: '1-Page A4' },
      coverBg: '#ec3d8c',
      coverInk: '#141414',
      spineBg: '#bf2a6c',
      endpaperBg: '#ffe066',
      endpaperInk: '#141414',
      accentBg: '#ffe066',
      baseTilt: BASE_TILTS[11],
      seed: makeSeed(11),
      edition: isVi ? 'Tập 12 · Công cụ' : 'Vol. 12 · Toolkit',
      note: isVi
        ? 'Góc công cụ tương tác: mở terminal CLI, chơi game bắt bug Snake, hoặc mở CV Builder để tùy chọn dự án và in đúng 1 trang A4 theo mẫu PDF.'
        : 'Interactive utility drawer: launch the CLI console, play Bug Hunter Snake, or open the CV Builder to customize projects and print a 1-page A4 resume.',
      pageExcerpt: isVi
        ? 'Bấm / để tìm kiếm, Ctrl+K mở terminal, hoặc click cuốn sách nhỏ trên tiêu đề để xáo trộn.'
        : 'Press / to search, Ctrl+K for console, or click the mini book in the headline to shuffle.',
      bullets: [
        isVi ? 'Console tương tác (git log, projects, skills, coffee)' : 'Interactive Console (git log, projects, skills, coffee)',
        isVi ? 'Mini-game Bug Hunter lưu điểm cao' : 'Bug Hunter mini-game with local high scores',
        isVi ? 'CV Builder chọn lọc dự án & in 1 trang A4' : 'CV Builder with project picker & 1-page A4 print',
      ],
      tags: ['Console', 'Bug Hunter', 'CV Builder', 'Shortcuts'],
      actionType: 'terminal',
      coverStyle: 'orb',
    },
  ]
}
