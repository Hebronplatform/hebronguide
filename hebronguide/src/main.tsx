import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import './styles/index.css'

/* ─────────────────────────────────────────
   ⓪ 배포 버전 체크 — 근본적 캐시 해결
   매 배포마다 /ver.txt 타임스탬프가 바뀜
   이전 버전과 다르면 → SW 해제 + 캐시 전체 삭제 + 강제 리로드
   Chrome·Safari·PWA 모든 환경에서 작동
───────────────────────────────────────── */
(async function checkDeployVersion() {
  try {
    const res = await fetch('/ver.txt', { cache: 'no-store' });
    if (!res.ok) return;
    const newVer = (await res.text()).trim();
    const storedVer = localStorage.getItem('hg_deploy_ver');
    if (storedVer === newVer) return; // 같은 버전 → 그대로
    // 새 버전 감지 → SW 등록 해제 + 캐시 전체 삭제
    if ('serviceWorker' in navigator) {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r => r.unregister()));
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
    localStorage.setItem('hg_deploy_ver', newVer);
    window.location.reload();
  } catch (_) { /* 오프라인 등 오류 시 조용히 무시 */ }
})();

/* ─────────────────────────────────────────
   ① React 실행 전 즉시 SW 업데이트 감지
   앱이 크래시되어도 실행됨 — 구버전 캐시 탈출의 핵심
───────────────────────────────────────── */
if ('serviceWorker' in navigator) {
  let _refreshing = false;

  // 새 SW가 컨트롤을 가져오는 순간 즉시 reload — React 상태와 무관
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (_refreshing) return;
    _refreshing = true;
    window.location.reload();
  });

  // 페이지 로드 즉시 업데이트 확인 + 대기 중 SW 즉시 활성화
  navigator.serviceWorker.getRegistration().then(reg => {
    if (!reg) return;
    // 이미 대기 중인 새 SW → 즉시 활성화
    if (reg.waiting) {
      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    // 최신 sw.js 확인 요청
    reg.update().catch(() => {});
    // 새 SW가 설치되면 즉시 활성화
    reg.addEventListener('updatefound', () => {
      const w = reg.installing;
      if (!w) return;
      w.addEventListener('statechange', () => {
        if (w.state === 'installed') {
          w.postMessage({ type: 'SKIP_WAITING' });
        }
      });
    });
  }).catch(() => {});
}

/* ─────────────────────────────────────────
   PWA 자동 업데이트 시스템 (React 레이어)
   환대 패턴 D-2 (자기 속도 존중) + 강요 없는 부드러운 알림
───────────────────────────────────────── */

// Safari 감지 (호환성 분기에만 사용)
const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

function usePWAAutoUpdate() {
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    if (!('serviceWorker' in navigator)) return;

    let refreshing = false;

    // 새 SW가 컨트롤을 가져가면 → 즉시 새로고침
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    const initSW = async () => {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (!reg) return;

        // 이미 대기 중인 SW → 모든 브라우저에서 사용자에게 배너 표시
        // (자동 reload는 사용자 흐름을 끊음 — 환대 패턴 D-2 자기 속도 존중)
        if (reg.waiting) setUpdateReady(true);

        // 새 SW 설치 감지
        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;

          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              setUpdateReady(true);
            }
          });
        });

        // 1분마다 업데이트 확인
        const checkInterval = setInterval(() => {
          reg.update().catch(() => {});
        }, 60 * 1000);

        return () => clearInterval(checkInterval);
      } catch (_) {}
    };

    initSW();

    // 탭 포커스 시 업데이트 확인
    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        navigator.serviceWorker.getRegistration()
          .then(reg => reg?.update())
          .catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('focus', onVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('focus', onVisibilityChange);
    };
  }, []);

  return {
    updateReady,
    activateUpdate: async () => {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg?.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      // Safari fallback — controllerchange 불안정
      setTimeout(() => window.location.reload(), isSafari ? 500 : 300);
    },
    dismiss: () => setUpdateReady(false),
  };
}

/* ─── 업데이트 알림 배너 — 환대 어조, 사용자 자기 속도 ─── */
function UpdateBanner() {
  const { updateReady, activateUpdate, dismiss } = usePWAAutoUpdate();
  const [busy, setBusy] = useState(false);

  if (!updateReady) return null;

  const onApply = async () => {
    setBusy(true);
    await activateUpdate();
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="jg"
      style={{
        position: 'fixed',
        bottom: 'calc(84px + env(safe-area-inset-bottom, 0px))',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        boxSizing: 'border-box',
        width: 'min(calc(100vw - 32px), 420px)',
        minHeight: 0,
        padding: 18,
        background: '#FFFFFF',
        border: '2px solid #12302F',
        borderRadius: 12,
      }}
    >
      <p style={{ fontWeight: 800, fontSize: 18, lineHeight: '26px' }}>새 안내가 있어요</p>
      <p style={{ marginTop: 2, fontSize: 17, lineHeight: '26px' }}>한 번 새로 열면 바로 보여요.</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
        <button type="button" className="btn bl" onClick={onApply} disabled={busy}>
          {busy ? '여는 중' : '새로 열기'}
        </button>
        <button type="button" className="btn" onClick={dismiss}>나중에</button>
      </div>
    </div>
  );
}

/* ─── 수동 리프레시 헬퍼 (더보기 시트에서 호출) ─── */
// HebronGuide.tsx의 더보기 시트 "🔄 최신 정보" 버튼이 사용
;(window as any).__hebronRefreshNow = async () => {
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        await reg.update().catch(() => {});
        if (reg.waiting) reg.waiting.postMessage({ type: 'SKIP_WAITING' });
      }
    }
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map(k => caches.delete(k)));
    }
  } catch (_) {}
  setTimeout(() => window.location.reload(), 300);
};

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
    <UpdateBanner />
  </React.StrictMode>
)
