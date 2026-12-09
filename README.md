# home — 도파민 마을

`https://hiyena0502-dotcom.github.io/home/` (GitHub Pages, `main` 브랜치 루트)

도트·스듀 감성의 작은 마을 게임입니다. 밭에 씨앗을 심어 수확하고, 연못에서 낚시하고,
가챠로 가구를 뽑아 방을 꾸미고, 주민 5명과 대화·선물로 친해지면서 도감을 채웁니다. 의뢰 게시판에서 하루 세 번 수확물을 전달하고 성장 수첩의 보상도 받습니다.

## 파일

| 파일 | 내용 |
| --- | --- |
| `index.html` | 사이트 전체. CSS·JS·SVG 픽셀아트가 한 파일에 들어 있습니다(외부 의존은 Galmuri11·Press Start 2P 웹폰트뿐). |
| `old.html` | 이전 버전 대시보드 사이트(마을·지갑·인벤토리·농장·가게 등). `site.css`·`design.css`·`core.js`·`village.js`·`apps.js`를 그대로 사용합니다. |

`index.html` 안의 코드 구역:

1. 픽셀 스프라이트 엔진 (`PIX` 팔레트, `pix()` 문자 그리드 → SVG, `ART`)
2. 게임 데이터 (`SEASONS`, `CROPS`, `FISH`, `FURN`, `RESIDENTS`)
3. 상태·저장 (`KEY`, `loadAll()`, `addGold()`, `addXp()`)
4. 화면 그리기 도우미 (`buildScene()` 마을 배경, `plotSVG()`, `renderPlots()`, `renderVillagers()`)
5. 모달·탭 (`openModal()`, `setTab()`)
6. 밭·낚시 (`seedSheet()`, `plant()`, `waterAll()`, `harvest()`, `nextDay()`, `startFish()`)
7. 가챠·상점·방 (`doGacha()`, `buyFurn()`, `placeAt()`)
8. 주민 (`talk()`, `give()`, `checkHeartReward()`)
9. 패널 그리기 (`homeHTML()`, `roomHTML()`, `gachaHTML()`, `resHTML()`, `codexHTML()`)
10. 이벤트 (`data-act` 위임 클릭)
11. 시작 (초기 렌더 + 주민 산책/잡담 타이머)

## localStorage 키 (모두 `dv.` 접두사)

| 키 | 값 |
| --- | --- |
| `dv.gold`, `dv.xp`, `dv.lv`, `dv.day`, `dv.season` | 숫자 (시작 120 G, Lv.1, 1일차, season 3=겨울) |
| `dv.plot.0` ~ `dv.plot.3` | 밭 한 칸 JSON `{c:'cropId', s:1~4, w:true}` (s 4 = 수확 가능) |
| `dv.bag.{cropId}` | 수확해 모아 둔 작물 개수(주민 선물용) |
| `dv.inv.{furnId}` | 가방에 있는 가구 개수 |
| `dv.room.0` ~ `dv.room.11` | 4×3 방 칸에 놓인 가구 id |
| `dv.cx.crop.{id}`, `dv.cx.fish.{id}`, `dv.cx.furn.{id}` | 도감 등록 시 `'1'` |
| `dv.aff.{residentId}` | JSON `{h:0~5, talk:절대일, gift:절대일, g3, g5, last:'마지막 대사'}` |
| `dv.stat` | JSON `{day:'계절-일', g:오늘 번 골드}` |
| `dv.year` | 겨울 28일 → 봄 1일에 증가하는 연도 인덱스(기본 0). 일일 행동과 의뢰의 날짜가 해마다 겹치지 않습니다. |
| `dv.orders` | `{day:절대일, list:[{crop, resident, qty, done}]}`. 게임 내 하루 3건, 생성 후 당일에는 레벨이 올라도 바뀌지 않습니다. |
| `dv.milestones` | 성장 수첩의 수령 완료 ID → `true` 맵. 기존 도감·방 배치·호감도도 달성에 반영합니다. |
| `dv.picks` | 최근 가챠 결과 id 배열(최대 8개) |

## 데이터 추가하는 곳

- **작물**: `CROPS`에 항목 추가 + `CROP_ORDER`에 id 추가. `ART`에 같은 이름의 16×16 문자 그리드 스프라이트를 넣으면 밭·씨앗 시트·도감에 자동으로 나옵니다. (`seed` 가격, `sell`, `lv` 해금 레벨, `days`는 표시용)
- **물고기**: `FISH`(등가치 `value`, 확률 가중치 `w`, 등급 `rar`) + `FISH_ORDER`. `FISH_PAL`에 색을 추가하세요. 같은 ID의 `ART`가 있으면 종별 실루엣을 사용하고, 없으면 `ART.crucian`을 사용합니다.
- **가구**: `FURN`(이름·등급 `normal|rare|legend`·가격·`art`) + `FURN_ORDER` + `ART`. 가챠 확률은 `rollRar()`, 가격·중복 환급은 `RAR_REFUND`, 뽑기 가격은 `GACHA_COST`(50 G).
- **주민**: `RESIDENTS`에 `{id, name, sp, art, fav:[작물 id], gift3:'♥3 선물 가구 id', say:[[첫인사들],[친해졌을 때],[가장 친할 때]], favSay, okSay}`를 추가하고 `ROAM`에 산책 범위(x0,x1,y0,y1 — 192×128 좌표)를 넣으세요.
- **마을 배경**: `buildScene()`, 계절 색은 `SEASON_TINT`, 밭 4칸 위치는 `PLOT_POS`.
- **탭 추가**: `nav.tabs`에 버튼(`data-tab="이름"`), `.panel` 안에 `<div class="pane" id="pane-이름">`, 그리고 `renderPanel()`에 분기를 추가합니다.
- **레벨**: `needXp(lv)` = `lv * 80`. 작물 해금은 `CROPS[].lv`.

## 참고

- 예전 대시보드 버전의 저장 데이터는 `dopamine.home.v1` 키를 쓰므로 이 게임(`dv.*`)과 섞이지 않습니다.
- 모든 저장은 사용자의 브라우저(localStorage)에만 남고 서버로 보내지 않습니다.

## 확장 콘텐츠

- 작물 10종: 순무·당근·딸기·호박·해바라기·별열매 + 토마토·옥수수·블루베리·라벤더.
- 연못 수집 10종: 기존 6종 + 줄무늬 농어·수염메기·비단잉어·별빛해파리. 신규 종은 각기 다른 16×16 실루엣과 팔레트를 사용합니다.
- 가구 20종: 기존 14종 + 도자기 찻주전자·책 세 권·작은 수족관·손때 묻은 작업대·달빛 괘종시계·별이불 침대.
- 주민 5명: 모모·유자·밤이 + 수달 나루·다람쥐 다람. 새 주민도 취향 작물, 친밀도 3단계 대사, ♥3 가구 선물을 가집니다.
- 의뢰 탭: 그날 해금된 작물 중 3건을 생성합니다. 수확물 1~2개를 전달하면 판매가 합계의 40%(반올림) + 15 G와 15 EXP를 받습니다. 수확할 때 지급되는 기본 골드는 그대로입니다.
- 성장 수첩: 수확·낚시·가구 수집·방 꾸미기·주민 친밀도에 따라 8개 목표를 달성하고 각각 한 번씩 보상을 받습니다.
- 마을 시설: 오두막 → 내 방, 숲속 상점 → 가챠·상점, 게시판 → 의뢰. 키보드 초점과 클릭을 지원합니다.
- 기존 `dv.*` ID와 `old.html`은 유지합니다. 가챠 비용 50 G와 전설 8%·레어 30%·노멀 62%도 유지합니다.
