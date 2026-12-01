import type { Metadata } from "next"
import { DocumentNav } from "../document-nav"
import { PrintButton } from "../print-button"

export const metadata: Metadata = { title: "석사 전공소개서 연구형 - 장호진" }

const document = (
  <main className="page">
    <DocumentNav active="/masters" actions={<PrintButton label="석사 전공소개서" />} />

    <div className="cover">
      <section className="hero">
        <div className="hero-content">
          <p className="document-label">Research Profile</p>
          <h1>석사 전공소개서</h1>
          <p className="hero-subtitle">장 호 진</p>
          <div className="profile-meta">
            <div className="profile-meta-item">
              <span className="profile-meta-label">학위</span>
              <strong className="profile-meta-value">수원대학교 일반대학원 환경공학과 석사</strong>
            </div>
            <div className="profile-meta-item">
              <span className="profile-meta-label">세부전공</span>
              <strong className="profile-meta-value">생물학적 하수처리</strong>
            </div>
          </div>
          <p className="hero-summary">생물학적 하수처리를 전공하며 생물반응조 운영, 수질분석, 하수처리 모델링과 데이터 분석을 연계한 하수처리 공정 진단·개선 연구를 수행했습니다.</p>
          <p className="hero-summary">학위논문에서는 하수처리 시뮬레이션 결과를 바탕으로 제거율 기반 자가진단 알고리즘을 설계하고 웹 애플리케이션으로 구현했습니다.<br />부분질산화·Anammox 반응조
            운영, KOLAS 수질분석과 미생물 유전체 분석 등 다양한 연구과제를 통해 수질분석부터 공정 해석, 데이터 분석 역량을 쌓았습니다.</p>
          <div className="tag-row">
            <span className="tag">하수처리 모델링</span>
            <span className="tag">생물반응조 운영</span>
            <span className="tag">수질오염분석</span>
            <span className="tag">미생물 유전체분석</span>
            <span className="tag">통계분석·시각화</span>
          </div>
        </div>
        <img className="profile-photo" src="/profile.jpg" alt="장호진 증명사진" />
      </section>
    </div>

    <section className="section">
      <div className="section-head">
        <div>
          <span className="section-kicker">Thesis</span>
          <h2 className="section-title">학위논문</h2>
        </div>
        <p className="section-note">하수처리 공정이상 진단툴</p>
      </div>
      <div className="thesis-layout">
        <div className="thesis-title">
          <span>Master's Thesis</span>
          <h3><span className="thesis-highlight">지능형 하수처리장</span> 구축을 위한<br />제거율 기반 <span className="thesis-highlight">하수처리
              자가진단</span><br />웹 애플리케이션에 관한 연구</h3>
          <p>하수처리시설 에너지 절감과 공정 안정화를 위한<br />제거율 기반 자가진단 애플리케이션</p>
        </div>
        <ul className="thesis-points">
          <li>하수처리 시뮬레이터를 활용하여 BOD, SS, T-N, T-P, DO, MLSS 등 주요 수질 항목의 처리능 악화 상황을 가정하고, DO 조절, 슬러지 인발량, 내부·외부반송량 조절 등 운전인자별 조치사항 도출 및 유효성 검증</li>
          <li>Python을 활용해 진단 결과와 대응 절차를 Flowchart 형태로 시각화하여 운영자가 직관적으로 이해할 수 있도록 구성</li>
          <li>사용자가 공정 운영 데이터를 입력하면 데이터베이스에 저장되고, 자가진단 알고리즘을 통해 분석 결과와 조치사항이 웹페이지에 자동 제공되도록 설계</li>
          <li>비정상 상태의 원인 파악과 대응 의사결정 지원, 송풍량·펌프 사용 등 운전조건 최적화를 통한 에너지 절감 및 공정 안정성 향상 기대</li>
        </ul>
      </div>
    </section>

    <section className="section">
      <div className="section-head">
        <div>
          <span className="section-kicker">CORE COMPETENCIES</span>
          <h2 className="section-title">핵심역량</h2>
        </div>
        <p className="section-note">운영 · 실험 · 모델링 · 분석</p>
      </div>
      <div className="method-grid">
        <article className="method-card">
          <h3>반응조 운영</h3>
          <p>부분질산화, Anammox 등 하수처리 생물반응조 반응조 운영 및 최적 운전조건 도출</p>
        </article>
        <article className="method-card">
          <h3>수질분석</h3>
          <p>BOD, CODmn, TSS, TOC, T-N, T-P 등 수질분석 및 KOLAS 인증 정도관리 수행</p>
        </article>
        <article className="method-card">
          <h3>하수처리 모델링</h3>
          <p>Active Sludge Models 기반 하수처리시설 모델링 및 시뮬레이션 수행</p>
        </article>
        <article className="method-card">
          <h3>데이터 분석</h3>
          <p>R, Python을 이용한 상관분석, 회귀분석, 데이터 시각화 수행</p>
        </article>
      </div>
    </section>

    <section className="section">
      <div className="section-head">
        <div>
          <span className="section-kicker">Projects</span>
          <h2 className="section-title">주요 수행과제</h2>
        </div>
        <p className="section-note">석사 과정 참여 연구과제</p>
      </div>
      <div className="research-flow">
        <article className="flow-item">
          <div>
            <div className="flow-heading">
              <h3>가상 물리시스템 기반 지능형 도시 수자원 통합관리 기술개발</h3>
              <span className="flow-caption">하수처리 모델링</span>
            </div>
            <p>수처리 시뮬레이션 활용방안 검토, 모델 작성, 발표자료 및 보고서 작성, 과제 행정업무 수행</p>
          </div>
        </article>
        <article className="flow-item">
          <div>
            <div className="flow-heading">
              <h3>Mainstream 아질산화 공정 성능 및 전주기 평가</h3>
              <span className="flow-caption">하수처리 반응조</span>
            </div>
            <p>부분질산화 Lab-scale 반응조 운영, Pilot plant 현장실험 및 운영 보조 수행</p>
          </div>
        </article>
        <article className="flow-item">
          <div>
            <div className="flow-heading">
              <h3>가축분뇨 실태조사 및 정책 개선 연구</h3>
              <span className="flow-caption">수질분석</span>
            </div>
            <p>하천, 토양, 지하수 현장 샘플링과 실험분석, R 기반 다중상관 분석, 오염부하량 산정 참여</p>
          </div>
        </article>
        <article className="flow-item">
          <div>
            <div className="flow-heading">
              <h3>Cell Image 기반 미세조류 지능형 온라인 측정 기술 개발</h3>
              <span className="flow-caption">미세조류</span>
            </div>
            <p>미세조류 계대배양과 하천 샘플 조류 카운팅 수행</p>
          </div>
        </article>
        <article className="flow-item">
          <div>
            <div className="flow-heading">
              <h3>6hr Level 유전체 센싱 기반 선도적 대응 소화조 운영 시스템 개발</h3>
              <span className="flow-caption">혐기성 소화조</span>
            </div>
            <p>혐기성 소화조 샘플링, 시료 전처리, 유전체 분석 보조 수행</p>
          </div>
        </article>
      </div>
    </section>

    <section className="section">
      <div className="section-head">
        <div>
          <span className="section-kicker">Experience</span>
          <h2 className="section-title">경험사항</h2>
        </div>
        {/* <p className="section-note">현장 샘플부터 분석 자동화까지</p> */}
      </div>
      <div className="experience-grid">
        <article className="experience-item">
          <h3>하수처리 생물반응조 운영</h3>
          <p>Lab-scale, Pilot plant 부분질산화 SBR 생물반응조 운영</p>
        </article>
        <article className="experience-item">
          <h3>KOLAS 인증 정도관리 실험</h3>
          <p>BOD, CODmn, TSS, TOC 항목에 대한 정도관리 실험 및 문서 작성</p>
        </article>
        <article className="experience-item">
          <h3>Anammox 반응조 설계·배양</h3>
          <p>Lab-scale 반응조 설계, 합성폐수 제조, Anammox 배양 수행</p>
        </article>
        <article className="experience-item">
          <h3>산업폐수 상관성 분석</h3>
          <p>청주·진주 산업단지 67개소 산업폐수 CODmn, TOC 분석 및 업종별 상관성 분석</p>
        </article>
        <article className="experience-item">
          <h3>SARS-CoV-2 하수 기반 감시</h3>
          <p>하수처리장과 하수관로 내 시료를 대상으로 qPCR 기반 유전체 분석 및 거동 평가</p>
        </article>

        <article className="experience-item">
          <h3>실험실 안전관리</h3>
          <p>3년간 시약과 실험기기에 대한 실험실 안전관리 수행</p>
        </article>
      </div>
    </section>

    <section className="section">
      <div className="section-head">
        <div>
          <span className="section-kicker">Outputs</span>
          <h2 className="section-title">학회발표 및 논문</h2>
        </div>
        <p className="section-note">발표 4건 · 논문 1건</p>
      </div>
      <div className="publication-list">
        <article className="publication">
          <div className="publication-year">2020</div>
          <div>
            <h3>대한환경공학회 포스터 발표</h3>
            <p>활성탄 흡착탑에서의 과불화합물 거동, 우수논문상 수상. 낙동강 수계 정수장 과불화합물 거동과 입상활성탄 재질별 처리 특성 비교</p>
          </div>
        </article>
        <article className="publication">
          <div className="publication-year">2021</div>
          <div>
            <h3>상하수도학회 특별세션 발표자료 작성</h3>
            <p>CPS 연계를 위한 정수 및 하수처리장 시뮬레이터 개발. 정상운영 여부 분석, KPI 산정, 의사결정 시나리오 작성, 운영비 절감 방안 제시</p>
          </div>
        </article>
        <article className="publication">
          <div className="publication-year">2022</div>
          <div>
            <h3>한국방재학회 특별세션 발표자료 작성</h3>
            <p>AHP 기법을 통한 정수 및 하수처리시설 영향인자별 중요도 평가. CPS 기반 의사결정 활용방안 설문조사 및 정량화</p>
          </div>
        </article>
        <article className="publication">
          <div className="publication-year">2022</div>
          <div>
            <h3>한국방재학회 구두 발표</h3>
            <p>하수처리장 내 SARS-CoV-2 검출방안 및 거동 평가. 하수관로와 하수처리시설 공정수별 바이러스 농도 측정</p>
          </div>
        </article>
        <article className="publication">
          <div className="publication-year">2022</div>
          <div>
            <h3>한국방재학회논문집 22권 6호</h3>
            <p>지능형 하수처리시설 구축을 위한 하수처리 자가진단 웹 애플리케이션 연구, 417~424쪽, 3저자</p>
          </div>
        </article>
      </div>
    </section>

    <footer className="footer">
      <p>본 문서는 2026년 7월 기준으로 작성되었습니다.</p>
      <p>장호진 | 제조업 환경관리 | 연락처: 010-4915-1747 | 이메일: wkdghwls0623@gmail.com</p>
    </footer>
  </main>
)

export default function MastersPage() {
  return (
    <>
      <link rel="stylesheet" href="/styles/masters.css" precedence="default" />
      {document}
    </>
  )
}
