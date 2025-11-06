# App.jsx 리팩토링 계획

## 현재 상태 분석

현재 App.jsx는 5개의 논리적 컴포넌트가 하나의 파일에 하드코딩되어 있습니다:
1. 고객 안내 멘트 (Customer Messages)
2. 고객 메뉴 (Customer Menu)  
3. NOL 시스템 (NOL System)
4. 협력사 안내 멘트 (Partner Messages)
5. 협력사 메뉴 (Partner Menu)

## 리팩토링 목표

- 각 논리적 컴포넌트를 독립적인 모듈로 분리
- 이벤트 기반 상태 관리로 컴포넌트 간 통신 개선
- 코드 가독성 및 유지보수성 향상
- 재사용 가능한 컴포넌트 구조 구축

## 단계별 리팩토링 계획

### Step 1: 공통 훅 및 유틸리티 분리
- [x] `hooks/useTypingEffect.js` - 타이핑 애니메이션 로직 분리
- [x] `hooks/useHighlight.js` - 패널 하이라이트 로직 분리
- [x] `utils/constants.js` - 하드코딩된 메시지 및 메뉴 데이터 분리

### Step 2: 개별 컴포넌트 분리
- [x] `components/CustomerMessages.jsx` - 고객 안내 멘트 컴포넌트
- [x] `components/CustomerMenu.jsx` - 고객 메뉴 컴포넌트
- [x] `components/NOLSystem.jsx` - NOL 시스템 컴포넌트
- [x] `components/PartnerMessages.jsx` - 협력사 안내 멘트 컴포넌트
- [x] `components/PartnerMenu.jsx` - 협력사 메뉴 컴포넌트

### Step 3: 상태 관리 개선
- [x] `context/AppContext.tsx` - 전역 상태 관리 컨텍스트 생성
- [x] `reducers/appReducer.ts` - 상태 변경 로직을 리듀서로 분리
- [x] 이벤트 기반 상태 업데이트 구조 구현

### Step 4: 컴포넌트별 세부 구현

#### CustomerMessages 컴포넌트
- [ ] 메시지 배열을 props로 받기
- [ ] 타이핑 효과 훅 적용
- [ ] 스크롤 자동 이동 기능 포함

#### CustomerMenu 컴포넌트  
- [ ] 메뉴 상태 및 breadcrumb 관리
- [ ] 입력 폼 (change-input) 상태 처리
- [ ] 메뉴 클릭 이벤트 핸들러 분리

#### NOLSystem 컴포넌트
- [ ] NOL 메시지 표시 로직
- [ ] 타이핑 효과 및 순차 처리

#### PartnerMessages 컴포넌트
- [ ] 협력사 메시지 표시
- [ ] NOL 완료 후 자동 시작 로직

#### PartnerMenu 컴포넌트
- [ ] 협력사 응답 메뉴 처리
- [ ] 승인/거부 로직 구현

### Step 5: 이벤트 시스템 구현
- [x] `events/eventTypes.ts` - 이벤트 타입 정의
- [x] `events/eventEmitter.ts` - 커스텀 이벤트 시스템
- [x] 컴포넌트 간 이벤트 기반 통신 구현

### Step 6: App.jsx 리팩토링
- [x] 기존 하드코딩된 로직 제거
- [x] 컴포넌트 조합으로 UI 구성
- [x] 이벤트 리스너 및 전역 상태 관리만 유지

### Step 7: 스타일 및 레이아웃 개선
- [ ] 컴포넌트별 CSS 모듈 분리
- [ ] 공통 스타일 변수 정의
- [ ] 반응형 레이아웃 개선

### Step 8: 테스트 및 최적화
- [ ] 각 컴포넌트별 단위 테스트 작성
- [ ] 성능 최적화 (React.memo, useMemo 적용)
- [ ] 접근성 개선

## 예상 파일 구조

```
src/
├── components/
│   ├── CustomerMessages.jsx
│   ├── CustomerMenu.jsx
│   ├── NOLSystem.jsx
│   ├── PartnerMessages.jsx
│   └── PartnerMenu.jsx
├── hooks/
│   ├── useTypingEffect.js
│   └── useHighlight.js
├── context/
│   └── AppContext.js
├── reducers/
│   └── appReducer.js
├── events/
│   ├── eventTypes.js
│   └── eventEmitter.js
├── utils/
│   └── constants.js
├── styles/
│   └── components/
└── App.jsx
```

## 주요 개선 사항

1. **모듈화**: 각 기능별로 독립적인 컴포넌트 분리
2. **이벤트 기반**: 하드코딩된 순차 처리를 이벤트 기반으로 변경
3. **재사용성**: 공통 로직을 훅으로 분리하여 재사용 가능
4. **유지보수성**: 각 컴포넌트의 책임 분리로 유지보수 용이
5. **확장성**: 새로운 컴포넌트 추가 시 기존 코드 영향 최소화
