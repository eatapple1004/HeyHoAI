# 도피아 공식 홈페이지 (로컬 검토본)

정적 HTML. 빌드 도구 없이 Node 만으로 만든다. 결과물은 `public/company/`.

## 실행

```bash
node scripts/company-site/build.mjs                 # content.mjs → public/company/*.html (+ 미디어·참조 검사)
cd public/company && python3 -m http.server 8090    # http://localhost:8090/
node scripts/company-site/verify.mjs [스크린샷폴더]  # 실제 Chrome으로 PC·모바일 검사
```

## 디자인 버전

같은 `content.mjs` 로 두 벌을 만든다. 비교 페이지 = `versions.html`

| 버전 | 주소 | 스타일 |
|---|---|---|
| V1 브라이트 포트폴리오 | `/company/` | `assets/css/site.css` |
| V2 다크 프리미엄 (재노바 아너스 참고) | `/company/v2/` | `site.css` + `assets/css/theme-jaenova.css` |

## 고치는 곳

| 고칠 것 | 파일 |
|---|---|
| 문구·프로젝트·서비스·연락처·공개 링크 | `scripts/company-site/content.mjs` (한 곳) |
| 디자인 | `public/company/assets/css/site.css` |
| 메뉴·영상 자동재생 | `public/company/assets/js/site.js` |
| 이미지·영상 | `public/company/assets/media/<프로젝트>/` |

- `links.demo` / `links.live` 를 `null` 에서 주소로 바꾸면 버튼이 생긴다 (예: 아틀리에하우스 → "3D 공간 둘러보기").
- 프로젝트에 `detail` 을 넣으면 `p/<slug>.html` 상세 페이지가 생긴다. `null` 이면 짧은 사례로만 나온다.
- `public/company/*.html` 은 빌드가 덮어쓰므로 직접 고치지 않는다.

## 미디어 출처

| 파일 | 출처 |
|---|---|
| `jaenova/*` | `public/jaenova/` 화면을 로컬에서 캡처 |
| `atelier/*` | `Project_List/house-walkthrough` 데모를 로컬에서 캡처·녹화, `dollhouse.jpg` = `house3d-소개서/src/court_doll.jpg` |
| `uri/*` | `~/Downloads/풍무구겐하임_디자인시안_소개서.pdf` 에서 꺼낸 시안 이미지·평면도 (방 번호 위치 = content.mjs `floorPlans[].rooms[].x/y`) |
| `inu/*` | `Project_List/인천대동문회/album-sample` 화면 캡처 (AI 가상 인물) |
