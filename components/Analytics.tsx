/**
 * 방문·예약 버튼 집계 — GA4 '광화문선치과' (2026-12-03 김희동 본부장 "홈페이지에 GA4 설치, 윈에이드 계정으로").
 *
 * ★ GA 계정은 윈에이드 구글 계정 소유의 '광화문선치과' 계정이다(본부장 개인 계정 아님). 자동화 로봇 winaid-automation(편집자)·win-ga4(뷰어, 운영 앱 아침 묶음이 숫자를 받아 감)이 들어가 있다.
 * ★ 버튼 이벤트 이름은 동그라미 사이트와 같다 — btn_naver(네이버 예약)·btn_call(전화)·btn_kakao(카톡).
 *   버튼마다 손대지 않고 문서 전체에서 한 번 듣는다(새 버튼이 생겨도 링크 주소로 저절로 잡힌다).
 *   링크가 아닌 버튼은 data-ga="이벤트 이름" 을 달면 같이 센다.
 * ⚠️ /admin 은 세지 않는다(글·팝업 고치는 화면).
 * 화면에는 아무것도 그리지 않는다.
 */
import { NaverAnalytics } from '@/components/NaverAnalytics';

export const GA_ID = 'G-K2HRZCCKTE'; // 속성 properties/567032223 '광화문선치과' · 계정 accounts/418357985

const LOAD = `if(!/^\\/admin/.test(location.pathname)){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','${GA_ID}');var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);}`;

const CLICKS = `document.addEventListener('click',function(e){var t=e.target&&e.target.closest&&e.target.closest('a[href],[data-ga]');if(!t||typeof window.gtag!=='function')return;var h=t.getAttribute('href')||'';var n=t.getAttribute('data-ga')||(/booking\\.naver\\.com/.test(h)?'btn_naver':/^tel:/i.test(h)?'btn_call':/(pf|open)\\.kakao\\.com/.test(h)?'btn_kakao':'');if(n)gtag('event',n,{link_url:h||'(번호 복사)',page_path:location.pathname,transport_type:'beacon'});},true);`;

export function Analytics() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: LOAD }} />
      <script dangerouslySetInnerHTML={{ __html: CLICKS }} />
    </>
  );
}

/**
 * 네이버 애널리틱스 — 2026-12-03 오너가 준 사이트 '광화문선치과'(발급 ID e286f6f0dcad9) 공식 코드 그대로, </body> 바로 앞.
 * ⚠️ wcslog.js 를 async 로 받지 말 것 — 아래 줄이 먼저 돌아 wcs 가 없어 한 번도 안 센다(shop 10-19 에 겪음).
 * ⚠️ /admin 은 세지 않는다(GA 와 같게). 사이트 안 이동은 components/NaverAnalytics 가 센다.
 */
const NAVER_WA = 'e286f6f0dcad9';
const NAVER = `if(!/^\\/admin/.test(location.pathname)){if(!wcs_add) var wcs_add = {};wcs_add["wa"] = "${NAVER_WA}";if(window.wcs) {wcs_do();}}`;

export function NaverAnalyticsTags() {
  return (
    <>
      <script type="text/javascript" src="https://wcs.pstatic.net/wcslog.js" />
      <script type="text/javascript" dangerouslySetInnerHTML={{ __html: NAVER }} />
      <NaverAnalytics id={NAVER_WA} />
    </>
  );
}
