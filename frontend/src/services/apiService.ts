interface AIRequest {
  ask: string
  partnerName: string
  reservationNo: string
}

interface AIResponse {
  summary: string
  error?: string
}

export class ApiService {
  private static readonly API_ENDPOINT = 'https://echz0qhjyg.execute-api.us-east-1.amazonaws.com/Prod/'

  static async generatePartnerMessage(request: AIRequest): Promise<string> {
    try {
      const response = await fetch(this.API_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request)
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: AIResponse = await response.json()
      
      if (data.error) {
        throw new Error(data.error)
      }

      // JSON 문자열에서 실제 메시지 추출 (따옴표 제거)
      return data.summary.replace(/^"|"$/g, '').replace(/\\n/g, '\n')
    } catch (error) {
      console.error('API call failed:', error)
      return `API 호출 중 오류가 발생했습니다: ${error instanceof Error ? error.message : '알 수 없는 오류'}`
    }
  }
}
