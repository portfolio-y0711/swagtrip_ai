# 프론트엔드 요구사항

## 메시지 그루핑 UI 개선

### 요구사항 배경
- 현재 메시지들이 개별적으로 표시되어 관련성을 파악하기 어려움
- 한번에 같이 표시되는 메시지들을 시각적으로 그룹화하여 가독성 향상 필요
- 사용자가 메시지 흐름을 더 쉽게 이해할 수 있도록 UI 개선

### 기능 요구사항

#### 1. 메시지 자동 그루핑
- **그루핑 기준**: 메시지 내용과 타입에 따른 자동 분류
- **그룹 타입**:
  - `greeting`: 인사말 및 초기 안내
  - `menu-options`: 메뉴 선택 옵션들
  - `confirmation`: 접수 확인 및 처리 안내
  - `processing`: 시스템 처리 중 메시지들
  - `request`: 요청 및 질문 메시지들

#### 2. 시각적 그루핑 표시
- **컨테이너 구조**: 관련 메시지들을 하나의 시각적 컨테이너로 묶음
- **테마별 색상**: 각 메시지 타입별 고유 색상 및 아이콘
- **그라디언트 헤더**: 메시지 그룹 유형을 나타내는 그라디언트 헤더
- **메타 정보**: 그룹 타입, 메시지 개수 등 부가 정보 표시

#### 3. 사용자 경험 개선
- **애니메이션**: 메시지 그룹 등장 시 부드러운 애니메이션
- **타이핑 인디케이터**: 현재 입력 중인 메시지 시각적 표시
- **로딩 상태**: 대기 중일 때 플레이스홀더 및 스피너 표시
- **호버 효과**: 마우스 오버 시 상호작용 피드백

### 기술 요구사항

#### 1. CSS-in-JS 라이브러리 적용
- **라이브러리**: styled-components 사용
- **동적 스타일링**: props 기반 테마 변경
- **애니메이션**: keyframes를 이용한 부드러운 효과

#### 2. 컴포넌트 구조
```
GroupedMessages (공통)
├── MessageGroupContainer (그룹 컨테이너)
├── GroupHeader (헤더 + 아이콘)
├── GroupContent (메시지 내용)
└── GroupMeta (메타 정보)

적용 컴포넌트:
├── CustomerMessagesGrouped
├── NOLSystemGrouped
└── PartnerMessagesGrouped
```

#### 3. 타입 안전성
- **TypeScript**: 모든 컴포넌트 및 유틸리티 타입 정의
- **인터페이스**: MessageGroup, GroupedMessage 등 명확한 타입 구조
- **타입 가드**: 메시지 타입 검증 로직

### 구현 세부사항

#### 1. 메시지 그루핑 로직
```typescript
class MessageGrouper {
  static groupMessages(messages: string[]): MessageGroup[]
  private static detectGroupType(message: string): MessageGroup['type']
}
```

#### 2. 스타일 테마 시스템
```typescript
const getGroupTheme = (type: MessageGroup['type']) => ({
  background: 'linear-gradient(...)',
  border: '#color',
  icon: '🎯'
})
```

#### 3. 애니메이션 효과
- **fadeInUp**: 그룹 등장 애니메이션
- **pulse**: 타이핑 중 깜빡임
- **hover**: 마우스 오버 상승 효과

### 성능 요구사항
- **빌드 크기**: 기존 대비 10% 이내 증가
- **렌더링**: 60fps 부드러운 애니메이션
- **메모리**: 메시지 그룹 캐싱으로 재계산 최소화

### 호환성 요구사항
- **브라우저**: 모던 브라우저 (Chrome 80+, Firefox 75+, Safari 13+)
- **반응형**: 모바일 및 데스크톱 환경 지원
- **접근성**: 스크린 리더 호환성 고려

### 검증 기준
- ✅ TypeScript 컴파일 오류 없음
- ✅ ESLint 규칙 준수
- ✅ 기존 기능 100% 유지
- ✅ 시각적 그루핑 정상 동작
- ✅ 애니메이션 부드러운 실행

### 향후 확장 가능성
- **다국어 지원**: 메시지 그룹 제목 다국어화
- **커스터마이징**: 사용자 정의 테마 색상
- **그룹 접기/펼치기**: 긴 메시지 그룹 토글 기능
- **검색 기능**: 그룹 내 메시지 검색
- **내보내기**: 메시지 그룹 단위 내보내기

## 백엔드 연동 요구사항

### API 통합
- **엔드포인트**: AWS API Gateway 연동
- **AI 지원**: Amazon Bedrock Nova Micro 모델 활용
- **오류 처리**: 네트워크 및 서비스 오류 대응

### 통합 지점
- **고객 문의**: 복잡한 질문 AI 지원
- **NOL 시스템**: 자동화 보완
- **협력사 지원**: 의사결정 보조

### API 호출 구조
```typescript
interface AIRequest {
  ask: string
  partnerName: string
  reservationNo: string
}

interface AIResponse {
  summary: string
  error?: string
}
```
