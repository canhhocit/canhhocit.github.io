import type { Lang } from '../contexts/languageCtx'
import { CV_PROJECTS, PROFILE_DATA } from './resumeData'

export type FolioCategory = 'Projects' | 'Engineering' | 'Journey' | 'Connect'

export interface BookPage {
  heading: string
  label: string
  body: string
  bullets?: string[]
}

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
  longDescription: string[]
  bullets: string[]
  pages: BookPage[]
  tags: string[]
  githubUrl?: string
  liveUrl?: string
  isPrivate?: boolean
  actionType?: 'terminal' | 'game' | 'resume' | 'coffee' | 'email' | 'github' | 'linkedin'
  coverStyle:
    | 'grid'
    | 'loud'
    | 'ring'
    | 'arch'
    | 'wave'
    | 'type'
    | 'bars'
    | 'mono'
    | 'orb'
    | 'motion'
    | 'editorial'
    | 'signal'
}

const BASE_TILTS = [-16, 12, -8, 15, -13, 9, -18, 11, -6, 17, -12, 7]
const makeSeed = (i: number) => Math.sin(i * 91.7) * 0.5 + 0.5

export const FOLIO_CATEGORIES: FolioCategory[] = ['Journey', 'Projects', 'Engineering', 'Connect']

export const CATEGORY_LABELS: Record<Lang, Record<FolioCategory, string>> = {
  en: {
    Journey: 'Journey',
    Projects: 'Projects',
    Engineering: 'Engineering',
    Connect: 'Connect',
  },
  vi: {
    Journey: 'Hành trình',
    Projects: 'Dự án',
    Engineering: 'Kỹ thuật',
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
    // 01 — ABOUT ME / VỀ TÔI
    {
      id: 'about-me',
      index: 0,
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
      baseTilt: BASE_TILTS[0],
      seed: makeSeed(0),
      edition: isVi ? 'Tập 01 · Giới thiệu' : 'Vol. 01 · Biography',
      note: PROFILE_DATA.summary[lang],
      longDescription: isVi
        ? [
            'Tôi là sinh viên năm cuối ngành Công nghệ thông tin tại Trường Đại học Công nghệ Giao thông Vận tải (2023 – 2027), định hướng chuyên sâu Java Backend Developer và có khả năng xây dựng hệ thống Full-Stack hoàn chỉnh.',
            'Tôi thích tìm hiểu bản chất cách các thành phần trong một hệ thống phần mềm vận hành cùng nhau: từ thiết kế API, quản lý phiên bảo mật, đồng bộ message queue, caching cho đến đóng gói Docker và tự động hóa CI/CD trên Kubernetes.',
          ]
        : [
            'I am a final-year Information Technology student at the University of Transport Technology (2023 – 2027), focused on Java Backend engineering with hands-on capability across the full stack.',
            'I enjoy understanding how every layer of a production system fits together: API architecture, session security, async messaging, caching, Docker packaging, and GitOps CI/CD pipelines.',
          ],
      bullets: [
        `${PROFILE_DATA.education.school[lang]} — ${PROFILE_DATA.education.major[lang]}`,
        `${isVi ? 'Ngày sinh' : 'DOB'}: ${PROFILE_DATA.dob} · ${PROFILE_DATA.address[lang]}`,
        `Email: ${PROFILE_DATA.email} · GitHub: @canhhocit`,
      ],
      pages: isVi
        ? [
            {
              label: 'Tổng quan',
              heading: 'Xin chào!',
              body: 'Sinh viên năm cuối CNTT tại ĐH Công nghệ Giao thông Vận tải (GPA 3.3/4.0), định hướng Java Backend Developer / Full-Stack.',
            },
            {
              label: 'Học vấn',
              heading: 'UTT 2023–2027',
              body: 'Theo học chuyên ngành Công nghệ thông tin. Tập trung vào cấu trúc dữ liệu, hệ điều hành, cơ sở dữ liệu và kiến trúc phần mềm.',
              bullets: ['GPA hiện tại: 3.3 / 4.0', 'Dự kiến tốt nghiệp: 2027'],
            },
            {
              label: 'Định hướng',
              heading: 'Tư duy hệ thống',
              body: 'Ưu tiên code dễ đọc, dễ bảo trì, phân tách module rõ ràng và có khả năng mở rộng thực tế khi triển khai production.',
            },
            {
              label: 'Thông tin',
              heading: 'Liên hệ nhanh',
              body: `${PROFILE_DATA.email}\nGitHub: github.com/canhhocit\nĐịa chỉ: ${PROFILE_DATA.address.vi}`,
            },
          ]
        : [
            {
              label: 'Overview',
              heading: 'Hello!',
              body: 'Final-year IT student at UTT (GPA 3.3/4.0), focused on Java Backend engineering and reliable full-stack systems.',
            },
            {
              label: 'Education',
              heading: 'UTT 2023–2027',
              body: 'Majoring in Information Technology with strong coursework in databases, backend architecture, and software engineering.',
              bullets: ['Current GPA: 3.3 / 4.0', 'Expected graduation: 2027'],
            },
            {
              label: 'Mindset',
              heading: 'System First',
              body: 'Prioritizing clean module boundaries, maintainable APIs, practical automation, and real-world deployment readiness.',
            },
            {
              label: 'Info',
              heading: 'Quick Contact',
              body: `${PROFILE_DATA.email}\nGitHub: github.com/canhhocit\nBase: ${PROFILE_DATA.address.en}`,
            },
          ],
      tags: ['Java', 'Spring Boot', 'React', 'TypeScript', 'UTT 2023–2027'],
      coverStyle: 'editorial',
    },

    // 02 — EXPERIENCE / KINH NGHIỆM
    {
      id: 'experience',
      index: 1,
      title: isVi ? 'Kinh nghiệm' : 'Experience',
      author: 'DNT Group',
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
      baseTilt: BASE_TILTS[1],
      seed: makeSeed(1),
      edition: isVi ? 'Tập 02 · Công việc' : 'Vol. 02 · Career Log',
      note: isVi
        ? 'Trực tiếp tham gia phát triển hai hệ thống doanh nghiệp thực tế tại DNT Group | AMZ Company: Wi-Fi Captive Portal TP. Hải Phòng và DNT Hub (HRM, CRM, ERP).'
        : 'Contributed to two enterprise production systems at DNT Group | AMZ Company: Hai Phong Public Wi-Fi Captive Portal and DNT Hub (HRM, CRM, ERP).',
      longDescription: isVi
        ? [
            'Tại DNT Group | AMZ Company, tôi tham gia cả hai vai trò phát triển Java Backend (Spring Boot, Microservices, Kafka, PostgreSQL) lẫn hỗ trợ xây dựng giao diện React/TypeScript và cấu hình CI/CD (Jenkinsfile, Kustomize, ArgoCD trên Kubernetes).',
            'Kinh nghiệm thực tế giúp tôi rèn luyện tư duy xử lý bài toán thật: phân quyền động RBAC, vòng đời phiên thiết bị mạng, cơ chế dự phòng DC/DR hai server và đồng bộ dữ liệu ổn định.',
          ]
        : [
            'At DNT Group | AMZ Company, I worked across Java Backend services (Spring Boot, Microservices, Kafka, PostgreSQL), React/TypeScript interfaces, and GitOps CI/CD pipelines (Jenkinsfile, Kustomize, ArgoCD on Kubernetes).',
            'Hands-on enterprise work strengthened my ability to reason about dynamic RBAC, device session lifecycles, dual-server DC/DR failover, and maintainable production deployments.',
          ],
      bullets: [
        isVi ? 'Wi-Fi Captive Portal TP. Hải Phòng (10/2026 – Hiện tại)' : 'Hai Phong Wi-Fi Captive Portal (10/2026 – Present)',
        isVi ? 'DNT Hub HRM / CRM / ERP Microservices (08/2026 – 10/2026)' : 'DNT Hub HRM / CRM / ERP Microservices (08/2026 – 10/2026)',
        isVi ? 'CI/CD GitOps với Jenkinsfile, Docker, Kustomize & ArgoCD' : 'GitOps CI/CD with Jenkinsfile, Docker, Kustomize & ArgoCD',
      ],
      pages: isVi
        ? [
            {
              label: 'Tổng quan',
              heading: 'DNT Group | AMZ',
              body: 'Java Backend / Full-Stack Intern (08/2026 – Hiện tại). Tham gia xây dựng các hệ thống GovTech và ERP nội bộ.',
            },
            {
              label: 'Giai đoạn 1',
              heading: 'DNT Hub (08–10)',
              body: 'Phát triển microservices cho HRM, CRM, ERP: auth, org, attendance, workflow, crm, inventory, notification, storage.',
            },
            {
              label: 'Giai đoạn 2',
              heading: 'Wi-Fi Portal (10+)',
              body: 'Xây dựng cổng Wi-Fi công cộng TP. Hải Phòng: quản lý phiên truy cập, tích hợp GWN Cloud API, audit log và UI React.',
            },
            {
              label: 'Vận hành',
              heading: 'CI/CD & DC/DR',
              body: 'Cấu hình Jenkinsfile build image, cập nhật tag Kustomize, ArgoCD tự sync K8s và dự phòng 2 server DC/DR.',
            },
          ]
        : [
            {
              label: 'Overview',
              heading: 'DNT Group | AMZ',
              body: 'Java Backend / Full-Stack Intern (08/2026 – Present), delivering GovTech and enterprise ERP systems.',
            },
            {
              label: 'Phase 1',
              heading: 'DNT Hub (08–10)',
              body: 'Maintained microservices across auth, org, attendance, workflow, crm, inventory, notification, and MinIO storage.',
            },
            {
              label: 'Phase 2',
              heading: 'Wi-Fi Portal (10+)',
              body: 'Built public Wi-Fi portal backend for Hai Phong City: session lifecycle, GWN Cloud API, audit logs, and React UI.',
            },
            {
              label: 'Ops',
              heading: 'CI/CD & DC/DR',
              body: 'Configured Jenkinsfile Docker builds, Kustomize tags, ArgoCD auto-sync to Kubernetes, and 2-server DC/DR failover.',
            },
          ],
      tags: ['Spring Boot', 'Kafka', 'K8s', 'ArgoCD', 'GovTech'],
      coverStyle: 'ring',
    },

    // 03 — WI-FI CAPTIVE PORTAL
    {
      id: 'wifi-captive-portal',
      index: 2,
      title: 'Wi-Fi Portal',
      author: 'Hai Phong',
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
      baseTilt: BASE_TILTS[2],
      seed: makeSeed(2),
      edition: isVi ? 'Tập 03 · GovTech' : 'Vol. 03 · GovTech',
      note: isVi
        ? 'Hệ thống Quản trị & Cổng truy cập Wi-Fi Công cộng TP. Hải Phòng (10/2026 – Hiện tại).'
        : 'Public Wi-Fi Access & Management Captive Portal for Hai Phong City (10/2026 – Present).',
      longDescription: isVi
        ? [
            'Hệ thống được thiết kế để quản lý truy cập mạng Wi-Fi công cộng tại các điểm nhà văn hóa và khu vực công cộng của TP. Hải Phòng, đảm bảo kiểm soát thiết bị chặt chẽ, theo dõi lịch sử truy cập (audit log) và duy trì tính sẵn sàng cao.',
            'Backend Spring Boot kết nối trực tiếp GWN Cloud API để cấp phép hoặc chặn thiết bị truy cập theo thời gian thực. Phía giao diện gồm Captive Portal thân thiện trên mobile (React/TypeScript) và trang quản trị theo dõi phiên kết nối.',
            'Hệ thống vận hành trên mô hình CI/CD tự động (Jenkinsfile → Docker image → Kustomize → ArgoCD đồng bộ Kubernetes) kèm cơ chế 2 server DC/DR dự phòng và đồng bộ dữ liệu liên tục.',
          ]
        : [
            'Engineered to manage public Wi-Fi access across cultural centers and municipal venues in Hai Phong City, emphasizing strict device control, full audit logging, and high availability.',
            'The Spring Boot backend integrates directly with GWN Cloud API to authorize or revoke device access dynamically. On the frontend, a mobile-first React/TypeScript captive portal pairs with a centralized admin dashboard for live session tracking.',
            'Deployed through an automated GitOps pipeline (Jenkinsfile → Docker → Kustomize → ArgoCD on Kubernetes) backed by a dual-server DC/DR failover and data sync topology.',
          ],
      bullets: wifiProject.bullets[lang],
      pages: isVi
        ? [
            {
              label: 'Tổng quan',
              heading: 'Wi-Fi Công cộng',
              body: 'Cổng xác thực và quản trị mạng Wi-Fi công cộng TP. Hải Phòng (10/2026 – Hiện tại), phục vụ người dân và quản trị viên.',
            },
            {
              label: 'Backend & API',
              heading: 'GWN Cloud Sync',
              body: 'Quản lý vòng đời phiên truy cập (session lifecycle), ghi nhận audit log đầy đủ và gọi API GWN Cloud cho phép/chặn thiết bị.',
            },
            {
              label: 'Giao diện',
              heading: 'Portal & Admin',
              body: 'Phát triển màn hình đăng nhập Captive Portal tối ưu di động bằng React/TypeScript cùng trang quản trị giám sát phiên live.',
            },
            {
              label: 'CI/CD',
              heading: 'GitOps Pipeline',
              body: 'Jenkinsfile build Docker image, tự cập nhật tag Kustomize để ArgoCD auto-sync lên cụm Kubernetes.',
            },
            {
              label: 'Độ sẵn sàng',
              heading: 'DC / DR Failover',
              body: 'Cấu hình 2 server theo cơ chế DC/DR, đảm bảo fallback nhanh và đồng bộ dữ liệu khi một node gặp sự cố.',
            },
          ]
        : [
            {
              label: 'Overview',
              heading: 'Municipal Wi-Fi',
              body: 'Public Wi-Fi captive portal and admin system for Hai Phong City (10/2026 – Present), serving citizens and municipal admins.',
            },
            {
              label: 'Backend',
              heading: 'GWN Cloud API',
              body: 'Manages full session lifecycles, records audit logs, and integrates GWN Cloud API to authorize or block network devices.',
            },
            {
              label: 'Frontend',
              heading: 'Portal & Admin',
              body: 'Mobile-friendly React/TypeScript captive login screen paired with an admin dashboard tracking live active sessions.',
            },
            {
              label: 'CI/CD',
              heading: 'GitOps Pipeline',
              body: 'Jenkinsfile builds Docker images and updates Kustomize tags so ArgoCD automatically syncs deployments to Kubernetes.',
            },
            {
              label: 'Reliability',
              heading: 'DC / DR Failover',
              body: 'Dual-server DC/DR setup with automatic fallback and data synchronization to keep public access reliable.',
            },
          ],
      tags: ['Spring Boot', 'Spring Security', 'GWN Cloud', 'React', 'TypeScript', 'ArgoCD', 'K8s'],
      isPrivate: true,
      coverStyle: 'arch',
    },

    // 04 — DNT HUB
    {
      id: 'dnt-hub',
      index: 3,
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
      baseTilt: BASE_TILTS[3],
      seed: makeSeed(3),
      edition: isVi ? 'Tập 04 · ERP' : 'Vol. 04 · Enterprise',
      note: isVi
        ? 'Hệ thống Quản trị Doanh nghiệp tích hợp HRM, CRM và ERP theo kiến trúc Microservices (08/2026 – 10/2026).'
        : 'Enterprise Management Platform unifying HRM, CRM, and ERP on Microservices architecture (08/2026 – 10/2026).',
      longDescription: isVi
        ? [
            'DNT Hub là nền tảng quản trị doanh nghiệp quy mô nhiều domain, tách thành các microservice độc lập giao tiếp qua Spring Cloud Gateway và Apache Kafka: auth, org, attendance, leave-balance, workflow, crm, inventory, notification và storage.',
            'Tôi trực tiếp tham gia cơ chế phân quyền động RBAC dùng chung giữa các service, luồng phê duyệt đơn từ nhiều cấp / multi-role, chấm công GPS theo chi nhánh, đồng bộ bảng chấm công, tính phép năm và gửi thông báo bất đồng bộ qua Kafka.',
            'Ngoài ra tôi còn phát triển API báo cáo CRM, nghiệp vụ kho (xuất/chuyển kho) và quản lý tệp tin bằng MinIO, phiên bản schema PostgreSQL với Flyway và tự động triển khai qua Jenkinsfile/ArgoCD/K8s.',
          ]
        : [
            'DNT Hub is a multi-domain enterprise management suite split into autonomous microservices behind Spring Cloud Gateway and Apache Kafka: auth, org, attendance, leave-balance, workflow, crm, inventory, notification, and storage.',
            'I contributed to the shared dynamic RBAC mechanism across services, multi-level/multi-role approval workflows, GPS branch attendance, timesheet synchronization, annual leave calculation, and asynchronous Kafka notifications.',
            'My work also covered CRM reporting APIs, warehouse export/transfer operations, MinIO object storage, Flyway schema versioning on PostgreSQL, and GitOps deployment via Jenkinsfile/ArgoCD/K8s.',
          ],
      bullets: dntHubProject.bullets[lang],
      pages: isVi
        ? [
            {
              label: 'Tổng quan',
              heading: 'Hệ sinh thái ERP',
              body: 'Nền tảng quản trị doanh nghiệp (HRM, CRM, ERP) xây dựng trên kiến trúc Microservices từ 08/2026 đến 10/2026.',
            },
            {
              label: 'Services',
              heading: '9 Microservices',
              body: 'Tách rõ các domain: auth, org, attendance, leave-balance, workflow, crm, inventory, notification và storage qua Spring Cloud Gateway.',
            },
            {
              label: 'Bảo mật',
              heading: 'RBAC & Phê duyệt',
              body: 'Cơ chế phân quyền động RBAC dùng chung và luồng duyệt đơn từ nhiều cấp/multi-role linh hoạt theo cơ cấu tổ chức.',
            },
            {
              label: 'Nghiệp vụ',
              heading: 'GPS, Kho & Kafka',
              body: 'Chấm công GPS theo chi nhánh, đồng bộ công, tính phép năm, báo cáo CRM, xuất/chuyển kho và gửi thông báo bất đồng bộ qua Kafka.',
            },
            {
              label: 'Lưu trữ',
              heading: 'MinIO & Flyway',
              body: 'Quản lý file qua MinIO, caching bằng Redis, migration PostgreSQL với Flyway và deploy bằng Jenkinsfile/ArgoCD/K8s.',
            },
          ]
        : [
            {
              label: 'Overview',
              heading: 'ERP Ecosystem',
              body: 'Enterprise platform combining HRM, CRM, and ERP on a distributed Microservices architecture (08/2026 – 10/2026).',
            },
            {
              label: 'Services',
              heading: '9 Microservices',
              body: 'Bounded services behind Spring Cloud Gateway: auth, org, attendance, leave-balance, workflow, crm, inventory, notification, and storage.',
            },
            {
              label: 'Security',
              heading: 'RBAC & Workflows',
              body: 'Shared dynamic RBAC engine across services plus configurable multi-level, multi-role approval pipelines.',
            },
            {
              label: 'Core Flows',
              heading: 'GPS, CRM & Kafka',
              body: 'GPS branch attendance, timesheet sync, annual leave math, CRM reports, inventory transfers, and async Kafka notifications.',
            },
            {
              label: 'Storage',
              heading: 'MinIO & Flyway',
              body: 'MinIO object storage, Redis caching, PostgreSQL Flyway migrations, and Jenkinsfile/ArgoCD/K8s delivery.',
            },
          ],
      tags: ['Spring Cloud', 'Kafka', 'Redis', 'PostgreSQL', 'Flyway', 'MinIO', 'RBAC', 'K8s'],
      isPrivate: true,
      coverStyle: 'loud',
    },

    // 05 — CAMPUSHUB
    {
      id: 'campushub',
      index: 4,
      title: 'CampusHub',
      author: 'Smart Locker',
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
      baseTilt: BASE_TILTS[4],
      seed: makeSeed(4),
      edition: isVi ? 'Tập 05 · Nổi bật' : 'Vol. 05 · Flagship',
      note: isVi
        ? 'Nền tảng mua bán, cho thuê đồ sinh viên kết hợp Tủ thông minh Smart Locker IoT (01/2026 – Hiện tại).'
        : 'Student Marketplace, Rental Platform & Smart Locker IoT Handover System (01/2026 – Present).',
      longDescription: isVi
        ? [
            'CampusHub giải quyết nhu cầu mua bán và cho thuê đồ dùng trong khuôn viên đại học với điểm nhấn giao nhận không chạm qua hệ thống tủ thông minh Smart Locker (ESP32 giao tiếp MQTT/Mosquitto).',
            'Backend được kiến trúc theo Modular Monolith (Spring Boot + PostgreSQL/Flyway + Redis), xử lý trọn vẹn ví điện tử, đối soát thanh toán, luồng đặt cọc cho thuê và xác thực chữ ký HMAC webhook từ cổng PayOS.',
            'Hệ thống còn kết nối dịch vụ AI OCR (FastAPI) phục vụ xác minh danh tính sinh viên eKYC, đi kèm frontend React/TypeScript, đóng gói Docker Compose + Nginx và CI/CD tự động qua GitHub Actions.',
          ]
        : [
            'CampusHub brings buying and renting inside university campuses with contactless handover via ESP32-powered Smart Lockers communicating over MQTT (Mosquitto).',
            'Its Modular Monolith backend (Spring Boot + PostgreSQL/Flyway + Redis) handles listings, digital wallets, reconciliation, rental deposits, and HMAC-verified PayOS payment webhooks.',
            'It also integrates a FastAPI AI OCR service for student eKYC verification, paired with a React/TypeScript frontend, Docker Compose + Nginx deployment, and GitHub Actions CI/CD.',
          ],
      bullets: campusHubProject.bullets[lang],
      pages: isVi
        ? [
            {
              label: 'Tổng quan',
              heading: 'Chợ sinh viên',
              body: 'Nền tảng mua bán, cho thuê đồ sinh viên kết hợp giao nhận tự động qua tủ thông minh Smart Locker IoT (01/2026 – Hiện tại).',
            },
            {
              label: 'Backend',
              heading: 'Modular Monolith',
              body: 'Spring Boot + PostgreSQL/Flyway + Redis quản lý bài đăng, ví điện tử, đối soát giao dịch và nghiệp vụ đặt cọc cho thuê.',
            },
            {
              label: 'IoT',
              heading: 'MQTT & ESP32',
              body: 'Luồng mở/đóng và xác nhận ngăn tủ thông minh theo thời gian thực qua MQTT broker (Mosquitto) với phần cứng ESP32.',
            },
            {
              label: 'AI & Pay',
              heading: 'PayOS & eKYC',
              body: 'Thanh toán VietQR qua PayOS kèm xác thực chữ ký HMAC webhook, kết nối FastAPI AI OCR để xác minh thẻ sinh viên eKYC.',
            },
            {
              label: 'Triển khai',
              heading: 'Docker & CI/CD',
              body: 'Frontend React/TypeScript, reverse proxy Nginx, đóng gói Docker Compose và pipeline tự động GitHub Actions.',
            },
          ]
        : [
            {
              label: 'Overview',
              heading: 'Campus Market',
              body: 'Student buy/rent marketplace integrated with contactless Smart Locker IoT handovers (01/2026 – Present).',
            },
            {
              label: 'Backend',
              heading: 'Modular Monolith',
              body: 'Spring Boot + PostgreSQL/Flyway + Redis handling listings, wallets, financial reconciliation, and rental deposits.',
            },
            {
              label: 'IoT',
              heading: 'MQTT & ESP32',
              body: 'Real-time locker unlock/confirm handover workflows over Mosquitto MQTT integrated with ESP32 hardware nodes.',
            },
            {
              label: 'AI & Pay',
              heading: 'PayOS & eKYC',
              body: 'PayOS VietQR payments verified via HMAC webhooks plus a FastAPI AI OCR service powering student eKYC verification.',
            },
            {
              label: 'Delivery',
              heading: 'Docker & CI/CD',
              body: 'React/TypeScript frontend, Nginx reverse proxy, Docker Compose orchestration, and GitHub Actions pipelines.',
            },
          ],
      tags: ['Spring Boot', 'PostgreSQL', 'Flyway', 'Redis', 'MQTT', 'ESP32', 'PayOS', 'FastAPI OCR', 'Docker'],
      githubUrl: campusHubProject.githubUrl,
      coverStyle: 'type',
    },

    // 06 — BACKEND
    {
      id: 'backend-stack',
      index: 5,
      title: isVi ? 'Backend' : 'Backend',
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
      baseTilt: BASE_TILTS[5],
      seed: makeSeed(5),
      edition: isVi ? 'Tập 06 · Hệ thống' : 'Vol. 06 · Server-side',
      note: isVi
        ? 'Trọng tâm chuyên môn: xây dựng hệ thống backend Java / Spring Boot ổn định, bảo mật và dễ mở rộng.'
        : 'Core specialization: structured, secure, and maintainable Java / Spring Boot backend engineering.',
      longDescription: isVi
        ? [
            'Sử dụng Java Core (OOP, Collections, Generics, Exception Handling) kết hợp hệ sinh thái Spring Boot 3, Spring Security 6, Spring Data JPA/Hibernate và Spring Cloud Gateway.',
            'Có kinh nghiệm thực tế triển khai cả hai mô hình kiến trúc Modular Monolith và Microservices, tích hợp JWT/OAuth2, phân quyền động RBAC, Apache Kafka và Swagger/OpenAPI.',
          ]
        : [
            'Grounded in Java Core (OOP, Collections, Generics, Exception Handling) paired with Spring Boot 3, Spring Security 6, Spring Data JPA/Hibernate, and Spring Cloud Gateway.',
            'Practical experience in both Modular Monolith and Microservices topologies with JWT/OAuth2, dynamic RBAC, Apache Kafka, and Swagger/OpenAPI.',
          ],
      bullets: PROFILE_DATA.skills[lang].slice(0, 3).map((s) => `${s.label}: ${s.value}`),
      pages: [
        {
          label: 'Core',
          heading: 'Java 17+',
          body: 'OOP, Collections Framework, Generics, Stream API và xử lý ngoại lệ tập trung (Global Exception Handling).',
        },
        {
          label: 'Framework',
          heading: 'Spring Boot 3',
          body: 'RESTful API, Dependency Injection, Spring Data JPA/Hibernate, Flyway migrations và Swagger/OpenAPI.',
        },
        {
          label: 'Security',
          heading: 'JWT & RBAC',
          body: 'Spring Security 6, JWT/OAuth2, quản lý vòng đời phiên (session lifecycle) và phân quyền động đa vai trò.',
        },
      ],
      tags: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'JWT', 'Flyway'],
      coverStyle: 'motion',
    },

    // 07 — FRONTEND
    {
      id: 'frontend-craft',
      index: 6,
      title: 'Frontend',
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
      baseTilt: BASE_TILTS[6],
      seed: makeSeed(6),
      edition: isVi ? 'Tập 07 · Giao diện' : 'Vol. 07 · Interfaces',
      note: isVi
        ? 'Phát triển giao diện web responsive, tối ưu cho mobile và dashboard quản trị bằng React, TypeScript, Tailwind CSS.'
        : 'Responsive, mobile-first interfaces and admin dashboards built with React, TypeScript, and Tailwind CSS.',
      longDescription: isVi
        ? [
            'Xây dựng giao diện sáng sủa, tốc độ nhanh và dễ bảo trì bằng React 19, TypeScript, Vite và Tailwind CSS.',
            'Luôn chú trọng tính responsive trên nhiều kích thước màn hình (desktop, tablet, mobile), độ tương phản dễ đọc và chuyển động mượt mà.',
          ]
        : [
            'Building crisp, fast, and maintainable web UIs using React 19, TypeScript, Vite, and Tailwind CSS.',
            'Focused on responsive layouts across desktop, tablet, and mobile viewports, clear visual hierarchy, and smooth motion.',
          ],
      bullets: [
        isVi ? 'React + TypeScript component sạch, tái sử dụng cao' : 'Modular React + TypeScript components',
        isVi ? 'Mobile-first Captive Portal & Admin Dashboard' : 'Mobile-first Captive Portal & Admin Dashboards',
        isVi ? 'Tương tác CSS 3D & spring physics mượt mà' : 'CSS 3D transforms & tactile spring physics',
      ],
      pages: [
        {
          label: 'Stack',
          heading: 'React & TS',
          body: 'React 19, TypeScript strict typing, Vite bundling, Tailwind CSS design tokens.',
        },
        {
          label: 'UX',
          heading: 'Responsive',
          body: 'Thiết kế mobile-first đảm bảo trải nghiệm mượt trên điện thoại, tablet và màn hình rộng.',
        },
        {
          label: 'Motion',
          heading: 'Spring Physics',
          body: 'Hiệu ứng 3D CSS, chuyển động có phản hồi tự nhiên bằng requestAnimationFrame & Framer Motion.',
        },
      ],
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'HTML/CSS'],
      coverStyle: 'grid',
    },

    // 08 — DATA & DEVOPS
    {
      id: 'data-cloud',
      index: 7,
      title: isVi ? 'Data & Ops' : 'Data & Ops',
      author: 'DB · K8s · CI',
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
      baseTilt: BASE_TILTS[7],
      seed: makeSeed(7),
      edition: isVi ? 'Tập 08 · Hạ tầng' : 'Vol. 08 · Infrastructure',
      note: isVi
        ? 'Cơ sở dữ liệu, message broker, lưu trữ đối tượng và tự động hóa triển khai GitOps.'
        : 'Databases, message brokers, object storage, and automated GitOps deployment pipelines.',
      longDescription: isVi
        ? [
            'Làm việc thực tế với PostgreSQL, MySQL, Flyway migrations, Redis caching, MinIO/Cloudinary và Apache Kafka.',
            'Đóng gói ứng dụng với Docker, Docker Compose, Nginx và thiết lập CI/CD qua GitHub Actions, Jenkinsfile, Kustomize, ArgoCD trên Kubernetes.',
          ]
        : [
            'Hands-on with PostgreSQL, MySQL, Flyway migrations, Redis caching, MinIO/Cloudinary, and Apache Kafka.',
            'Containerizing services with Docker, Docker Compose, and Nginx, automating delivery via GitHub Actions, Jenkinsfile, Kustomize, ArgoCD, and Kubernetes.',
          ],
      bullets: PROFILE_DATA.skills[lang].slice(2, 6).map((s) => `${s.label}: ${s.value}`),
      pages: [
        {
          label: 'Database',
          heading: 'SQL & Redis',
          body: 'Thiết kế schema PostgreSQL/MySQL, versioning với Flyway, caching và rate limiting bằng Redis.',
        },
        {
          label: 'Messaging',
          heading: 'Kafka & MQTT',
          body: 'Xử lý sự kiện bất đồng bộ bằng Apache Kafka (ERP) và truyền tin IoT qua Mosquitto MQTT (Smart Locker).',
        },
        {
          label: 'GitOps',
          heading: 'CI/CD & K8s',
          body: 'Docker Compose, Nginx, GitHub Actions, Jenkinsfile → Kustomize → ArgoCD tự động sync Kubernetes.',
        },
      ],
      tags: ['PostgreSQL', 'Redis', 'Docker', 'GitHub Actions', 'Jenkinsfile', 'ArgoCD'],
      coverStyle: 'wave',
    },

    // 09 — ARCHIVE / KHO DỰ ÁN
    {
      id: 'more-projects',
      index: 8,
      title: isVi ? 'Kho dự án' : 'Archive',
      author: 'LMS · Event',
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
        ? 'Các dự án nền tảng khác đều có sẵn trong CV Builder để bạn bật/tắt tùy chọn trước khi xuất PDF 1 trang A4.'
        : 'Additional backend projects available to toggle inside the CV Builder before printing your 1-page A4 resume.',
      longDescription: isVi
        ? [
            'Bên cạnh 3 dự án chính nổi bật (Wi-Fi Portal, DNT Hub, CampusHub), tôi còn xây dựng LearningHub LMS (8 domain modules), EventHub (hệ thống bán vé sự kiện chuẩn DDD kèm PayOS Webhook & vé QR/PDF) và E-Commerce Backend API.',
            'Tất cả đều nằm trong CV Builder — bạn có thể tích chọn bất kỳ tổ hợp dự án nào để xuất đúng 1 trang A4.',
          ]
        : [
            'Alongside the 3 flagship projects (Wi-Fi Portal, DNT Hub, CampusHub), I also built LearningHub LMS (8 domain modules), EventHub (DDD event ticketing with PayOS Webhooks & QR/PDF tickets), and E-Commerce Backend API.',
            'Every project is ready inside the CV Builder so you can toggle any combination into a crisp 1-page A4 PDF.',
          ],
      bullets: [
        'LearningHub LMS — 8 domain modules, Flyway, Quiz engine',
        'EventHub — DDD, PayOS Webhook, QR Ticket, iText PDF, Brevo',
        'E-Commerce API — Spring Data JPA, JWT, Swagger',
      ],
      pages: [
        {
          label: 'EdTech',
          heading: 'LearningHub LMS',
          body: 'Hệ thống LMS đại học gồm 8 domain module tách biệt, quiz tính giờ, cảnh báo cấm thi >20% và Flyway PostgreSQL.',
        },
        {
          label: 'Ticketing',
          heading: 'EventHub (DDD)',
          body: 'Quản lý & bán vé sự kiện theo DDD, PayOS VietQR Webhook, sinh vé QR Code, xuất PDF iText và gửi mail Brevo.',
        },
        {
          label: 'API',
          heading: 'E-Commerce API',
          body: 'RESTful API bán hàng với JWT auth, Spring Data JPA, MySQL, Global Exception Handling và tài liệu Swagger.',
        },
      ],
      tags: ['LearningHub', 'EventHub', 'E-Commerce', 'DDD', 'PayOS'],
      actionType: 'resume',
      coverStyle: 'mono',
    },

    // 10 — OPEN SOURCE
    {
      id: 'open-source',
      index: 9,
      title: 'GitHub',
      author: '@canhhocit',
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
        ? 'Xem toàn bộ mã nguồn, commit history và workflow triển khai tự động trên GitHub cá nhân.'
        : 'Browse source repositories, commit history, and automated GitHub Actions pipelines.',
      longDescription: isVi
        ? [
            'Toàn bộ mã nguồn học tập và các dự án cá nhân được lưu trữ và triển khai tự động tại github.com/canhhocit.',
            'Bạn cũng có thể gõ lệnh git log trong Console (Ctrl+K) để xem nhanh lịch sử cập nhật gần nhất của portfolio này.',
          ]
        : [
            'All public coursework and personal engineering repositories live at github.com/canhhocit.',
            'You can also run `git log` inside the interactive Console (Ctrl+K) to inspect recent portfolio updates.',
          ],
      bullets: ['CampusHub-Microservice', 'LMS-backend', 'be-event-mng-v3 & e-commerce'],
      pages: [
        {
          label: 'Profile',
          heading: '@canhhocit',
          body: 'https://github.com/canhhocit — Nơi lưu trữ mã nguồn Java Backend, Spring Boot và React/TypeScript.',
        },
        {
          label: 'Repos',
          heading: 'Dự án tiêu biểu',
          body: 'CampusHub-Microservice, LMS-backend, be-event-mng-v3, e-commerce và portfolio canhhocit.github.io.',
        },
      ],
      tags: ['GitHub', 'Git', 'GitHub Actions', 'Open Source'],
      githubUrl: PROFILE_DATA.github,
      actionType: 'github',
      coverStyle: 'signal',
    },

    // 11 — DIRECT MAIL / LIÊN HỆ
    {
      id: 'direct-mail',
      index: 10,
      title: isVi ? 'Liên hệ' : 'Contact',
      author: 'Email · LinkedIn',
      category: 'Connect',
      categoryLabel: cl.Connect,
      year: '2026',
      metaA: { label: 'Email', value: 'Direct' },
      metaB: { label: 'LinkedIn', value: 'Available' },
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
        ? 'Luôn sẵn sàng trao đổi về cơ hội Java Backend & Full-Stack, thảo luận kỹ thuật hoặc hợp tác dự án mới.'
        : 'Always happy to connect about Java Backend & Full-Stack roles, technical discussions, or collaborations.',
      longDescription: isVi
        ? [
            `Email trực tiếp: ${PROFILE_DATA.email}`,
            `GitHub: ${PROFILE_DATA.github}`,
            `Địa chỉ: ${PROFILE_DATA.address.vi} (SĐT được bảo vệ trong CV Builder bằng mật khẩu).`,
          ]
        : [
            `Direct email: ${PROFILE_DATA.email}`,
            `GitHub: ${PROFILE_DATA.github}`,
            `Location: ${PROFILE_DATA.address.en} (Phone number is available inside the password-protected CV Builder).`,
          ],
      bullets: [
        `Email: ${PROFILE_DATA.email}`,
        `LinkedIn: ${isVi ? 'Phạm Hữu Cảnh' : 'Pham Huu Canh'}`,
        `GitHub: ${PROFILE_DATA.github}`,
      ],
      pages: [
        {
          label: 'Email',
          heading: isVi ? 'Gửi thư nhanh' : 'Direct Email',
          body: `${PROFILE_DATA.email} — ${
            isVi
              ? 'Phản hồi sớm nhất có thể về cơ hội thực tập, việc làm và cộng tác.'
              : 'Quickest way to reach me about internships, roles, and collaborations.'
          }`,
        },
        {
          label: 'Social',
          heading: 'GitHub & LinkedIn',
          body: isVi
            ? `GitHub: github.com/canhhocit\nĐịa chỉ: ${PROFILE_DATA.address.vi}\n(SĐT chỉ mở trong CV Builder)`
            : `GitHub: github.com/canhhocit\nBase: ${PROFILE_DATA.address.en}\n(Phone available in CV Builder)`,
        },
      ],
      tags: ['Email', 'LinkedIn', 'GitHub', 'Opportunities'],
      githubUrl: PROFILE_DATA.github,
      liveUrl: PROFILE_DATA.linkedin,
      actionType: 'email',
      coverStyle: 'bars',
    },

    // 12 — DEV LAB
    {
      id: 'dev-lab',
      index: 11,
      title: 'Dev Lab',
      author: 'CLI · Game · CV',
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
        ? 'Góc công cụ tương tác: mở Console CLI, chơi game Bug Hunter hoặc mở CV Builder để xuất bản A4 1 trang.'
        : 'Interactive toolkit: open the CLI Console, play Bug Hunter Snake, or open the CV Builder for 1-page A4 print.',
      longDescription: isVi
        ? [
            'Nhấn Ctrl+K (hoặc bấm nút Console) để mở terminal gõ lệnh projects, skills, git log, game, coffee.',
            'Nhấn Resume / CV Builder để tùy chọn danh sách dự án, ngôn ngữ EN/VI, bật/tắt ảnh thẻ và ngày sinh trước khi lưu PDF.',
          ]
        : [
            'Press Ctrl+K (or click Console) to launch the interactive CLI with projects, skills, git log, game, and coffee commands.',
            'Open the CV Builder to pick projects, toggle EN/VI, photo, and date of birth before saving a clean 1-page A4 PDF.',
          ],
      bullets: [
        isVi ? 'Console tương tác (Ctrl+K)' : 'Interactive Console (Ctrl+K)',
        isVi ? 'Mini-game Bug Hunter lưu điểm cao' : 'Bug Hunter mini-game with high scores',
        isVi ? 'CV Builder 1 trang A4 đúng form PDF' : '1-page A4 CV Builder matching PDF form',
      ],
      pages: [
        {
          label: 'CLI',
          heading: 'Console (Ctrl+K)',
          body: 'Gõ help để xem lệnh: projects, skills, git log, game, coffee, sudo hire-canh.',
        },
        {
          label: 'Game',
          heading: 'Bug Hunter',
          body: 'Game rắn săn bug giải trí nhẹ nhàng, điều khiển bằng phím mũi tên / WASD hoặc D-pad trên điện thoại.',
        },
        {
          label: 'Resume',
          heading: 'CV Builder',
          body: 'Tùy chọn dự án và ngôn ngữ EN/VI trực quan, xuất bản PDF đúng 1 trang A4 không header/footer trình duyệt.',
        },
      ],
      tags: ['Console', 'Bug Hunter', 'CV Builder', 'Shortcuts'],
      actionType: 'terminal',
      coverStyle: 'orb',
    },
  ]
}
