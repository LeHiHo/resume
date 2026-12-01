import type { Metadata } from "next"
import { DocumentNav } from "../document-nav"
import { PrintButton } from "../print-button"

export const metadata: Metadata = { title: "경력기술서 - 장호진" }

const document = (
  <main className="page">
    <DocumentNav active="/career" actions={<PrintButton label="경력기술서" />} />

    <div className="top-bar">
      <span className="badge">수질 1종·대기 2종 전자제품 제조업 환경기술인👷🏻‍♂️</span>
    </div>

    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <div className="hero-info-row">
            <div className="hero-info">
              <p className="resume-title">경력기술서</p>
              <h1>장 호 진</h1>
              <div className="headline">환경 인허가와 방지시설 운영을 연계하는 현장형 환경기술인</div>
              <div className="subheadline">남, 1995년생(31세)</div>
              <div className="subheadline">거주지 : 인천광역시 연수구 송도동</div>
            </div>

            <figure className="profile-photo">
              <img src="/profile.jpg" alt="장호진 증명사진" />
            </figure>
          </div>

          <div className="hero-tags">
            <span className="hero-tag">통합환경허가 사후관리</span>
            <span className="hero-tag">유해화학물질 법정관리</span>
            <span className="hero-tag">환경 인허가·변경관리</span>
            <span className="hero-tag">폐수·대기방지시설 운영개선</span>
            <span className="hero-tag">환경관련 주요지표 모니터링</span>
          </div>
        </div>
      </div>
    </section>

    <div className="layout">
      <div className="main">
        <div className="profile-grid">
          <div className="profile-main">

            <section className="card intro">
              <h2 className="section-title">소개</h2>

              <p>
                수질 1종·대기 2종 전자제품 제조업에서 환경관리 업무를 수행하며
                통합환경, 유해화학물질, 폐기물·부산물, 환경 연간 보고 및 관계기관 점검 대응 실무를 경험했습니다.
                IEPS, SEMS 운영자료를 와 배출·방지시설 현황을 관리하고,
                생산설비 및 환경시설 변경사항을 환경법규와 연결하여 인허가 검토자료와 현장 증빙자료로 구체화했습니다.
              </p>

              <p>
                유해화학물질 관리 업무에서는 취급물질·취급량과 저장·사용시설 현황을 관리하고, 설치·정기·수시검사 및 변경신고에 필요한 자료와 현장 증빙을 준비했으며, 화학사고 발생 시 현장
                대응과 관계기관 후속조치를 지원했습니다. 또한 신규 공정약품 도입 시 MSDS를 기반으로 화학물질 규제 대상 여부, 신규 오염물질 발생 가능성, 기존 허가사항 및 방지시설에 미치는 영향을
                사전에 검토했습니다.
              </p>

              <p>
                14,000톤 규모 폐수처리시설과 22개소 대기방지시설의 운영 데이터를 관리하며 약품 사용량 절감 등 환경시설 운영 효율화도 수행했습니다.
                현장의 설비·공정 변경사항을 파악하고, 환경 인허가와 배출·방지시설에 미치는 영향을 사전에 검토할 수 있다는 점이 저의 강점입니다.
              </p>
            </section>

            <section className="card">
              <h2 className="section-title">학력</h2>

              <div className="education-grid">
                <article className="education-card">
                  <span className="education-label">학사</span>
                  <h3>수원대학교 환경에너지공학과</h3>
                  <p>2014.03 ~ 2020.02 · 졸업 · 학점 3.68/4.5</p>
                </article>

                <article className="education-card">
                  <span className="education-label">석사</span>
                  <h3>수원대학교 일반대학원 환경공학과</h3>
                  <p>2020.03 ~ 2022.02 · 졸업 · 학점 4.15/4.5</p>
                  <p>세부전공 : 생물학적 하수처리</p>
                </article>
              </div>

              <div className="thesis-box">
                <strong>석사 논문</strong>
                <h3>
                  지능형 하수처리장 구축을 위한 제거율 기반
                  하수처리 자가진단 웹 애플리케이션에 관한 연구
                </h3>
                <ul>
                  <li>
                    하수처리 공정 이상상황을 진단하고 운전조건별 대응방안을 제시하는
                    웹 애플리케이션 개발
                  </li>
                  <li>
                    수질 데이터 분석, 공정 모델링 및 환경 데이터를 구조화하는 역량 확보
                  </li>
                </ul>
              </div>
            </section>
          </div>

          <div className="profile-side">
            <section className="card">
              <h2 className="section-title">자격 / 어학</h2>

              <div className="keyword-box">
                <span className="keyword-chip">
                  수질환경기사
                  <small>2019.05</small>
                </span>

                <span className="keyword-chip">
                  대기환경기사
                  <small>2022.06</small>
                </span>

                <span className="keyword-chip">
                  정보처리기사
                  <small>2022.11</small>
                </span>

                <span className="keyword-chip">
                  산업안전기사
                  <small>2025.06</small>
                </span>

                <span className="keyword-chip">
                  OPIc IH
                  <small>2026.03</small>
                </span>
                <span className="keyword-chip">위험물산업기사<br />필기합격<small>2025.09</small></span>
                <span className="keyword-chip">온실가스관리기사<br />필기합격<small>2026.09</small></span>
              </div>
            </section>
          </div>
        </div>

        <section className="card">
          <h2 className="section-title">주요 성과</h2>

          <div className="metric-grid">
            <article className="metric-card">
              <div className="metric-value">통합환경 관리</div>
              <div className="metric-title">🌳 변경허가 및 사후관리 </div>
              <div className="metric-desc">
                IEPS 기록 및 보존 · 변경허가 보완 대응 · 사후관리
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-value">유해화학물질 관리</div>
              <div className="metric-title">⚛️ 정기·수시·설치검사 대응</div>
              <div className="metric-desc">
                검사자료 작성 및 현장 보완사항 관리
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-value">1.5억 원↓</div>
              <div className="metric-title">🏭 환경시설 운영 효율화</div>
              <div className="metric-desc">
                아민계 폐수 분리배출 정상화로 유화소다 사용량 감축(58.2%↓)
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-value">5,000만 원↓</div>
              <div className="metric-title">♻️ 폐기물 처리방법 변경</div>
              <div className="metric-desc">
                재활용 전환을 통한 연간 처리비 50% 절감
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-value">5건</div>
              <div className="metric-title">🧪 신규 공정약품 사전검토</div>
              <div className="metric-desc">
                법규 대상 여부 및 환경시설 영향 검토
              </div>
            </article>

            <article className="metric-card">
              <div className="metric-value">3건</div>
              <div className="metric-title">🚒 화학사고 현장 대응</div>
              <div className="metric-desc">
                초기 방재 및 관계기관 후속조치 지원
              </div>
            </article>

          </div>
        </section>

        <section className="card">
          <h2 className="section-title">경력</h2>

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-dot"></div>

              <div className="career-card">
                <div className="career-head">
                  <div>
                    <h3>인터플렉스</h3>
                    <p>안전환경팀 / 환경관리 / 책임</p>
                  </div>

                  <span className="period">2024.09 ~ 재직 중</span>
                </div>

                <ul>
                  <li>
                    통합환경허가시스템 기록 및 보존, 배출·방지시설 운영기록 및
                    허가조건 이행자료 관리
                  </li>
                  <li>
                    생산설비·환경시설 변경 시 인허가 검토에 필요한 설비현황,
                    가동정보, 오염물질 및 배출자료 작성·취합
                  </li>
                  <li>
                    유해화학물질 취급시설 법정검사 대응 및 변경신고 검토자료
                    작성 지원
                  </li>
                  <li>
                    신규 공정약품 도입 시 화학물질 규제 대상 여부, 신규 오염물질
                    및 폐수처리 영향 사전검토
                  </li>
                  <li>
                    환경청·지자체 정기·수시 점검 대응, 연간 보고 수행 및
                    수검자료 준비
                  </li>
                  <li>
                    폐기물 신규·변경 인허가 자료 작성, 올바로시스템 운영 및
                    지정·일반폐기물 배출관리
                  </li>
                  <li>
                    폐수처리시설 및 대기방지시설 운영상태 점검, 환경설비
                    유지보수와 협력업체 관리
                  </li>
                  <li>
                    온실가스 명세서·산정계획서, 에너지사용량 신고,
                    환경정보공개 및 ESG 평가자료 작성
                  </li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="career-card">
                <div className="career-head">
                  <div>
                    <h3>헥코리아</h3>
                    <p>수자원환경사업부 / 수자원 설계 / 사원</p>
                  </div>
                  <span className="period">2024.02 ~ 2024.09 · 8개월</span>
                </div>
                <ul>
                  <li>설계도서·도면 검토</li>
                  <li>설계자료 작성(CAD,GIS)</li>
                  <li>강우, 홍수 모델링 및 시뮬레이션 수행(SWMM)</li>
                </ul>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-dot"></div>

              <div className="career-card">
                <div className="career-head">
                  <div>
                    <h3>한국수자원공사</h3>
                    <p>물순환물환경R&amp;D실증센터 / 연구보조 / 인턴</p>
                  </div>

                  <span className="period">2023.03 ~ 2023.07 · 5개월</span>
                </div>

                <ul>
                  <li>RO 기반 폐수·하수 재이용 기술 연구 지원</li>
                  <li>수처리시설 온실가스 배출량 산정</li>
                  <li>재이용수 사용처별 유해성평가 자료 조사</li>
                </ul>
              </div>
            </article>
          </div>
        </section>

        <section className="card">
          <h2 className="section-title">수행 업무</h2>

          <div className="project-list">

            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>🌳 통합환경허가 변경관리 및 사후관리</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  통합환경 운영자료 관리 및 변경 인허가 검토자료 작성·취합
                </p>
              </div>

              <div className="project-row">
                <div className="label">수행내용</div>
                <ul>
                  <li>
                    IEPS, SEMS 배출시설 가동시간, 자가측정, 약품·연료 사용량 등 월별 운영자료 관리
                  </li>
                  <li>
                    생산·환경시설 변경 시 설비현황, 가동조건 및 오염물질 배출정보 확인
                  </li>
                  <li>
                    변경 인허가 검토 및 관계기관 대응을 위한 기초·보완자료 작성
                  </li>
                  <li>
                    허가사항과 현장 운영조건의 일치 여부 및 기록·보존
                  </li>
                  <li>
                    Excel·Python으로 환경설비 97개소의 IEPS 기록·보존 자료 작성·입력 자동화
                  </li>
                </ul>
              </div>
            </article>

            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>⚛️ 유해화학물질 관리 및 관계기관 대응</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  유해화학물질 취급시설의 설치·정기·수시검사 대응 및 화학사고 후속조치
                </p>
              </div>

              <div className="project-row">
                <div className="label">수행내용</div>
                <ul>
                  <li>
                    설치·정기·수시검사에 필요한 도면, 설비명세, 점검기록 및 현장 증빙자료 작성
                  </li>
                  <li>
                    취급물질·취급량·저장·사용시설 현황 및 허가사항 확인
                  </li>
                  <li>
                    검사자료와 실제 현장시설의 일치 여부 점검
                  </li>
                  <li>
                    정기검사 보완사항 52건, 수시검사 보완사항 11건 정리 및 개선조치
                  </li>
                  <li>
                    검사기관 및 관계기관 요청자료 작성과 보완 대응
                  </li>
                  <li>
                    과산화수소 누출 등 화학사고 발생 시 작업자 대피, 방재작업 및 관계기관 후속조치 지원
                  </li>
                </ul>
              </div>
            </article>

            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>🏭 환경시설 운영 효율화</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  설계용량 14,000톤 규모 폐수처리시설 및
                  22개소 대기방지시설 운영상태와 환경 데이터를 관리
                </p>
              </div>

              <div className="project-row">
                <div className="label">수행내용</div>
                <ul>
                  <li>펌프·브로워·탈수기의 이상 원인을 점검하고, 자체 수리·외주 보수 범위와 견적 검토</li>
                  <li>고소·밀폐·화기 작업허가서와 위험성평가를 작성하고 보수공사 현장 안전관리 수행</li>
                  <li>사업장 CODMn·Cu 분석 정도관리 및 담당자 교육</li>
                </ul>
              </div>

              <div className="project-row">
                <div className="label">업무성과</div>
                <ul>
                  <li>
                    배관·밸브를 현장 점검해 아민계 폐수가 일반폐수로 유입되는 경로를 확인하고,
                    관련 부서와 협의해 분리배출 정상화
                  </li>
                  <li>
                    개선 전후 각 15개월간 유화소다 사용량 461.66톤에서 193.01톤으로 58.2% 감축
                    (사용량 감소분의 비용 환산액 약 1.5억 원)
                  </li>

                  <li>
                    수질·대기·온실가스 주요 지표의 DB와 일일보고 체계를 구축하고,
                    수질·약품·설비 가동정보를 시각화해 환경시설 이상징후 감시
                  </li>
                </ul>
              </div>
            </article>

            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>♻️ 폐기물 인허가 및 올바로 시스템 운영</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  폐기물 처리업체 변경 검토, 인허가 자료 작성,
                  올바로시스템 및 배출·보관 프로세스 관리
                </p>
              </div>

              <div className="project-row">
                <div className="label">업무성과</div>
                <ul>
                  <li>
                    일반폐기물 처리방식을 소각에서 재활용으로 변경하여
                    연간 약 5,000만 원 절감
                  </li>
                  <li>공정 부산물 발굴·매각 개선으로 월평균 매각액 3.6억 원에서 5.4억 원으로 증가</li>
                  <li>
                    처리업체 허가범위와 처리방법을 확인하고
                    변경 인허가 및 시스템 정보 반영
                  </li>
                  <li>
                    지정·일반폐기물 보관상태, 배출기록 및
                    인계서 관리체계 운영
                  </li>
                  <li>
                    올바로 API를 연동해 폐기물 인계서 자동 생성, 등록 상태 확인, 미처리 알림 구현
                  </li>
                </ul>
              </div>
            </article>

            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>🧪 신규 공정약품 환경법규 및 처리영향 사전검토</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  신규 공정약품 도입 전 화학물질 규제 대상 여부와
                  배출시설·방지시설 영향을 검토
                </p>
              </div>

              <div className="project-row">
                <div className="label">수행내용</div>
                <ul>
                  <li>
                    MSDS의 CAS No., 구성성분, 함량 및 유해성 정보 확인
                  </li>
                  <li>
                    유해화학물질 및 사고대비물질 해당 여부 검토
                  </li>
                  <li>
                    신규 수질·대기오염물질 발생 가능성과 기존 허가사항
                    영향 검토
                  </li>
                  <li>
                    폐수처리 가능 여부와 생물학적·화학적 처리공정 영향,
                    분리배출 필요성 검토
                  </li>
                  <li>
                    생산부서와 약품 도입 전 배출 및 관리조건 협의
                  </li>
                </ul>
              </div>
            </article>

            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>📝 환경 연간 보고 및 점검 대응</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  수질·대기·폐기물 관련 연간 보고와
                  환경청·지자체 지도점검 대응자료 작성
                </p>
              </div>

              <div className="project-row">
                <div className="label">수행내용</div>
                <ul>
                  <li>특정수질유해물질 배출량 및 전국오염원 조사</li>
                  <li>폐수 위탁처리 실적 보고 및 수질·대기 확정배출량 산정</li>
                  <li>수질오염물질 확정배출량 산정</li>
                  <li>자가측정 결과와 배출·방지시설 운영기록 관리</li>
                  <li>
                    환경청·지자체 점검 시 허가자료, 운영일지 및 현장 증빙자료 준비
                  </li>
                </ul>
              </div>
            </article>





            <article className="project-card">
              <div className="project-top">
                <div>
                  <h3>📊 기타 환경성과 및 공시 관리</h3>
                </div>
              </div>

              <div className="project-row">
                <div className="label">주요역할</div>
                <p>
                  온실가스 배출권거래제, 에너지사용량 신고,
                  ESG 평가 및 환경정보공개 대응
                </p>
              </div>

              <div className="project-row">
                <div className="label">업무성과</div>
                <ul>
                  <li>
                    온실가스 명세서·산정계획서 작성 및
                    배출권 현황·매매 관리, 잉여 배출권 매도 수익 2.7억 원
                  </li>
                  <li>
                    전년도 ESG 환경부문 평가문항과 작성 가이드를 검토하고,
                    사내 환경실적·증빙자료를 확인해 평가 답변 작성
                  </li>
                  <li>2026년 ESG 환경부문 평가문항 61개를 전수 검토하고 전년도 답변과 비교</li>
                  <li>
                    환경정보 22개 항목 신규 공시 및 회사 홈페이지에 공시용 표·그래프 직접 구현
                  </li>
                  <li>
                    ESG 환경부문 평가 2024년 C등급에서 B등급으로 상승, 2025년 B등급 유지
                  </li>
                </ul>
              </div>
            </article>

          </div>
        </section>
      </div>
    </div>

    <footer className="resume-footer">
      <p>본 경력기술서는 2026년 11월 기준으로 작성되었습니다.</p>
      <p>
        장호진 | 제조업 환경관리 |
        연락처: 010-4915-1747 |
        이메일: wkdghwls0623@gmail.com
      </p>
    </footer>
  </main>
)

export default function CareerPage() {
  return (
    <>
      <link rel="stylesheet" href="/styles/career.css" precedence="default" />
      {document}
    </>
  )
}
