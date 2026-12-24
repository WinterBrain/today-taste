/* 화면 문의 링크·이용약관·개인정보처리방침에 쓰는 값. 사업자 등록 전이라 대표자·사업자번호는 두지 않는다(2026-12-07). */
window.SITE = {
  name: '모인데이',
  region: '대구',
  contactUrl: 'https://ig.me/m/daegu_moin_day',  // 문의: 인스타그램 @daegu_moin_day DM 창으로 바로 이동
  contactLabel: '인스타그램 DM',
  csHours: '평일 11:00–18:00 (점심 13:00–14:00)',
  business: { company: '모인데이' },
  // 개인정보처리방침 "개인정보 보호책임자" (개인정보 보호법 제31조). 소규모 사업자는 대표자가 맡아도 됩니다.
  privacyOfficer: { name: '모인데이 운영자', title: '운영자' },
  // 개인정보 처리 위탁: 서버를 빌려 쓰는 호스팅 업체 (예: 'NHN클라우드', 'Amazon Web Services(서울 리전)')
  hostingProvider: 'Oracle Cloud Infrastructure(일본 도쿄 리전)',
  // 약관·처리방침 시행일. 내용을 바꾸면 새 날짜로 고치고, 이용자에게 불리한 변경은 30일 전에 공지합니다.
  policyEffectiveDate: '2026-10-01',
  privacyEffectiveDate: '2026-12-24',
};
