#!/bin/bash

# API 엔드포인트 테스트 스크립트
API_ENDPOINT="https://echz0qhjyg.execute-api.us-east-1.amazonaws.com/Prod/"

echo "=== API 엔드포인트 테스트 ==="
echo "엔드포인트: $API_ENDPOINT"
echo ""

# 기본 테스트
echo "1. 기본 테스트 (체크인 시간 변경 요청)"
curl -X POST "$API_ENDPOINT" \
  -H "Content-Type: application/json" \
  -d '{
    "ask": "비행기 지연으로 인해 체크인 시간을 밤 10시로 변경하고 싶습니다",
    "partnerName": "제주 바다뷰 펜션",
    "reservationNo": "15771577"
  }' | jq .

echo -e "\n\n"

# 취소 요청 테스트
echo "2. 취소 요청 테스트"
curl -X POST "$API_ENDPOINT" \
  -H "Content-Type: application/json" \
  -d '{
    "ask": "급한 일이 생겨서 예약을 취소하고 싶습니다",
    "partnerName": "부산 해운대 호텔",
    "reservationNo": "20241106001"
  }' | jq .

echo -e "\n\n"

# 추가 서비스 요청 테스트
echo "3. 추가 서비스 요청 테스트"
curl -X POST "$API_ENDPOINT" \
  -H "Content-Type: application/json" \
  -d '{
    "ask": "조식 서비스를 추가로 신청하고 싶습니다. 2명분으로 부탁드립니다",
    "partnerName": "서울 강남 비즈니스 호텔",
    "reservationNo": "SEL2024110601"
  }' | jq .

echo -e "\n\n=== 테스트 완료 ==="
