# 프로젝트 요구사항

## 백엔드 API 시스템 (AWS Serverless)

### 아키텍처 개요
- **AWS SAM (Serverless Application Model)** 기반 서버리스 아키텍처
- **API Gateway + Step Functions + Bedrock** 통합 구조
- **Amazon Nova Micro v1.0** AI 모델을 활용한 질의응답 시스템

### 백엔드 기능 요구사항

#### 1. API Gateway 엔드포인트
- **엔드포인트**: `POST /`
- **용도**: 사용자 질문을 받아 AI 모델로 전달하고 응답 반환
- **CORS 설정**: 모든 오리진, 헤더, 메소드 허용
- **응답 형식**:
```json
{
  "answer": "AI 모델 응답 텍스트",
  "error": "오류 정보 (있는 경우)"
}
```

#### 2. Step Functions 워크플로우
- **타입**: EXPRESS (동기 실행)
- **상태**: Generate Answer (단일 상태)
- **AI 모델 호출**: Amazon Bedrock Nova Micro v1.0
- **입력 파라미터**:
  - `max_new_tokens`: 1000 (최대 토큰 수)
  - `messages`: 사용자 질문 배열

#### 3. AI 모델 통합
- **모델**: `amazon.nova-micro-v1:0`
- **리전**: us-east-1
- **추론 설정**: 최대 1000 토큰 생성
- **메시지 형식**: 사용자 역할 기반 대화 구조

### 기술 요구사항

#### 1. AWS 서비스 구성
```yaml
- API Gateway (Regional 엔드포인트)
- Step Functions (Express 워크플로우)
- Amazon Bedrock (Nova Micro 모델)
- CloudWatch Logs (로깅)
- IAM Roles (권한 관리)
- X-Ray (분산 추적)
```

#### 2. 보안 및 권한
- **API Gateway → Step Functions**: 동기 실행 권한
- **Step Functions → Bedrock**: 모델 호출 권한
- **CloudWatch Logs**: 로그 생성 및 관리 권한
- **X-Ray**: 추적 데이터 쓰기 권한

#### 3. 모니터링 및 로깅
- **CloudWatch Logs**: 모든 실행 데이터 포함
- **X-Ray 추적**: API Gateway 및 Step Functions 추적 활성화
- **로그 레벨**: ALL (모든 로그 수집)

### 프론트엔드 연동 요구사항

#### 1. API 호출 구조
```typescript
// 요청 형식
POST https://{api-id}.execute-api.{region}.amazonaws.com/Prod/
Content-Type: application/json

{
  "ask": "사용자 질문 텍스트"
}

// 응답 형식
{
  "answer": "AI 응답",
  "error": null | "오류 메시지"
}
```

#### 2. 프론트엔드 통합 지점
- **고객 문의 처리**: 복잡한 질문에 대한 AI 지원
- **NOL 시스템 보완**: 자동화되지 않은 케이스 처리
- **협력사 지원**: 의사결정 보조 정보 제공

#### 3. 오류 처리
- **네트워크 오류**: 연결 실패 시 재시도 로직
- **AI 모델 오류**: Bedrock 서비스 장애 대응
- **타임아웃**: 긴 응답 시간에 대한 사용자 피드백

### 성능 요구사항

#### 1. 응답 시간
- **목표**: 5초 이내 응답
- **최대**: 30초 타임아웃
- **모니터링**: CloudWatch 메트릭으로 성능 추적

#### 2. 동시성
- **Express Step Functions**: 높은 동시 실행 지원
- **API Gateway**: 기본 제한 내에서 동시 요청 처리
- **Bedrock**: 모델별 동시성 제한 고려

#### 3. 비용 최적화
- **Express 워크플로우**: Standard 대비 비용 효율적
- **Nova Micro**: 경량 모델로 비용 절약
- **로그 보존**: 적절한 보존 기간 설정

### 배포 및 운영

#### 1. SAM 배포
```bash
sam build
sam deploy --guided
```

#### 2. 환경 관리
- **개발/스테이징/프로덕션** 환경 분리
- **파라미터 스토어**: 환경별 설정 관리
- **버전 관리**: API 버전 및 롤백 전략

#### 3. 모니터링 대시보드
- **API Gateway 메트릭**: 요청 수, 오류율, 지연시간
- **Step Functions 메트릭**: 실행 성공률, 실행 시간
- **Bedrock 메트릭**: 모델 호출 횟수, 토큰 사용량

### 확장 가능성

#### 1. 다중 모델 지원
- **Claude, GPT 등**: 다양한 AI 모델 선택 옵션
- **모델 라우팅**: 질문 유형별 최적 모델 선택
- **A/B 테스트**: 모델 성능 비교

#### 2. 고급 기능
- **대화 컨텍스트**: 이전 대화 기록 유지
- **개인화**: 사용자별 맞춤 응답
- **다국어**: 언어별 모델 지원

#### 3. 통합 확장
- **데이터베이스**: 질문/답변 이력 저장
- **캐싱**: 자주 묻는 질문 캐시
- **분석**: 사용 패턴 및 만족도 분석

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
