// Vercel은 서버에 파일을 저장할 수 없어서, 교육신청 접수와 관리자 페이지는 Railway 사이트에서만 처리한다.
// VERCEL 환경변수는 Vercel이 자동으로 넣어 준다. 다른 곳에서는 빈 문자열(= 이 서버에서 직접 처리).
export const APPLY_ORIGIN = process.env.VERCEL ? "https://simulationcenter-production.up.railway.app" : "";
