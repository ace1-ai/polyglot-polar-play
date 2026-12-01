# 105개 언어 × A1~C2 레슨 일괄 생성

언어당 180개(회화 60 + 단어장 60 + 문법 60), 전체 약 18,780개를 채웁니다. 레벨 기준은 `src/lib/cefr-spec.json` 한 곳에 있습니다.

1. `node scripts/generate-level-content.mjs --estimate` — 개수·대략적인 토큰량 확인
2. 한 언어로 시험: `ANTHROPIC_API_KEY=... node scripts/generate-level-content.mjs --langs ko --levels a1`
3. 결과 확인: `node scripts/validate-level-content.mjs --langs ko`
4. 전체 + 업로드: `SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node scripts/generate-level-content.mjs --upload`
   (실패분은 같은 명령을 다시 실행하면 빠진 것만 채웁니다. 중단 후 재개 가능)

앱은 `lesson_cache` 테이블을 먼저 읽으므로, 업로드가 끝난 레슨은 AI 크레딧 없이 바로 열립니다.
저자원 언어(나바호어, 톡피신 등)는 원어민 검수를 권장합니다.
