# 백엔드 API 시스템 요구사항

## 아키텍처 개요
- **AWS SAM (Serverless Application Model)** 기반 서버리스 아키텍처
- **API Gateway + Step Functions + Bedrock** 통합 구조
- **Amazon Nova Micro v1.0** AI 모델을 활용한 질의응답 시스템

## 백엔드 기능 요구사항

### 1. API Gateway 엔드포인트
- **엔드포인트**: `POST /`
- **용도**: 사용자 요청을 받아 AI 모델로 전달하고 요약 응답 반환
- **CORS 설정**: 모든 오리진, 헤더, 메소드 허용
- **요청 형식**:
```json
{
  "ask": "사용자 요청 텍스트",
  "partnerName": "파트너사명",
  "reservationNo": "예약번호"
}
```
- **응답 형식**:
```json
{
  "summary": "AI 모델 요약 응답",
  "error": "오류 정보 (있는 경우)"
}
```

### 2. Step Functions 워크플로우
- **타입**: EXPRESS (동기 실행)
- **상태**: Generate Summary (단일 상태)
- **AI 모델 호출**: Amazon Bedrock Nova Micro v1.0
- **입력 파라미터**:
  - `max_new_tokens`: 1000 (최대 토큰 수)
  - `messages`: 사용자 요청, 파트너사명, 예약번호 포함 컨텍스트

### 3. AI 모델 통합
- **모델**: `amazon.nova-micro-v1:0`
- **리전**: us-east-1
- **추론 설정**: 최대 1000 토큰 생성
- **메시지 형식**: 사용자 역할 기반 대화 구조

## 기술 요구사항

### 1. AWS 서비스 구성
```yaml
- API Gateway (Regional 엔드포인트)
- Step Functions (Express 워크플로우)
- Amazon Bedrock (Nova Micro 모델)
- CloudWatch Logs (로깅)
- IAM Roles (권한 관리)
- X-Ray (분산 추적)
```

### 2. 보안 및 권한
- **API Gateway → Step Functions**: 동기 실행 권한
- **Step Functions → Bedrock**: 모델 호출 권한
- **CloudWatch Logs**: 로그 생성 및 관리 권한
- **X-Ray**: 추적 데이터 쓰기 권한

### 3. 모니터링 및 로깅
- **CloudWatch Logs**: 모든 실행 데이터 포함
- **X-Ray 추적**: API Gateway 및 Step Functions 추적 활성화
- **로그 레벨**: ALL (모든 로그 수집)

## 프론트엔드 연동 요구사항

### 1. API 호출 구조
```typescript
// 요청 형식
POST https://{api-id}.execute-api.{region}.amazonaws.com/Prod/
Content-Type: application/json

{
  "ask": "사용자 요청 텍스트",
  "partnerName": "파트너사명",
  "reservationNo": "예약번호"
}

// 응답 형식
{
  "summary": "AI 요약 응답",
  "error": null | "오류 메시지"
}
```

### 2. 프론트엔드 통합 지점
- **고객 문의 처리**: 복잡한 요청에 대한 AI 요약 지원
- **NOL 시스템 보완**: 파트너사별 맞춤 처리 가이드
- **협력사 지원**: 예약번호 기반 상황 요약 및 의사결정 보조

### 3. 오류 처리
- **네트워크 오류**: 연결 실패 시 재시도 로직
- **AI 모델 오류**: Bedrock 서비스 장애 대응
- **타임아웃**: 긴 응답 시간에 대한 사용자 피드백

## 성능 요구사항

### 1. 응답 시간
- **목표**: 5초 이내 응답
- **최대**: 30초 타임아웃
- **모니터링**: CloudWatch 메트릭으로 성능 추적

### 2. 동시성
- **Express Step Functions**: 높은 동시 실행 지원
- **API Gateway**: 기본 제한 내에서 동시 요청 처리
- **Bedrock**: 모델별 동시성 제한 고려

### 3. 비용 최적화
- **Express 워크플로우**: Standard 대비 비용 효율적
- **Nova Micro**: 경량 모델로 비용 절약
- **로그 보존**: 적절한 보존 기간 설정

## 배포 및 운영

### 1. SAM 배포
```bash
sam build
sam deploy --guided
```

### 2. 환경 관리
- **개발/스테이징/프로덕션** 환경 분리
- **파라미터 스토어**: 환경별 설정 관리
- **버전 관리**: API 버전 및 롤백 전략

### 3. 모니터링 대시보드
- **API Gateway 메트릭**: 요청 수, 오류율, 지연시간
- **Step Functions 메트릭**: 실행 성공률, 실행 시간
- **Bedrock 메트릭**: 모델 호출 횟수, 토큰 사용량

## 확장 가능성

### 1. 다중 모델 지원
- **Claude, GPT 등**: 다양한 AI 모델 선택 옵션
- **모델 라우팅**: 질문 유형별 최적 모델 선택
- **A/B 테스트**: 모델 성능 비교

### 2. 고급 기능
- **대화 컨텍스트**: 이전 대화 기록 유지
- **개인화**: 사용자별 맞춤 응답
- **다국어**: 언어별 모델 지원

### 3. 통합 확장
- **데이터베이스**: 질문/답변 이력 저장
- **캐싱**: 자주 묻는 질문 캐시
- **분석**: 사용 패턴 및 만족도 분석

## 구현 체크리스트

### 필수 구현 사항
- [ ] API Gateway 엔드포인트 설정
- [ ] Step Functions 워크플로우 구성
- [ ] Bedrock 모델 권한 설정
- [ ] CORS 정책 적용
- [ ] 오류 응답 템플릿 구성

### 모니터링 설정
- [ ] CloudWatch Logs 그룹 생성
- [ ] X-Ray 추적 활성화
- [ ] 알람 및 대시보드 구성
- [ ] 성능 메트릭 수집

### 보안 검증
- [ ] IAM 역할 최소 권한 원칙 적용
- [ ] API 엔드포인트 보안 검토
- [ ] 로그 데이터 민감정보 마스킹
- [ ] 네트워크 보안 그룹 설정

### 테스트 및 검증
- [ ] 단위 테스트 작성
- [ ] 통합 테스트 수행
- [ ] 부하 테스트 실행
- [ ] 장애 복구 테스트
