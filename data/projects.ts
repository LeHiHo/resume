export type ProjectImage = { src: string; width: number; height: number; alt: string }

export type Project = {
  slug: string
  title: string
  summary: string
  description: string
  introduction: string
  serviceUrl?: string
  cover: Omit<ProjectImage, "alt">
  keywords: readonly string[]
  implementation: readonly { title: string; text: string }[]
  stack: readonly string[]
  galleryNote?: string
  features: readonly { title: string; text: string; image: ProjectImage; linkLabel: string }[]
}

export const projects: readonly Project[] = [
  {
    slug: "hazchem-db",
    title: "HazChem DB",
    summary: "MSDS 성분 추출 및 유해화학물질 검토 도구",
    description: "HazChem DB의 MSDS 성분 추출, 원문 근거 확인, 유해화학물질 검토 기능을 소개합니다.",
    introduction: "사업장에서 사용하는 제품의 MSDS를 첨부하면 성분과 함유량을 추출하고, K-REACH 데이터와 대조해 국내 유해화학물질 규제 해당 여부를 검토합니다. 원문 근거를 확인하고 GHS 경고표지 PDF를 만들 수 있습니다.",
    serviceUrl: "https://hazchem-db.vercel.app/",
    cover: { src: "/assets/hazchem-db/01-msds-demo.webp", width: 1440, height: 1080 },
    keywords: [
      "K-REACH 자동 동기화",
      "PDF 좌표 기반 MSDS 파싱",
      "CAS 매칭",
      "혼합물 규칙 엔진",
      "GHS 경고표지 PDF",
    ],
    implementation: [
      {
        title: "K-REACH 수집과 변경 이력",
        text: "예약 실행으로 K-REACH Excel 데이터를 매일 수집하고 행 단위로 검증합니다. SHA-256 지문으로 변경 여부를 확인해 달라진 데이터만 PostgreSQL에 반영하고, 변경 전후 값을 저장해 월별 변경 내역에 표시합니다.",
      },
      {
        title: "MSDS 파싱과 원문 추적",
        text: "PDF.js로 텍스트와 좌표를 읽어 제품 정보, 성분명, CAS 번호, 함유량을 추출합니다. 추출값을 선택하면 연결된 PDF 페이지에서 근거 위치를 강조합니다.",
      },
      {
        title: "혼합물 함유량 판별",
        text: "CAS 번호로 성분을 대조하고, 함유량 범위가 규제 기준에 걸치면 추가 확인이 필요한 항목으로 표시합니다. 결과에는 판별 당시의 데이터셋과 규칙 버전을 함께 저장합니다.",
      },
      {
        title: "GHS 경고표지 출력",
        text: "MSDS의 신호어, 그림문자, 유해·위험 문구, 예방조치 문구를 검토해 초안을 작성합니다. 브라우저에서 경고표지 PDF를 생성하고 미리 보거나 내려받을 수 있습니다.",
      },
    ],
    stack: ["Next.js 16", "TypeScript", "Neon PostgreSQL", "Drizzle", "PDF.js", "pdf-lib", "Vercel Schedules", "Vitest"],
    galleryNote: "시연 화면입니다. 판별 결과는 운영 데이터와 분리된 로컬 시연 DB에서 확인했습니다. 월별 규제 변경에는 공개 서비스 화면을 사용했습니다.",
    features: [
      {
        title: "MSDS 첨부",
        text: "보유한 MSDS PDF를 첨부해 검토를 시작합니다.",
        linkLabel: "MSDS 첨부 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/01-msds-demo.webp",
          width: 1440,
          height: 1080,
          alt: "LSE403 MSDS PDF를 선택하고 검토를 시작하는 화면",
        },
      },
      {
        title: "성분 자동 추출",
        text: "PDF에서 성분명, CAS 번호, 함유량을 추출해 표로 정리합니다.",
        linkLabel: "성분 자동 추출 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/05-msds-analysis.webp",
          width: 1440,
          height: 1080,
          alt: "추출한 성분명, CAS 번호와 함유량을 정리한 표",
        },
      },
      {
        title: "원문 근거 확인",
        text: "추출값을 선택해 MSDS의 페이지와 해당 위치를 확인합니다.",
        linkLabel: "MSDS 원문 근거 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/06-source.webp",
          width: 1440,
          height: 1080,
          alt: "성분과 함유량의 근거 위치가 강조 표시된 MSDS 원문 뷰어",
        },
      },
      {
        title: "성분 직접 입력",
        text: "CAS 번호와 함유량을 입력해 원하는 성분을 직접 검토합니다.",
        linkLabel: "성분 직접 입력 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/02-manual.webp",
          width: 1440,
          height: 1080,
          alt: "CAS 번호, 물질명, 함유량을 직접 입력하는 양식",
        },
      },
      {
        title: "판별 결과",
        text: "제품 전체의 결과와 성분별 함유량 및 판별 기준을 함께 확인합니다.",
        linkLabel: "로컬 시연 판별 결과 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/03-assessment.webp",
          width: 1440,
          height: 1080,
          alt: "로컬 시연 DB에서 제품 요약과 성분별 판별 기준을 표시한 화면",
        },
      },
      {
        title: "경고표지 초안",
        text: "MSDS에 기재된 GHS 그림문자와 유해·위험 문구를 대조해 초안을 작성합니다.",
        linkLabel: "경고표지 초안 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/07-warning-label.webp",
          width: 1440,
          height: 1080,
          alt: "GHS 그림문자와 유해·위험 문구를 검토하는 경고표지 초안 양식",
        },
      },
      {
        title: "월별 규제 변경",
        text: "K-REACH 동기화 내역에서 변경 항목과 수정 전후 문구를 확인합니다.",
        linkLabel: "월별 규제 변경 화면 크게 보기",
        image: {
          src: "/assets/hazchem-db/04-regulation.webp",
          width: 1440,
          height: 1080,
          alt: "K-REACH 변경 항목을 펼쳐 수정 전후 문구를 조회하는 화면",
        },
      },
    ],
  },
]
