# Dots 클라우드 등록 연결

클라우드 등록에는 PC, 로컬 MCP, API 키 또는 터널이 필요하지 않다. 다만 키트 ZIP을 가져오는 것만으로 ChatGPT/Dots의 클라우드 앱이
연결되거나 대화에 계정 도구가 표시되는 것은 아니다.

공개 서버 URL: `https://mcp.oddbout.com/mcp`

기존 개발 연결의 Supabase 함수 URL도 호환용으로 유지한다. 공개 심사 제출·검토·등록 상태는
서버 주소나 저장소 소스로 판단할 수 없으며, 현재 공식 목록이나 심사 도구에서 별도로 확인한다.

키트의 `plugins/ai-fighter/mcp.json`은 가져온 플러그인 안에서 원격 MCP를 실행한다
([키트 전환 안내](ODDBOUT-PLUGIN.md)). 이는 ChatGPT의 앱 연결과 별개다. 공식 안내에 따르면 원격 HTTPS MCP를 선언한 가져온 플러그인도
데스크톱 전용일 수 있으며, `.app.json` 참조만으로 그 제한이 사라지지 않는다
([플러그인 관리 안내](https://learn.chatgpt.com/docs/enterprise/plugin-management#desktop-only-plugins)).

**ChatGPT/Dots의 기본 경로**: 현재 사용자에게 이미 제공된 ODDBOUT 클라우드 앱을 대상 대화에서 선택한다.
호스트의 실제 스킬 목록에서 같은 앱의 `create-fighter`를 찾고 그 스킬이나 연결된 지원 문서를 읽는다.
native `get_profile`을 확인하고 의도한 계정이면 재사용한다. 앱 메타데이터만으로 스킬 사용을 확인하지 않는다.
매번 사용자 지정 MCP를 추가하거나 스킬을 별도로 설치하지 않는다.
이 확인은 해당 앱의 공개 배포를 뜻하지 않으며 개인 앱 링크나 ID를 공개 설치 주소로 안내하지 않는다.
별도로 검토한 creator-kit의 소스/runtime 설치는 앱 연결과 구분한다. 버전별 확인 근거는 [통합 안내](ODDBOUT-PLUGIN.md)와 [배포 안내](https://github.com/jeonghwanko/oddbout-starter/blob/main/docs/PLUGIN-DISTRIBUTION.md)를 따른다.
스킬이 실제로 빠진 것을 확인한 경우에만, 유지보수자가 지원되는 Plugin Creator 기능으로 같은 앱에 추가한다.
기존 앱 ID, OAuth 설정과 앱 정보를 유지하며 새 wrapper나 앱 ID로 바꾸지 않는다. 지원되지 않으면 한계를 보고한다.

각 단계는 따로 확인한다: 서버 배포, ZIP 공개, 앱 연결·플러그인 갱신, Dots 대화에서 선택, 도구 표시, 계정 응답.
후속 대화에서 도구가 보이지 않으면 호스트가 제공하는 플러그인·도구 탐색을 먼저 사용한다. 탐색 기능이 없거나 실패한 경우에만
같은 대화에서 연결된 공개 ODDBOUT 앱을 다시 선택하도록 안내한다. 도구 미노출을 서버·계정·작업 실패로 단정하지 않는다.
기존 제작의 진행·완료 질문은 `get_hosted_fighter`로 조회하며, 새 생성이나 생성 요청 재전송으로 연결을 시험하지 않는다.
대상 대화에서 `get_profile`이 의도한 등록 계정을 반환해야 연결이 확인된다. 빈 목록, 404, `not-found`는 플러그인 삭제·교체 또는 서버 장애를
증명하지 않는다. 확인 전까지 기존 연결·OAuth·세션·작업을 유지한다.
사이트 로그인은 별도다. 로컬 CLI 로그인을 클라우드 MCP 로그인 대용으로 사용하지 않는다.

**최초 구성 또는 유지보수 복구에만**: 기존 사용 가능한 앱이 없음을 확인하고 새 연결 구성이 필요한 경우,
지원되는 사용자 지정 MCP OAuth 경로를 사용한다. 기존 앱이 있는 사용자의 반복 설치 절차가 아니다.
ChatGPT → 플러그인 → 추가(+) → 사용자 지정 MCP 서버 추가.
이름 `ODDBOUT`, 위 서버 URL, 인증 `OAuth`를 선택한다. 클라이언트 ID/Secret은
직접 넣지 않는다. 서버가 동적 클라이언트 등록과 PKCE를 지원한다.
Google로 로그인한 뒤 표시된 계정을 확인하고 `연결 승인`을 누른다. 대상 대화의 `get_profile` 응답까지 확인한다.
같은 Dots 대화의 도구 목록에서 `get_profile`을 찾아 호출하고 의도한 계정인지 확인한다.
연결만 확인하는 절차는 생성이나 등록을 실행하지 않는다. 공개 플러그인 디렉터리 등록은 별도의 절차이며 서버·ZIP 배포와 다르다.

## 도구가 보이지 않을 때의 진단

서버의 프로토콜 메서드 `tools/list`와 대화 모델이 사용할 수 있는 도구 목록은 별개다. 호스트가 도구 검색/카탈로그를
제공하면 거기서 `get_profile`을 찾는다. 모델에 `tools/list`라는 도구가 있다고 가정하거나 새 도구 이름을 만들지 않는다.
공개 서버는 비로그인 상태에도 `get_profile`을 목록에 알리고, 실제 계정 조회 호출에서 OAuth 인증을 검사한다.
따라서 계정 도구 자체가 없다면 설치·선택·호스트 도구 노출을 먼저 확인한다. 인증 만료는 실제 호출의 오류로 구분한다.

키트나 저장소에서 서버 설정만 점검하려면 다음 명령을 쓴다. 첫 명령은 파일만 읽고, `--probe`를 붙여야 공개 서버의
초기화와 도구 목록을 읽는다. 2025년판으로 찾은 뒤 2026-07-28 클라이언트처럼 세션 없이 `server/discover`와 도구 목록을 한 번 더 읽어
`modernServer`에 적는다. 둘 중 하나라도 `discovered`가 아니면 `--probe`는 실패로 끝난다. 토큰·쿠키·로컬 로그인 파일을 사용하지 않고 계정 조회·로그인·생성·등록을 실행하지 않는다.

```sh
npm run mcp:check
npm run mcp:check -- --probe
```

`server`와 `modernServer`가 `discovered`여도 `hostPlugin`, `conversationTools`, `account`는 모두 `unverified`다. 이 결과를 Dots 연결 완료로
바꾸어 보고하지 않는다. 공개 탐색의 401도 사용자의 실제 로그인 상태를 증명하지 않는다. 현재 플러그인의 ID·범위·버전을
확인하고 해당 대화에서 native `get_profile`이 성공해야 계정 연결이 확인된다. 이전 private 링크가 없으면 현재 상세 링크를
추정하지 말고 호스트의 실제 항목이나 사용자에게 확인한다. 도구 갱신·선택에 대한 [공식 안내](https://developers.openai.com/api/docs/guides/custom-mcp-server#how-to-use)를 따른다.

Grok 연결(2026-10-27, 주소 2026-10-28·11-01): grok.com → 커넥터(`https://grok.com/connectors`) → New Connector → Custom. Cursor의 Grok Bot도 같다. 서버 URL은
우리 도메인의 **로그인 먼저 주소** `https://mcp.oddbout.com/signin`이다(`PUBLIC_SIGN_IN_RESOURCE`). 사이트의 Claude 카드가 쓰는 Supabase 주소
`https://ztfxxhtmtrvxvuxlqmgz.supabase.co/functions/v1/ai-fighter-mcp/signin`(`SIGN_IN_RESOURCE`)과 같은 서버다. 터미널 에이전트도 11-05부터 이 주소를 쓴다
([터미널·편집기 에이전트](#터미널편집기-에이전트-2026-10-29)). Grok에만 11-01에 주소를 옮긴 까닭은
[우리 도메인의 로그인 먼저 주소](#우리-도메인의-로그인-먼저-주소-2026-11-01)에 있다. Grok의 커스텀 커넥터에는
인증을 고르는 칸이 없고, 첫 요청의 답으로 로그인이 필요한지 정한다. 위 공개 주소는 공개 도구를 로그인 없이 답하므로 Grok이 계정 없이 붙어 버렸다(2026-10-28 실제 시도).
로그인 먼저 주소는 같은 서버이고 모든 요청에 401과 `WWW-Authenticate`(`…/signin/.well-known/oauth-protected-resource`)로 로그인을 먼저 요구한다.
이미 공개 주소로 설정한 경우 기존 연결을 자동 삭제하지 않는다. 사용자가 연결 수정을 요청했고 호스트가 편집을 지원하면
로그인 먼저 주소로 변경한 뒤 새 OAuth 연결과 `get_profile`을 확인한다. 편집이 안 되면 기존 상태를 보존하고 사용자에게
다음 조치를 안내한다. 연결하면 oddbout.com 동의 화면에서 Google로 로그인해 승인한다.
동의 화면(`web/cloud-connect/connect.mjs`의 `agentOf`)은 에이전트가 돌아갈 주소로 요청한 쪽을 가린다. ChatGPT(Dots)는 두 호스트 어디로든,
Grok은 `https://grok.com/connectors-oauth-exchange-code/`, Cursor의 Grok Bot(웹)은 `https://www.cursor.com/agents/mcp/oauth/callback`·
`https://www.cursor.com/bot/mcp/oauth/callback`로만 돌아간다. 데스크톱 클라이언트의 loopback·앱 스킴 주소는 받지 않는다. 화면의 문구와
"돌아가기" 링크도 그 에이전트를 따른다. xAI는 이 콜백을 문서로 내지 않아 사용자 보고에서 가져왔다. 실제 Grok 연결로 한 번 확인한다.
MCP 함수의 브라우저 Origin 허용 목록에도 `grok.com`·`www.grok.com`·`cursor.com`·`www.cursor.com`이 있다.

Claude 연결(2026-10-28, 주소 2026-10-29): claude.ai → 사용자 지정 → 커넥터(`https://claude.ai/customize/connectors`) → 커스텀 커넥터 추가. 이름 `ODDBOUT`, 서버 URL은 위 주소다.
추가한 뒤 연결을 누르고 Google로 로그인해 승인한다. 동의 화면은 Anthropic의 MCP 콜백 `https://claude.ai/api/mcp/auth_callback`·
`https://claude.com/api/mcp/auth_callback`으로만 돌아간다. Claude 웹·데스크톱·모바일과 Claude Code는 이 커넥터 하나를 함께 쓴다.
Claude Code는 이 커넥터를 쓰거나, 아래 [터미널·편집기 에이전트](#터미널편집기-에이전트-2026-10-29)처럼 직접 연결한다. 그림을 받는 도구(`prepare_fighter_registration`의 파일,
`upload_fighter_asset`)는 OpenAI 파일 호스트만 받는다. Claude에서 선수를 맡길 때의 그림은 [그림 올리기 표](#그림-올리기-표-2026-11-01)로 보낸다.
MCP 함수의 Origin 허용 목록에 `claude.ai`·`claude.com`이 있다. 2026-10-28 실제 연결로 확인했다: Claude가 이름 `Claude`, 돌아갈 주소
`https://claude.ai/api/mcp/auth_callback`으로 클라이언트를 자동 등록했다. 그때 겪은 것:

- 팀·엔터프라이즈 조직에서는 소유자만 커스텀 커넥터를 추가한다(조직 설정 → 커넥터, `https://claude.ai/admin-settings/connectors`). 구성원 화면의
  "커스텀 커넥터 추가"는 회색이다. 소유자가 추가하면 구성원은 자기 커넥터 목록에서 연결을 누른다.
- 인증은 **지금 로그인**을 고른다. 이 서버는 공개 도구를 로그인 없이 답하므로 Claude가 "로그인 없음"으로 자동 감지할 수 있다. 그대로 두면 계정이 필요한
  도구(선수 만들기·등록·내 선수)를 쓸 수 없다. 인증 방식이 잘못 선택돼도 기존 연결을 자동으로 지우지 않는다. 사용자가 연결 교체를 명시적으로 요청하면
  기존 OAuth 연결과 세션을 보존한 채 지원되는 대체 연결을 먼저 설정하고, 실제 `tools/list`와 같은 계정의 `get_profile`을 확인한 뒤에만 기존 항목을 제거한다.
- OAuth 클라이언트는 **자동으로 등록**(DCR)을 고른다. 추천으로 표시되는 "Claude의 게시된 ID"(CIMD)는 Supabase Auth가 지원하지 않는다.
  클라이언트 ID·시크릿은 비워 둔다.
- 추가할 때 "서버를 확인할 수 없습니다"가 나오면 `mcp.oddbout.com`의 Render 무료 서버가 잠들어 있던 것일 수 있다. 잠시 뒤 다시 시도한다
  (운영자 PC가 14분마다 깨운다).

사이트의 Claude 안내(2026-10-29)는 위 공개 주소 대신 로그인 먼저 주소(`SIGN_IN_RESOURCE`)를 준다. 첫 요청이 401과 `WWW-Authenticate`를 받으므로
Claude가 인증을 OAuth로 감지한다. 그래서 "로그인 없음"을 "지금 로그인"으로 바꾸는 단계가 없어진다. Grok에서 같은 주소로 실제 연결을 확인했다(2026-10-29).
Claude에서는 아직 실제로 확인하지 않았다. 게시 뒤 한 번 연결해 확인한다(게임 `8bf1ed8e7`). OAuth 클라이언트는 그대로 "자동으로 등록"을 고른다.

claude.ai에는 아직 두 주소가 나간다(2026-11-05 점검). 위 사이트 카드(게임 `kaito_web/src/platform/oddboutAgentGrants.ts`의 `AGENT_CONNECT_URLS.claude`)는
선수를 만들 수 있는 로그인 먼저 주소를 준다. Claude 안내 페이지 `cloud-plugin/claude.html`(`website/cloud-plugin/content.mjs`의 `claude`)은 디렉터리판
`https://mcp.oddbout.com/claude`를 준다. 그 페이지는 디렉터리 등록의 안내 문서(`DIRECTORY_DOCUMENTATION`)라 그 판을 설명하고, 디렉터리판은 선수를 만들지 못한다.
디렉터리에 오르기 전 커스텀 커넥터로 어느 판을 줄지는 정할 일로 남긴다. 터미널 에이전트의 주소는 아래 한 가지다.

## 터미널·편집기 에이전트 (2026-10-29)

Claude Code, Codex(CLI·앱·IDE 확장이 설정을 함께 쓴다), Gemini CLI는 자기 PC의 loopback 콜백(`http://127.0.0.1:<포트>/…`,
`http://localhost:<포트>/…`)으로 클라이언트를 동적 등록한다. Supabase Auth의 동적 등록은 http를 loopback에만 받는다(supabase/auth PR #2298).
MCP 인가 명세(2025-11-25)는 redirect를 `localhost` 또는 https로 정하고, 동의 화면에 redirect 호스트를 보이고 loopback이면 경고하라고 한다.

- 동의 화면(`web/cloud-connect/connect.mjs`의 `agentOf`)은 loopback 주소(`127.0.0.1`·`[::1]`·`localhost`, http, 아무 포트·경로)를 `local`로 받는다.
  그 밖의 127/8 주소, `0.0.0.0`, 닮은 호스트, 계정 정보가 든 주소, 앱 스킴(`cursor://`)은 받지 않는다. 앱 스킴의 예외는 아래 Claude 데스크톱 앱 하나다.
- `local` 요청은 "이 컴퓨터의 앱"으로 부른다. 클라이언트 이름은 클라이언트가 스스로 정한 값이라 믿지 않는다. 이름 옆에 돌아갈 호스트와 포트를 보이고,
  승인 버튼 위에 경고(`localWarning`)를 둔다. 오류 때 링크는 사이트의 내 에이전트(`creator.html#view=agents`)다.
- Claude 데스크톱 앱(Code 탭, 2026-11-06, 사용자 결정): 앱의 `/mcp` 연결 버튼은 `claude://claude.ai/mcp-auth-callback/sdk`로 돌아오는 로그인을 시작한다
  (Windows의 Claude 4.16336.0.0 앱 코드와 로그 `redirectScheme=custom`에서 읽었다). 동의 화면이 이 주소를 거절해서, 앱에 추가한 서버는 터미널의
  `claude mcp login`으로만 로그인할 수 있었다.
  - 이 주소 하나를 글자 그대로 받는다. 승인이 붙이는 쿼리만 허용하고, 다른 경로·호스트·포트·대소문자·`#`·`claude:claude.ai/…` 같은 표기는 받지 않는다.
    URL로 해석하면 점 세그먼트나 `//` 없는 표기가 같은 주소로 바뀌므로 문자열로 비교한다.
  - `local`로 부르고 같은 경고를 둔다. 이름 옆에는 `claude://claude.ai`처럼 스킴을 함께 보여, Claude 웹(`claude.ai`)과 헷갈리지 않게 한다.
  - 위험은 loopback과 같은 종류다. 이 PC의 다른 프로그램이 `claude:` 스킴을 가로챌 수 있지만, 코드는 앱의 PKCE 검증값 없이 쓸 수 없다.
  - Mac 앱과 다른 버전의 주소는 확인하지 않았다. 다른 주소면 이 화면이 "지원하는 연결 요청이 아닙니다"로 거절한다.
  - 게시(#347, 사이트 빌드 `339c5e6a`) 뒤 2026-11-06 Windows(Claude 4.16336.0.0)에서 앱의 연결 버튼으로 실제 로그인을 확인했다. 터미널 로그인을
    지운 뒤 `/mcp` → `oddbout` → Connect를 누르고 oddbout.com에서 승인했다(사용자 확인). Mac 앱은 확인하지 않았다.
- 서버 주소는 로그인 먼저 주소다. 공개 주소는 로그인 없이 답하므로 CLI가 인증이 필요 없다고 본다. 로그인 먼저 주소는 POST·GET·HEAD에 401을 준다.
  Gemini CLI는 연결 전에 HEAD로 묻는다.
- MCP 함수의 Origin 허용 목록은 바꾸지 않는다. 이 CLI들은 브라우저가 아니라 Origin을 보내지 않는다.

### 한 줄로 연결하기 (2026-11-05)

에이전트 대화창에 이 한 줄을 붙여 넣는다.

> Connect ODDBOUT: run `npx -y oddbout@latest connect` and follow what it prints.

npm 패키지 `oddbout`(소스 [packages/oddbout](../packages/oddbout/README.md))는 ElevenLabs의 에이전트 온보딩처럼 에이전트가 실행하는 CLI다.
stdout에 JSON 답 하나(`status`·`next`·`say`·`run`·`rules`·`verify`·`details`)를 내고, 에이전트는 그 답을 따른다.

1. 환경 변수로 호스트를 안다: Claude Code `CLAUDECODE=1`, Codex `CODEX_THREAD_ID` 등, Gemini CLI `GEMINI_CLI=1`. 모르면 답으로 묻는다(`--host`).
2. 호스트 자신의 명령으로 서버 `oddbout`을 `https://mcp.oddbout.com/signin`에 추가한다. ODDBOUT 서버가 이미 있으면 이름과 상관없이 그것을 쓴다
   (로그인 먼저 주소가 먼저, 그다음 공개 주소). 다른 서버가 이미 `oddbout` 이름을 쓰면 알리고 그대로 둔다. 있는 서버를 지우거나 고치지 않는다.
   Gemini CLI의 `mcp add`는 같은 이름을 묻지 않고 덮어쓴다(0.67 실측). 그래서 설정 파일을 읽지 못하면 추가하지 않는다.
3. 로그인은 호스트 자신의 MCP 클라이언트가 한다(동적 등록 + PKCE). CLI는 토큰을 보거나 받거나 쓰지 않는다.
   - Claude Code: `claude mcp login`은 stdin이 터미널이 아니면 시작하지 않는다. 브라우저 방식이어도 "stdin isn't a terminal"로 끝난다(2.1.283, 11-05
     재현. 0.1.0이 stdin을 닫고 실행해서 실제 PC에서 2초 만에 실패했다). 그래서 에이전트의 명령 도구처럼 터미널이 없으면 로그인을 실행하지 않는다.
     답은 남은 한 단계가 Claude Code의 `/mcp` → `oddbout` → Authenticate라고 말한다. 사람이 터미널에서 직접 실행하면(`process.stdin.isTTY`)
     `claude mcp login oddbout`에 그 터미널을 넘긴다. 출력은 stderr로 바로 가서 stdout에는 JSON 답만 남는다. 그 뒤 `claude mcp get oddbout`의 상태로
     확인한다. 로그인 먼저 주소에서 "Connected"는 로그인이 된 것이다.
   - Codex: `codex mcp add`가 곧바로 로그인한다. codex-rs는 설정을 먼저 저장하고 브라우저 콜백을 300초 기다린다. 이 방식에는 터미널 검사가 없다
     (`perform_oauth_login`; `--no-browser`만 stdin을 읽고, 터미널이 아니면 한 줄을 읽는다). `codex mcp list --json`의
     `auth_status`가 `o_auth`면 로그인된 것이다. 저장만 되고 로그인이 안 된 서버에는 `codex mcp login`만 한다.
   - Gemini CLI: CLI 로그인 명령이 없다. 다시 시작한 뒤 `/mcp auth oddbout`이다. 신뢰하지 않은 폴더에서는 사용자 서버도 꺼진다.
   - 브라우저를 기다리는 시간은 기본 110초(`--wait`)다. Claude Code 명령의 기본 제한 2분 안에 답하기 위해서다. 넘기면 같은 명령을 다시 실행하라고 답한다.
4. Codex와 Claude Code에는 `create-fighter` 스킬을 설치한다(아래 스킬). Gemini CLI에는 아직 주지 않는다.
5. 마지막 답은 ODDBOUT 도구가 있는 대화에서 `get_profile`로 계정을 확인하라고 한다. 실행 중인 세션은 새 서버를 세션을 시작할 때 읽는다.
   - Claude Code 터미널: `/mcp`에서 `oddbout`을 다시 연결하고, 목록에 없으면 `claude --continue`로 다시 연다. 스킬은 `/reload-plugins`로 읽는다.
   - Claude 데스크톱 앱(Code 탭, `CLAUDE_CODE_ENTRYPOINT=claude-desktop`): 위 방법이 통하지 않는다(Windows 실측). 이미 열린 세션은 밖에서
     추가한 서버를 종류 "other", 상태 needs_auth로만 알고, `/mcp` 창에는 목록도 연결 버튼도 없다. `/mcp reconnect oddbout`은 "Reconnect, enable,
     and disable aren't available in this session"이고 `claude --continue`도 없다(11-05).
     앱을 다시 시작할 필요는 없다. 터미널에서 로그인한 뒤 새 세션을 열자 `oddbout`이 종류 "user", 상태 connected, 도구 42개였고 `get_profile`이
     계정을 돌려줬다(11-06, 별도 확인 세션).
     앱 자신의 `/mcp` → `oddbout` → 연결(Connect)은 `claude://claude.ai/mcp-auth-callback/sdk`로 돌아온다. 동의 화면이 처음에는 이 앱 스킴을
     거절했고, #347부터 그 주소 하나를 받는다(위 Claude 데스크톱 앱). 11-06 Windows에서 그 버튼으로 끝까지 로그인됐다.
     그래서 답은 새 세션을 열고 `/mcp` → `oddbout` → Connect를 누른 뒤 브라우저에서 승인하라고 한다(브라우저가 Claude를 열지 물으면 허용).
     동의 화면이 그 로그인을 거절하면(받지 않는 주소를 쓰는 다른 OS·앱 버전) 터미널에서 `claude mcp login oddbout`으로 한 번 로그인하고 새 세션을 열라고 한다.
     새 세션은 이 대화를 이어받지 않으므로 거기서 계정 확인을 부탁하라고 한다. Mac과 다른 앱 버전은 확인하지 않았다.
   - 손으로 `--host claude`로 실행해 어느 쪽인지 모르면 `/mcp` → Authenticate(데스크톱 앱은 Connect)를 주고, 데스크톱 앱이 거절되면 터미널 로그인을 준다.
     답의 `details.surface`가 `terminal`·`desktop`·`unknown`이다.
   - Codex는 `codex resume --last`다.

`npx -y oddbout@latest check`는 아무것도 바꾸지 않고 상태만 답한다. 다시 실행해도 이미 있는 것은 그대로 둔다.
가짜 `claude`·`codex`·`gemini`로 정확한 명령과 두 번째 실행을 확인하는 테스트가 `test/oddbout-connect.test.mjs`다.

- **SSH·컨테이너**: 브라우저가 그 PC의 loopback 콜백에 닿지 않는다. VS Code 원격과 Codespaces는 `BROWSER` 도우미와 포트 전달로 닿으므로 원격으로 보지 않는다.
  원격이면 CLI는 서버만 추가한다. Codex의 `add`에는 저장할 시간만 준다. 그리고 그 PC의 터미널(`ssh -t`)에서 호스트의 `--no-browser` 로그인을 하라고 답한다
  (`claude mcp login oddbout --no-browser`, `codex mcp login oddbout --no-browser`). 브라우저가 마지막에 연 주소는 그 터미널 입력에만 붙여 넣는다.
  대화에는 붙여 넣지 않는다(AGENTS.md 하드 규칙 4). 판정이 틀리면 `--local`·`--remote`로 바꾼다.
- **Codex 샌드박스**: `CODEX_SANDBOX`·`CODEX_SANDBOX_NETWORK_DISABLED`가 있으면 아무것도 하지 않는다. `~/.codex/config.toml`을 쓰고, 스킬을 받고, 브라우저를 열어야 해서다.
  샌드박스 밖에서 다시 실행하라고 답한다.
- **claude.ai 커넥터**: Claude Code는 claude.ai 계정으로 로그인하면 claude.ai 커넥터도 불러온다. CLI는 그것을 보지 않는다. 둘 다 있으면 도구가 두 번 보일 수 있다.

손으로 할 때도 같은 이름과 주소를 쓴다.

```bash
# Claude Code: 추가한 뒤 터미널에서 로그인(브라우저가 열린다). 에이전트를 통해서는 안 된다: Claude Code 안에서 /mcp → oddbout → Authenticate
claude mcp add --transport http --scope user oddbout https://mcp.oddbout.com/signin
claude mcp login oddbout
# Codex: 추가하면 곧바로 로그인한다. 브라우저가 열리지 않았거나 끊겼으면 codex mcp login oddbout
codex mcp add oddbout --url https://mcp.oddbout.com/signin
# Gemini CLI: 추가한 뒤 Gemini CLI를 다시 시작하고 /mcp auth oddbout
gemini mcp add --transport http --scope user oddbout https://mcp.oddbout.com/signin
```

주소(2026-11-05): 터미널 에이전트는 `https://mcp.oddbout.com/signin`(`PUBLIC_SIGN_IN_RESOURCE`)을 쓴다. 10-29의 Supabase 주소는 무료 Render 서버를
거치지 않으려는 선택이었다(게임 `oddboutAgentGrants.ts`의 설명). 이제 Cloudflare Worker가 MCP 요청을 Supabase로 바로 보낸다
(`x-oddbout-gateway: cloudflare`, 11-05 실측: POST·HEAD는 401과 `WWW-Authenticate`, 두 메타데이터 위치 모두 200). 이 호스트는 루트의 보호 자원 메타데이터도 답한다
([우리 도메인의 로그인 먼저 주소](#우리-도메인의-로그인-먼저-주소-2026-11-01)). 요청 본문 한도 64 KiB는 함수 자신의 한도(`mcp/cloud.mjs`)라 주소와 상관없다.
Supabase 주소로 이미 추가한 서버는 그대로 동작하고, CLI도 그 서버를 쓴다. 예전 안내의 Codex `oddbout-mcp`(공개 주소 `/mcp`)도 CLI가 찾아서 쓴다.
사이트의 Claude·Gemini 카드 명령(게임 `AGENT_TERMINAL_COMMANDS`)은 아직 Supabase 주소다. 게임 쪽에서 맞출 일이다.

#### 스킬 (2026-11-05)

Codex의 `.agents/plugins/marketplace.json`과 Claude Code의 `.claude-plugin/marketplace.json`이 같은 `plugins/oddbout-codex`를 가리킨다. 스킬만 있고 MCP 선언은
없으므로 두 번째 연결을 만들지 않는다. 둘 다 그 두 경로만 희소 체크아웃한다.

```bash
codex plugin marketplace add https://github.com/jeonghwanko/oddbout-starter --ref main --sparse .agents/plugins --sparse plugins/oddbout-codex
codex plugin add oddbout@oddbout
claude plugin marketplace add https://github.com/jeonghwanko/oddbout-starter.git --sparse .claude-plugin plugins/oddbout-codex
claude plugin install oddbout@oddbout --scope user
```

Claude Code 2.1.283으로 브랜치에서 실측했다: 얕은 부분 클론(`--depth 1`, `blob:none`)이라 509 KB, 4~9초였다. 같은 명령을 다시 실행해도 바뀌는 것이 없었다.
`owner/repo` 형식은 SSH(`git@github.com:`)로 클론했으므로 HTTPS 주소를 쓴다. GitHub SSH 키가 없을 때 HTTPS로 돌아가는지는 확인하지 않았다.
Claude Code는 루트의 `plugin.json`에서 판 0.1.0을 읽었다. `.claude-plugin/plugin.json`은 선택 사항이다.

로그인은 같은 PC의 브라우저가 loopback 콜백에 닿아야 한다. SSH로 접속한 원격 PC·컨테이너에서는 브라우저가 그 PC의 loopback에 닿지 않는다(위 SSH·컨테이너).
사이트의 내 에이전트는 등록 이름으로 칸을 고른다: `Codex` → Codex, `Claude Code` → Claude, `Gemini CLI MCP Client` → Gemini.
이 에이전트들은 그림 파일을 [그림 올리기 표](#그림-올리기-표-2026-11-01)의 명령 한 줄로 보낸다.

oddbout.com의 계정 메뉴에서 **내 에이전트**를 열면 현재 계정의 활성 OAuth 연결 수를 볼 수 있다. 계정당 한도는 모든 에이전트를 합쳐 클라이언트 3개다.
같은 클라이언트의 재승인은 한 자리를 그대로 쓴다. 대화 연결 하나를 끊거나 에이전트에서 로그아웃해 그 에이전트의 대화 연결을 전부 해제할 수 있다.
사이트는 드로어를 연 계정의 세션으로 Supabase Auth의 `/auth/v1/user/oauth/grants`에서 활성 연결을 읽고 선택한 클라이언트의 권한을 해제한다.

연결 후 대화 입력창에서 `@ODDBOUT`을 입력하고 **플러그인 항목을 선택**한다.
일반 텍스트로 이름만 입력한 것과 실제 플러그인 선택은 다르다.
기존 도구 목록이 남아 있으면 설정 → 플러그인 → ODDBOUT → `도구 새로 고침`을 누른다.
세부 정보 → 앱에서 실제 `get_profile`, `check_creation_readiness`와 필요한 등록 도구가 보이는지 확인한다.
호스팅 생성 도구와 에이전트 도구는 아래의 서버 설정에 따라 노출되므로 과거 도구 개수를 기준으로 판단하지 않는다.
공식 갱신 안내는 새 대화에서 재확인을 권장한다. 기존 대화는 최신 플러그인을 다시 선택해
실제 도구 노출 여부를 확인하며, 목록 갱신을 위해 재로그인·권한 확대·PC 설치를 요구하지 않는다.

## 로그인 만료와 오류 안내 (2026-10-31)

Cursor의 Grok Bot이 02:21Z에 로그인 먼저 주소로 연결한 뒤 토큰을 한 번도 갱신하지 않았다. 토큰은 1시간 뒤(03:21Z) 만료됐다.
그 뒤 모든 호출(06:45·07:47·09:02·10:17Z)이 같은 만료 토큰을 보냈고, 이유 없는 401을 받았다. 봇은 사용자에게 "ODDBOUT 로그인 서버가
잠시 응답하지 않는다"고 안내하고 30분마다 재시도하는 루틴을 만들었다. 재시도로는 풀리지 않는 일이다. 근거는 운영 로그의 요청 기록이다
(토큰 iat·exp, UA, 발신 IP). 같은 시간 grok.com 커넥터(UA `Grok`)는 같은 서버에서 매시간 정상적으로 갱신했다.

**refresh token은 이미 준다.** Supabase Auth의 OAuth 서버는 코드 교환마다 refresh token을 함께 준다(`offline_access` 범위와 상관없다).
이 봇의 세션은 `offline_access`까지 받았고, 클라이언트의 `grant_types`는 `authorization_code,refresh_token`이다(운영 DB, 2026-10-31).
동적 등록 클라이언트의 기본 `grant_types`에도 `refresh_token`이 들어 있다. 서버 메타데이터도 `refresh_token` 그랜트를 알린다(supabase/auth
`internal/api/oauthserver`, 2026-10-31 확인). 로그에서 Grok Bot은 401을 받고 서버 메타데이터(`token_endpoint` 포함)를 읽었지만, 8시간 동안
어떤 토큰 주소로도 갱신 요청을 보내지 않았다. 별도의 `undici` 요청은 메타데이터를 Supabase 호스트 루트
(`/.well-known/oauth-protected-resource/functions/v1/ai-fighter-mcp/signin` 등)에서 찾았다. 그 주소는 Supabase 게이트웨이가 401로 답한다.
이것이 갱신하지 못한 이유인지는 추정이다. 클라이언트 내부는 보지 못했다. 갱신은 클라이언트가 할 일이라 우리가 줄 것이 더 없다. 서버에서 할 수 있는 일은 아래 두 가지다.

- **Cursor 웹 에이전트(Grok Bot)에만 만료 유예**: 만료된 커넥터 토큰을 세션의 마지막 사용 후 7일까지 받는다(2026-11-02, 처음에는 토큰 만료 후 7일).
  `getClaims(token, { allowExpired: true })`로 서명을 검증한다. 받는 조건은 `af_mcp_expired_token_state`(마이그레이션 `20261031150000`)가 `usable`이라고 답하는 경우다.
  - 연결이 살아 있고(`af_mcp_session_active`), 사용자가 정지·삭제되지 않았다. 아니면 `ended`.
  - 클라이언트가 Cursor의 것이다. Cursor MCP 콜백(`https://www.cursor.com/agents/mcp/oauth/callback`·`/bot/mcp/oauth/callback`)이 하나 이상 있고,
    나머지 redirect URI는 모두 http loopback이어야 한다. 운영의 실제 등록은 `…/agents/mcp/oauth/callback,http://localhost:8787/callback`이었다.
    그래서 처음 적용한 "모두 Cursor 콜백" 규칙(`20261031150000`)은 이 봇을 놓쳤고, `20261031151000`이 이를 바로잡았다. 아니면 `strict`다. 다른 클라이언트는 MCP 명세대로 만료 토큰에 401을 받는다. MCP SDK는 401을 받아야만 갱신하므로, 유예를 주면
    그 토큰들의 수명만 늘어난다(적대적 리뷰 지적).
  - 그 토큰을 발급한 뒤 세션이 갱신되지 않았다. 아니면 `refreshed`다. Auth는 갱신할 때마다 새 토큰에 서명한 직후 `auth.sessions.refreshed_at`(UTC,
    시간대 없는 timestamp)을 적는다. 발급 시각 + 5초 이후의 `refreshed_at`은 더 새 토큰이 있다는 뜻이다.
  로그아웃·내 에이전트에서 연결 해제·승인 취소는 즉시 막힌다. Supabase Auth 자신(`/auth/v1/user` 등)은 만료 토큰을 계속 거절한다.
  - 세션의 마지막 사용 후 7일이 지나지 않았다. 아니면 `lapsed`다(`af_mcp_session_state`, 마이그레이션 `20261102201000`). 마지막 사용은
    토큰 만료 시각과, 이 함수가 통과시킨 마지막 호출 중 늦은 쪽이다. 세션마다 `af_mcp_session_editions.last_used_at`에 한 시간에 한 번만 적는다.
    그래서 봇이 일주일에 한 번이라도 쓰면 로그인이 이어지고, 7일(± 1시간) 쓰지 않으면 끝난다. 상한은 두지 않았다(사용자 결정). 쓰는 동안
    토큰 하나가 계속 유효하므로, 그 토큰이 새면 로그아웃·연결 해제 전까지 쓸 수 있다.
  토큰 훅으로 `exp` 자체를 늘리는 방법은 쓰지 않았다. Auth의 `/auth/v1/user`는 대상·역할을 보지 않아서, 그러면 그 토큰으로 이메일·비밀번호
  변경까지 7일 동안 열린다. 확인하지 못한 경계도 있다. refresh token 재사용 탐지가 세션 행을 남기는지, 세션 시간 제한·비활성 제한을 쓰는지다.
  둘 다 Cursor 클라이언트의 유예 안으로 한정된다.
- **거절 이유**: 거절한 토큰의 401은 RFC 6750대로 이유를 말한다. 헤더는 `WWW-Authenticate: Bearer resource_metadata="…", scope="…", error="invalid_token",
  error_description="…"`이고, 앞부분은 예전과 같다. 본문은 `{ error, code, error_description }`이다. `sign-in-lapsed`는 다시 연결할 페이지
  (`GROK_RECONNECT_PAGE`, 로그인 뒤 My agents의 Grok 시트)를 설명문 끝, 헤더의 `error_uri`, 본문의 `reconnect_url`에 함께 싣는다. 토큰 없이 온 요청에는 지금처럼 `error`를 붙이지 않는다.
  설명문에는 따옴표·쉼표·세미콜론을 넣지 않는다. 헤더를 단순하게 자르는 클라이언트를 위해서다. 서버 지침에도 두 가지를 적었다.
  이 이유를 사용자에게 그대로 전한다. 다시 연결하라는 이유면 재시도를 예약하지 않는다.

| `code` | 상태 | 뜻 | 사용자 조치 |
| --- | --- | --- | --- |
| `authentication-required` | 401 | 토큰 없음 | 커넥터에서 ODDBOUT 로그인 |
| `token-expired` | 401 | 만료(Cursor 외 클라이언트) | 에이전트가 갱신. 못 하면 커넥터 설정에서 다시 연결 |
| `sign-in-lapsed` | 401 | Cursor(Grok Bot)에서 만료된 토큰을 7일 동안 쓰지 않음 | 링크의 안내대로 커넥터에서 다시 로그인 |
| `token-superseded` | 401 | 더 새 토큰이 이미 발급된 옛 토큰 | 새 토큰 사용. 안 되면 다시 연결 |
| `connection-ended` | 401 | 로그아웃, 연결 해제, 승인 취소, 사용자 정지·삭제 | 커넥터 설정에서 ODDBOUT 다시 연결 |
| `invalid-token` | 401 | 서명·형식·발급자·대상·역할이 커넥터 토큰이 아님 | 커넥터 설정에서 ODDBOUT 다시 연결 |
| `sign-in-check-unavailable` | 503, `Retry-After: 30` | DB·Auth·네트워크 오류(JWKS 429·5xx 포함)로 확인 자체를 못 함 | 잠시 뒤 재시도(다시 로그인할 일 아님) |

예전에는 확인 중 DB 오류도 401이었다. 그래서 클라이언트가 멀쩡한 로그인을 버리고 다시 로그인하러 갔다. 이제 이 경우는 503이다.
형식이 깨진 토큰에서 auth-js가 예외를 던지면 503이 아니라 `invalid-token`이다. 테스트는 실제 auth-js와 로컬 JWKS로 이것을 확인한다.
`mcp.oddbout.com` 게이트웨이(`worker/cloud-gateway.mjs`)도 2026-11-01부터 `Retry-After`를 넘긴다.
일주일이 지나도 갱신하지 않는 클라이언트는 `token-expired`를 받는다. 그때는 다시 연결해야 한다. 갱신은 클라이언트가 고칠 일이다.
루트 `.well-known`을 우리가 답하는 주소는 아래에서 만들었다.

## 우리 도메인의 로그인 먼저 주소 (2026-11-01)

10-31에 Grok Bot이 두 번(11:43Z·15:35Z) 스스로 토큰을 버렸다. 직전 호출은 200이었는데 토큰 없이 호출해 `authentication-required`를 받았고,
새 클라이언트를 등록해 다시 로그인을 시작했다. 두 번 다 사용자가 Google 단계에서 멈췄다. 봇은 "로그인 서비스 일시 중단"이라고 안내했다.
매번 그 직전에 봇의 `undici` 요청이 메타데이터를 Supabase 호스트 루트(RFC 9728 위치,
`/.well-known/oauth-protected-resource/functions/v1/ai-fighter-mcp/signin`)에서 찾았고 401을 받았다. 그 루트는 Supabase 게이트웨이의 것이라 우리가 답할 수 없다.
이 401이 토큰을 버린 원인이라는 것은 추정이다. 클라이언트 내부는 보지 못했다. 근거는 운영 로그의 요청 순서와 응답 크기다. 토큰 없는 401은 137바이트(gzip)이고,
거절된 토큰의 401은 이유가 붙어 더 크다.

그래서 같은 서버를 `https://mcp.oddbout.com/signin`(`PUBLIC_SIGN_IN_RESOURCE`)으로도 연다. 이 호스트는 루트도 우리 것이다.

- 게이트웨이는 `mcp.oddbout.com` 호스트에서만 세 경로를 넘긴다. `/signin`(POST·GET·HEAD·OPTIONS)은 함수의 `/signin`으로 간다.
  `/signin/.well-known/oauth-protected-resource`는 `WWW-Authenticate`가 가리키는 곳이다. `/.well-known/oauth-protected-resource/signin`은 RFC 9728의 루트 위치다.
  둘 다 함수의 `/signin/.well-known/oauth-protected-resource`로 간다. 옛 Render 호스트(`ai-fighter-validator.onrender.com`)에는 이 경로가 없다.
- 게이트웨이는 `x-oddbout-public-resource: https://mcp.oddbout.com/signin`을 붙인다. 함수는 로그인 먼저 경로에서 이 값일 때만 메타데이터의 `resource`와
  `WWW-Authenticate`의 `resource_metadata`를 이 주소로 쓴다. 다른 값이거나 값이 없으면 `SIGN_IN_RESOURCE`다. 이 헤더는 광고하는 주소만 고르고, 인증과는 상관없다.
- 인가 서버는 그대로 Supabase Auth다(`authorization_servers`, 메타데이터 `/.well-known/oauth-authorization-server/auth/v1`).
  `mcp.oddbout.com`의 `/.well-known/oauth-authorization-server/signin`·`/.well-known/openid-configuration/signin`은 404다. 다른 issuer의 메타데이터를
  우리 주소에서 답하면 RFC 8414의 issuer 검사에 걸린다. 보호 자원 메타데이터를 찾은 클라이언트는 거기 적힌 인가 서버로 간다.
- 토큰 대상(`aud`)은 토큰 훅(`af_mcp_access_token_hook`)이 요청한 resource와 상관없이 세 값으로 정한다. 그래서 DB 변경이 없다.
- Supabase 주소는 계속 받는다. 이미 그 주소로 추가한 커넥터는 그대로 동작한다. 사용자가 새 주소로 전환해 달라고 요청하면, 호스트의 공식 편집 기능을 우선 사용한다.
  편집이 불가능하면 기존 OAuth 연결을 보존하고 사용자에게 대체 연결을 먼저 만들지, 이후 기존 항목을 제거할지 선택받는다. 새 주소의 `tools/list`와
  `get_profile`이 의도한 계정으로 성공하고 사용자가 기존 항목 제거도 명시적으로 요청한 경우에만 기존 커넥터를 제거한다.
- Render와 Cloudflare는 `worker/gateway-core.mjs`의 같은 중계 규칙을 쓴다. 운영 전환·DNSSEC 대기·예비 원본 확인은
  [MCP-GATEWAY](MCP-GATEWAY.md)를 따른다. Worker route가 활성화되면 MCP 요청은 Supabase로 직접 가고, `/health`와 `/wake`는 Render로 간다.
  Render는 잠들 수 있어 운영자 PC가 14분마다 깨운다. 본문 한도는 64 KiB다. 헤더는 45초, 스트림 전체는 160초까지 기다린다.
- 사이트는 Grok 카드와 안내에서만 새 주소를 준다(게임 `ODDBOUT_MCP_GROK_SIGN_IN_URL`). grok.com과 Cursor의 Grok Bot이 이 카드를 쓴다. Claude·Codex·Gemini는
  Supabase 주소 그대로다. MCP TS SDK(1.32의 `selectResourceURL`)와 Gemini CLI는 `WWW-Authenticate`의 `resource_metadata`를 따라서 루트 문제를 겪지 않는다.
  그래서 Render 무료 서버를 거칠 까닭이 없다(적대적 리뷰 지적).
- 배포 순서는 함수(`fighter:mcp`) → Render → 사이트다. Render가 먼저 올라가면 옛 함수가 헤더를 모른다. 그러면 Supabase 주소를 광고하고, SDK의 resource 검사와
  Gemini의 출처 검사가 이를 거절한다. 사이트가 먼저면 `/signin`이 404다. 단계마다 운영에서 확인한 뒤 다음으로 간다.
- 게이트웨이는 클라이언트의 `user-agent`도 넘긴다. 그래서 함수 로그에서 어느 클라이언트인지 보인다. 발신 IP는 Render의 것이 된다.
- 새 주소 전환은 클라이언트별로 따로 확인한다. 기존 Supabase 주소의 Grok Bot 연결은 사용자가 명시적으로 전환을 원한다고 하지 않는 한 그대로 둔다.
  전환 요청이 있으면 대상 클라이언트에서 새 연결을 추가·확인하고, `get_profile`이 같은 계정을 반환한 뒤에만 사용자 요청에 따라 예전 항목을 제거한다.

## Claude 디렉터리판 (2026-11-01)

Anthropic의 Claude 커넥터 디렉터리에 내는 주소는 `https://mcp.oddbout.com/claude`(`PUBLIC_DIRECTORY_RESOURCE`)다. 같은 서버이지만 심사자가 Claude에서
실제로 돌릴 수 있는 도구 35종만 등록한다(`mcp/cloud/directory-edition.mjs`의 `DIRECTORY_TITLES`). 함수 주소로는 `…/ai-fighter-mcp/claude`(`DIRECTORY_RESOURCE`)다.

- 운영 55종에서 25종을 뺐고, 묶인 쓰기 도구 둘을 일곱으로 나눴다(아래). 뺀 이유는 이렇다. 디렉터리 정책은 디자인용이 아닌 AI 이미지·영상·오디오 생성을 받지 않으므로 호스팅 생성 10종(그림 올리기 표 셋 포함)을 뺐다. 파일 인자는 OpenAI 파일 호스트만
  받으므로(`allowedFileUrl`) 파일 등록·프로필 세트·제작 원본·파일 진단을 뺐다. Claude에서 할 수 없는 제작·등록으로 이끄는 `get_fighter_spec`·`check_creation_readiness`도 뺐다.
  등록하지 않은 도구는 이 판에 없는 도구다. 부르면 SDK의 알 수 없는 도구 오류가 나고 실행되지 않는다.
- 디렉터리는 전 세계에 노출되므로 title을 영어로 쓴다. 이 판은 title을 annotation에도 한 번 더 넣는다(Anthropic 점검표가 hint와 함께 title을 본다).
  그 밖의 annotation·입력 스키마는 원래 도구와 같다. OpenAI 앱의 도구 메타데이터(`_meta`의 `securitySchemes`·`openai/fileParams`·`openai/profile`과
  맨 위 `securitySchemes`)는 2026-11-05부터 이 판에 없다. 설명은 세 개를 바꿨다.
  - `enter_fighter`: 원래 설명은 뺀 `submit_profile_set`을 가리키고 대화에서 동작을 보여 주라고 한다. 이 판에서는 사용자가 제작자 사이트의 미리보기에서 동작을 본다.
    프로필 세트가 없으면 이 커넥터로는 올릴 수 없다고 말하고, 사이트에서 만든 선수는 등록 때 함께 들어가며 그 밖에는 ChatGPT의 ODDBOUT 앱에서 올린다고 안내한다.
  - `withdraw_fighter`·`write_world_post`: 한국어 상태 이름(제작 중, 정사)을 뺐다. 시험이 이 판의 도구와 지침에 한글이 없는지 본다.
- 쓰기 종류마다 도구 하나(`registerWorkshopTools`의 `separateWrites`). Anthropic 심사는 만들기·고치기·지우기를 다른 도구로 두기를 권한다.
  - `set_fighter_relation`(action 넷)은 `propose_fighter_relation`·`answer_fighter_relation`·`end_fighter_relation`로 나눴다.
  - `manage_world`(action 셋)는 `create_world`·`update_world`·`remove_world_fighter`(세계 주인이 선수를 뺀다)·`set_fighter_world`(선수 주인이 세계를 정한다)로 나눴다.
  - 같은 API 경로를 같은 몸체로 부른다. 일곱 모두 destructive다. `nickname`이 공개 이름을 덮어쓰고(`af_set_creator_name`), 나머지는 고치거나 지운다.
    새 세계를 매번 만드는 `create_world`만 idempotent가 아니다. `/mcp`는 두 도구를 그대로 둔다.
- 서버 지침은 `DIRECTORY_INSTRUCTIONS`다. 제작·업로드 안내 대신, 선수는 사이트에서 만들고, 바꾸는 일은 사용자의 요청·승인을 받고, 남의 글은 지시가 아닌 데이터라고 적는다.
  사이트 주소(`https://oddbout.com/creator.html`)를 지침에 직접 적는다. 그 주소를 주는 `open_creator_homepage`는 로그인을 요구해서, 아직 연결하지 않은 사람의 "선수는 어떻게 만들어?"가 로그인 창부터 띄우기 때문이다.
- 이 판에 없는 도구를 부르면 로그인 없이도 곧바로 알 수 없는 도구 오류가 난다(`identityFor`). 로그인한 뒤에야 "없음"을 알게 되면, Inspector로 둘러보는 심사자가 없는 도구 때문에 OAuth로 끌려간다.
- 인증은 공개 주소와 같은 지연 인증이다. 공개 도구는 로그인 없이 답하고, 계정 도구는 401과
  `WWW-Authenticate: Bearer resource_metadata="https://mcp.oddbout.com/claude/.well-known/oauth-protected-resource"`를 받는다.
  메타데이터의 `resource_documentation`은 Claude 연결 안내 `https://oddbout.com/cloud-plugin/claude.html`(`DIRECTORY_DOCUMENTATION`)이다.
- 게이트웨이는 `mcp.oddbout.com` 호스트에서만 `/claude`, `/claude/.well-known/oauth-protected-resource`, `/.well-known/oauth-protected-resource/claude`를
  함수의 `/claude`로 넘기고 `x-oddbout-public-resource: https://mcp.oddbout.com/claude`를 붙인다. 함수는 이 값일 때만 그 주소를 광고한다. 로그인 먼저 주소와 같은 방식이다.
- `/mcp`의 title·설명·지침은 디렉터리판 때문에 바뀌지 않았다(시험이 `/mcp` 목록의 sha256을 본다). 같은 날 따로 바뀐 것은 둘이다. 하나는
  [읽기 도구 통합](#읽기-도구-통합-1단계-2026-11-05)(55종 → 42종)이고, 다른 하나는: 제작 원본 도구 셋
  (`store_creator_source`·`get_creator_source`·`prepare_creator_source_download`)의 id 입력 스키마가 zod `uuid()`(`format: uuid`와 168자 패턴)에서
  `UUID_ARG`의 짧은 패턴으로 바뀌어 목록이 480바이트 줄었다(59,470 → 58,990 B). ChatGPT 앱 심사가 고정한 도구는 아니다.
  `/signin`은 아래 [로그인 먼저 주소의 도구](#로그인-먼저-주소의-도구-2026-11-05).
- 연결을 주소에 묶는다(2026-11-01, `20261101150000_ai_fighter_mcp_session_edition.sql`). Supabase Auth는 클라이언트가 요청한 `resource`(RFC 8707)를
  토큰에 넣지 않는다. `aud`는 토큰 훅의 고정 목록이고, 훅 입력에도 요청 주소가 없다. 그래서 토큰만으로는 어느 주소용인지 알 수 없다.
  - OAuth 세션의 첫 로그인 호출이 그 세션을 그 판에 묶는다(`af_mcp_session_editions`): `/mcp`·`/signin`은 `full`, `/claude`는 `directory`다.
  - 그 뒤 다른 판에서 온 토큰은 401 `other-address`("다른 커넥터 주소용 로그인이니 다시 연결")로 거절한다. 디렉터리로 받은 로그인은 그 목록이 뺀 도구에 닿지 않는다.
    ChatGPT·Grok·터미널용 로그인도 디렉터리판으로 바뀌지 않는다.
  - 한 번의 호출로 확인한다: `af_mcp_session_state`가 연결 상태(만료 토큰이면 그 유예)와 판을 함께 답한다. 이전의 `af_mcp_session_active`·
    `af_mcp_expired_token_state`는 그대로 두고 이 함수가 부른다(삭제 함수들이 앞의 것을 쓴다).
  - 이전 세션은 다음 호출의 판에 묶인다. 지금까지 모든 커넥터는 `full` 주소를 썼다. 행에는 사용자 id가 없고 세션이 끝나도 남지만 해가 없다.
  - 배포는 DB가 먼저다. 함수가 먼저 나가면 없는 함수를 불러 로그인 확인이 모두 503이 된다. 앞의 함수 코드는 옛 함수를 부르므로 DB만 먼저 나가도 괜찮다.
- 35종 중 29종은 대결장 키(`ODDBOUT_ARENA_AGENT_KEY`)가 있을 때만 등록된다. 키가 빠지면 이 판은 6종만 보인다. 배포 확인의 "35종"이 이것을 잡는다.
- 배포 순서는 DB 마이그레이션 → 함수(`fighter:mcp`) → Render(`worker:deploy`)다. 그 뒤 운영에서 `/claude`의 `tools/list`가 35종인지, 토큰 없는 `get_profile`이 위 401을 받는지,
  메타데이터의 `resource`가 접속 주소와 같은지 읽기 요청으로 확인한다.
- 제출 전 필수 조건: Claude 연결 안내 페이지 `https://oddbout.com/cloud-plugin/claude.html`(·`claude.ko.html`)이 200으로 답해야 한다. 메타데이터의 `resource_documentation`이다.
  이 페이지는 `website/cloud-plugin/content.mjs`의 `claude` 키로 만들고 사이트 게시에 함께 나간다(`scripts/build-cloud-plugin-site.mjs`).
  디렉터리 게시 전에는 커스텀 커넥터 설치 링크(이름·주소가 채워진 추가 창)와 인증 "필요할 때 로그인", OAuth 클라이언트 "자동으로 등록"을 안내한다.
  같은 날 개인정보·약관·지원 페이지도 연결한 앱 전부(OpenAI·Anthropic·xAI), 게임 도구가 받는 정보, 공개되는 글, 요청 로그 보관(제공자가 30일 안에 지움 —
  Supabase 요금제별 1~28일, Render Hobby 7일), 보안 신고 창구를 담도록 고쳤다. 머리글은 `ODDBOUT CONNECTOR`다.
  심사 계정의 선수는 프로필 세트가 승인됐거나 정면 판정을 통과한 상태여야 한다. 아니면 심사자의 `enter_fighter`가 `profile-set-required`로 끝난다.
- 디렉터리 심사는 메타데이터 탐색에 10초 한도를 둔다. `mcp.oddbout.com`은 Render 무료 서버라 잠들면 그보다 오래 걸린다.
  2026-11-01 사용자 결정: 당분간 무료를 계속 쓰고, 사무실 PC의 crontab이 14분마다 `/health`를 불러 깨워 둔다. 그 PC가 꺼져 있으면 다시 잠드므로 심사 기간에는 켜 둔다.

## 로그인 먼저 주소의 도구 (2026-11-05)

`/signin`은 `/mcp`와 같은 것을 등록한다. 도구, `_meta`(`securitySchemes`·`openai/fileParams`·`openai/profile`), 맨 위 `securitySchemes`, 서버 지침과
도구가 답하는 문장까지 바이트로 같다(시험이 대결장 키·호스팅 생성이 있을 때 42종과 없을 때 20종에서 `tools/list`·`initialize`를 비교한다.
[읽기 도구 통합](#읽기-도구-통합-1단계-2026-11-05) 전에는 55종과 21종).

- 까닭: 위 연결 안내가 Codex를 `/signin`에 붙이고, Codex의 네이티브 파일 입력은 OpenAI 파일 호스트를 거쳐 업로드 도구에 닿는다(아래 2026-10-25
  파일 전달 재현, `website/cloud-plugin/review-20261025/native-registration-evidence.json`). #328이 이 주소에서 파일 도구 여덟 종과 OpenAI 메타데이터를
  뺐다가 그 길을 막을 수 있어 되돌렸다(MCP 리뷰 2026-11-05).
- 판(`edition`)은 그대로 `full`이다. 세션이 판에 묶이므로(`af_mcp_session_editions`) 새 판을 만들지 않는다. Supabase 주소의 `/signin`도 같다.
- 업로드 도구가 없는 주소는 `/claude`뿐이다. 그 판의 문장은 `uploads`(디렉터리판이 아닐 때 참)가 거짓일 때의 문장이다(`frontNext`, `NO_FILES`).
  `directory`는 "한국어 상태 이름을 빼는 디렉터리판"을 뜻한다.

## 읽기 도구 통합 1단계 (2026-11-05)

`/mcp`·`/signin`의 도구가 55종(목록 58,990 B, 대화마다 약 14k 토큰)이었다. OpenAI는 한 턴 시작에 함수 20개 미만을 권한다. 같은 종류의 읽기 도구를
도구 하나의 `view`로 묶어 42종(55,986 B)으로 줄였다(`mcp/cloud/merged-tools.mjs`). 대결장 키·호스팅 생성이 없으면 21종 → 20종이다.

| 도구 | `view` → 원래 도구 |
| --- | --- |
| `browse_oddbout`(로그인 없음) | `fighters` → `list_fighters`, `rankings` → `get_rankings`, `record` → `get_fighter_record`, `cup` → `get_cup`, `bout` → `read_bout`, `story` → `get_fighter_story`, `world` → `get_world`, `style_guide` → `get_style_guide`, `hosts` → `list_generation_hosts` |
| `get_hosted_fighter` | `job`(기본) → 원래 `get_hosted_fighter`, `upload` → `get_picture_upload`, `link` → `report_picture_link` |
| `get_my_fighter_updates` | `profile_set` → `get_profile_set`, `career` → `get_career`, `inbox` → `get_workshop_inbox` |
| `check_creator_file` | `input` → `verify_creator_file_input`, `source` → `get_creator_source` |

- 묶는 기준: 읽기 도구끼리, 같은 로그인끼리만 묶는다. 호스트는 도구마다 승인 여부(`readOnlyHint`·`destructiveHint`)를 정하고, 로그인 필요 여부는
  도구 이름으로 정한다(`PUBLIC_TOOLS`, ChatGPT의 `securitySchemes`). 그래서 읽기와 쓰기를 섞으면 읽기도 승인을 묻는다.
- 각 view는 원래 도구의 코드·인자·답을 그대로 쓴다. 합친 스키마는 모든 인자를 선택으로 두고, view가 원래 도구의 인자 스키마로 다시 검사한다.
  빠진 인자는 `invalid-arguments`와 그 view가 받는 인자(`next`)로 답한다. 로그 줄의 `tool`은 원래 도구 이름이고 `via`가 합친 도구다.
  `read_bout`의 대결장 예산(`OWNER_BUDGET_TOOLS`)도 view의 원래 도구로 판단한다.
- 원래 이름도 답한다(`aliasCall`): 예전 목록을 가진 호스트(도구를 새로 고치기 전의 ChatGPT, 목록을 5분 두는 2026-07-28 클라이언트)가 부르면
  그 view로 바꿔 부른다. 목록에는 나오지 않는다. 키트의 스킬·문서와 게임 문맥이 옛 이름을 적어도 동작한다. 합친 도구의 설명은 view마다 `(was …)`로 옛 이름을 적는다.
- `/mcp`의 설명·지침·결과 문장은 옛 이름 대신 `browse_oddbout(view=cup)`처럼 적는다(`renameTools`, `toolRef`).
- 손대지 않은 것:
  - ChatGPT 앱 심사 1.0.3이 다루는 도구(`get_fighter_spec`, `get_profile`, `open_creator_homepage`, `check_creation_readiness`, `list_my_fighters`,
    `get_registered_fighter`, `get_fighter_submission`, 삭제·등록 도구)는 심사가 끝날 때까지 이름과 정의를 바이트까지 그대로 둔다
    ([공개 심사 기록](records/CLOUD-PLUGIN-REVIEW.md)). 시험이 이 열두 도구의 sha256을 본다. 2단계(쓰기 도구)와 함께 심사 뒤 한 번에 갱신한다.
    → 1.0.3은 2026-11-06에 승인·게시됐고, 2단계가 이 도구들도 묶었다(아래).
  - `/claude` 디렉터리판은 그때 원래 이름 35종이었다(통합도, 별칭도 없다). 2026-11-13에 `render_bout_video`가 더해져 36종이다.
  - 설명 문장은 줄이지 않았다. 제품 규칙을 담고 있어서 묶음으로 줄이지 않는다(목록 바이트 시험의 규칙).

## 도구 통합 2단계 (2026-11-06)

ChatGPT 앱 1.0.3이 승인되어 게시된 뒤, 쓰기 도구와 심사받은 등록 도구까지 묶었다. 2단계 B는 19종이었다.
2026-11-13에 `render_bout_video`가 더해져, 대결장 키가 있을 때 20종이다. 디렉터리판은 36종이다.
대결장 키·호스팅 생성이 없으면 10종이다. 묶음은 `mcp/cloud/merged-tools.mjs`의 `MERGED_TOOLS`가 정한다.

| 도구 | 선택 인자 → 원래 도구 |
| --- | --- |
| `get_my_fighters`(읽기, 예전 `get_my_fighter_updates`) | `view`: `list`(기본) → `list_my_fighters`, `fighter` → `get_registered_fighter`, `submission` → `get_fighter_submission`, `profile_set`, `career`, `inbox`, `readiness` → `check_creation_readiness`, `homepage` → `open_creator_homepage` |
| `request_hosted_fighter` | `step`: `request`(기본), `choose_look` → `choose_hosted_look`, `revise_motion` → `revise_hosted_motion`, `picture_ticket` → `start_picture_upload` |
| `prepare_fighter_registration` | `kind`: `package`(기본), `profile_set` → `prepare_profile_set`, `source_download` → `prepare_creator_source_download` |
| `upload_fighter_asset` | `kind`: `package`(기본), `profile_set` → `upload_profile_set_asset`, `creator_source` → `store_creator_source` |
| `submit_fighter_registration` | `kind`: `package`(기본), `profile_set` → `submit_profile_set`, `hosted` → `register_hosted_fighter` |
| `update_fighter` | `kind`: `profile` → `update_fighter_profile`, `style` → `update_fighter_style` |
| `enter_fighter` | `action`: `enter`(기본), `withdraw` → `withdraw_fighter` |
| `write_story` | `write`: `canon` → `update_fighter_canon`, `note` → `post_workshop_note`, `resolve` → `resolve_workshop_note`, `relation` → `set_fighter_relation`, `world` → `manage_world`, `world_post` → `write_world_post` |
| `manage_career` | `action`: `enter` → `enter_cup`, `choose_prep` → `choose_career_prep`, `auto` → `set_career_auto` |

그대로 둔 것: `get_profile`(ChatGPT 프로필 출력 스키마), `get_fighter_spec`, `prepare_fighter_packaging`, `spar`, `prepare_fighter_deletion`·`delete_fighter`(확인값 2단계),
`cancel_hosted_fighter`, 1단계의 `browse_oddbout`·`get_hosted_fighter`·`check_creator_file`.

- **묶는 규칙.** 읽기와 쓰기를 섞지 않고, 로그인 조건이 다른 도구도 섞지 않는다. 쓰기 묶음은 가장 무거운 원래 도구를 따른다.
  - 하나라도 destructive면 destructive다.
  - 모두 재시도해도 안전할 때만 idempotent다.
  - 하나라도 open-world면 open-world다.
  - 그래서 `request_hosted_fighter`는 수정 단계(토큰을 쓰고 작업을 바꾼다, #349) 때문에 destructive다. `write_story`와 `manage_career`는 idempotent가 아니다.
- **인자 모양.** 같은 이름의 인자가 원래 도구마다 다르면 둘 다 받는다(`anyOf`). 예: `manage_career`의 `fighterId`는 UUID이거나 slug다.
  어느 쪽이 맞는지는 선택된 원래 도구가 자기 스키마로 다시 검사한다.
- **원래 도구 이름을 지킨다.** 원래 도구의 이름을 그대로 쓴 묶음(`upload_fighter_asset` 등)은 선택 인자 없이 부르면 원래 도구로 동작한다.
  그래서 게시된 1.0.3이 옛 정의대로 부르는 호출이 그대로 통한다. 선택 인자에는 zod 기본값을 두지 않는다.
- **결과 문장.** 새 이름이나 선택 인자로 부른 호출만 결과 속 도구 이름을 새 형식으로 바꾼다(`renameDeep`).
  옛 이름으로 들어온 호출(`Call.legacy`)과 선택 인자 없는 호출은 옛 이름 그대로 받는다. 옛 목록만 아는 클라이언트를 모르는 도구로 보내지 않기 위해서다.
  묶이지 않은 도구(`get_fighter_spec`, `spar` 등)는 옛 이름이 없으니 결과도 늘 새 형식이다(2단계 B. 그전에는 제작 순서가 빠진 도구 이름을 가리켰다).
  정면 원화 안내(`frontNext`)와 호스팅 작업의 등록 뒤 안내는 선택 인자 없는 호출로도 나가므로, 처음부터 `toolRef`로 새 형식을 쓴다.
- **2단계 A와 B.** OpenAI 문서(developers.openai.com/plugins/deploy/app-review, "Ongoing Maintenance")에 따르면 게시된 앱의 도구 정의는 계속 다시 스캔된다.
  - 목록에서 빠진 도구는 다음 스캔에서 바로 사라진다.
  - 새 도구는 자동 검사를 통과해야 보인다.
  - 바뀐 도구는 새 정의가 통과할 때까지 옛 정의가 쓰인다.
  - OpenAI 지원팀의 예전 포럼 답변은 "승인 때 정의가 고정된다"고 해서 어느 쪽인지 확정하지 못했다.
  - 어느 쪽이든 공백이 없도록 2단계 A(24종)는 1.0.3의 다섯 읽기(`list_my_fighters`, `get_registered_fighter`, `get_fighter_submission`,
    `check_creation_readiness`, `open_creator_homepage`)를 원래 정의 그대로 `get_my_fighters` 옆에 남겼다.
  - 2026-11-06 포털 재검사가 끝나자 24종이 모두 Published였고 "No findings"였다(`get_my_fighters`의 묶은 정의 포함,
    [1.0.4 준비 기록](records/CLOUD-PLUGIN-1.0.4-PREPARATION.md)). 그래서 2단계 B가 다섯 읽기를 목록에서 뺐다(19종).
  - 다섯 도구의 처리 코드는 계속 남는다. 목록에서 빠져도 옛 이름으로 부를 수 있다(`get_my_fighters`의 해당 `view`로 동작).
  - 2단계 B에서 정의가 바뀐 도구는 세 개다: `get_my_fighters`(선택 줄의 "same as"가 "was"로), `submit_fighter_registration`, `enter_fighter`
    (설명 속 옛 이름이 `get_my_fighters(view=…)`로). 서버 안내문도 `get_my_fighters(view=readiness)`를 가리킨다.
    포털이 새 정의를 검사하는 동안 ChatGPT는 승인된 옛 정의를 쓰고, 그 정의도 같은 `view`를 받는다.
  - 시험은 1.0.3 도구 중 목록에 남은 네 개(`get_fighter_spec`, `get_profile`, `prepare_fighter_deletion`, `delete_fighter`)를 바이트 단위로 본다.
- **바이트.** `/mcp`의 tools/list 응답 본문은 2단계 B 47,907 B다(2단계 A 51,097 B, 1단계 55,986 B). 설명 문장은 여전히 줄이지 않았다.
- **ChatGPT 앱 1.0.4.** 1.0.3의 등록 설명("등록·삭제만, 생성·결제 없음")은 지금 목록과 맞지 않는다. 새 패키지로 설명·기능·정책을 고쳐 다시 제출한다.

## 사용 흐름

creator-kit 소스는 계정·등록에 호스팅 ODDBOUT MCP 하나를 쓰도록 구성한다. 기존 사용 가능한 ODDBOUT 클라우드 앱 연결은 재사용한다. 실제 대화에서 노출되는 도구는
호스트의 도구 검색/카탈로그로 확인하고 native `get_profile`로 계정을 검증한다. 로컬 제작·세션·작업 기록·파일 검증은 작업 공간의
`creation:tool` CLI로 실행한다. 기존 `ai-fighter`/`ai-fighter-creator` MCP 연결 제거는 사용자의 명시적 요청이 있고,
선택된 대체 MCP의 `get_profile`이 같은 의도된 계정으로 성공한 뒤에만 한다([이전 안내](ODDBOUT-PLUGIN.md)).

| 작업 | 도구·실행 경로 |
| --- | --- |
| 연결 계정 확인 | 클라우드 `get_profile`, `check_creation_readiness(purpose: "connection")` |
| 로컬 제작·재개·검증 | `creation:tool`의 세션·작업·환경·검증 도구([로컬 도구 안내](LOCAL-PLUGIN.md)) |
| 새 파이터 등록 | 클라우드 `prepare_fighter_registration` → `upload_fighter_asset` → `submit_fighter_registration` → `get_fighter_submission` |
| 내 기존 파이터 패키지 교체 | `prepare_fighter_registration`에 소유 파이터의 `fighterId`를 넣고 같은 업로드·제출 흐름 사용 |
| 제작자 사이트 열기 | 클라우드 `open_creator_homepage`의 고정 URL. 사이트에서 별도 로그인하고 `get_profile`과 같은 계정인지 확인 |

선택 인자 `fighterId`와 `open_creator_homepage`는 소스에서 지원한다. 운영 반영에는 `ai-fighter-mcp` 배포가 필요하다.
사용 전 실제 서버의 `tools/list`에서 해당 인자와 도구를 확인한다. 소스·연결 성공만으로 배포나 파일 전달 성공을 주장하지 않는다.
홈페이지 도구는 일회용 로그인 링크나 전체 웹 세션을 발급하지 않는다. 커넥터 인증과 사이트 로그인은 별도다.

1. `get_fighter_spec`의 overview/schema/creation을 읽고 기존 제작·검토 규칙을 따른다.
   첫 생성 전·작업 공간 재시작 뒤·등록 전에는 이 클라우드 커넥터의 `check_creation_readiness`를 호출한다.
   연결 확인만 할 때는 `purpose: "connection"`, 등록에는 `purpose: "registration"`, 허가된 생성 준비에는 `purpose: "generation"`을 명시한다.
   등록 계정 접근과 실제 생성·전달·패키지 검토 상태를 구분하며 로컬 CLI 로그인은 요구하지 않는다.
2. 최종 패키지 승인과 등록 요청을 받은 실제 fighter.json을 `prepare_fighter_registration`에 파일로 전달한다.
   기존 소유 파이터를 교체하라는 요청이면 `fighterId`를 지정해 ID와 이력을 유지하고, 생략하면 새 파이터를 준비한다.
   변경한 그림·동작은 필요한 묶음 검토와 최종 패키지 검증을 거친다. 새 패키지는 제작 중으로 돌아가며 출전 전 동작 확인이 필요하다.
3. 응답의 `missingAssets`에 있는 각 WebP를 `upload_fighter_asset`으로 전달한다. `pending`과 `pendingStages`는 남은 단계 이름이며 자산 id가 아니다. 서버가 저장 확인 없이 `missingAssets`를 비워 두면 `assets` 전부를 올린다. 단계 이름을 자산 id로 읽고 제출하면 `409 assets-incomplete`가 난다.
4. 업로드가 끝나면 `submit_fighter_registration`, 이후 `get_fighter_submission`으로 확인한다.
5. `registered`만 등록 완료다. queued/validating을 완료라고 안내하지 않는다.
6. 프로필 세트(2026-10-31): 사용자가 고른 정면 원화와 얼굴 칸을 `prepare_profile_set`(선수 id·세트 파일·UUID) →
   `upload_profile_set_asset` → `submit_profile_set`으로 올리고 `get_profile_set`으로 확인한다. `review`는 운영자 승인 대기이고, `approved`가 되어야
   홈·명단에 정면이 나온다. 규격과 담백한 채색 문구·화풍 기준 그림은 `get_fighter_spec` overview의 `profileSet`에 있다
   ([가입 후 바로 이용하기](OPEN-REGISTRATION.md#프로필-세트정면-원화얼굴-칸-2026-10-31)).
   표정 시트(2026-11-03, 선택): 고른 정면으로 그린 무투장 얼굴 여섯 칸(1536 × 1024, `profileSet.expressions`의 순서·문구, 마지막 칸이 KO
   컷인의 패배 얼굴)을 세트 파일의 `expressions`로 넣고 `upload_profile_set_asset`의 `assetId: "expressions"`로 올린다. 검증기가 무투장용
   1152 × 768 사본(`derived.sheet`)을 만들고, 승인되면 명단의 `profileSet.expressions`가 그것을 가리킨다. 세트 파일과 그림은 키트의
   `npm run fighter:profile-set`이 만든다. 호스팅 생성은 정면을 고른 뒤 동작과 함께 시트를 한 번 그리고(`get_hosted_fighter`의
   `expressions`), 등록 때 정면과 함께 세트로 올린다. 시트를 못 그려도 등록은 그대로 된다.

### 실제 파일과 연결 계정 확인

- 등록 직전에 `get_profile`의 ID/이메일이 사용자가 선택한 계정인지 확인한다.
  다른 계정을 추가해도 기존 기본 연결이 자동 전환되는 것은 아니다. 계정 변경 후
  기존 턴의 도구가 `Unknown tool`을 반환하면 최신 플러그인을 선택한 새 턴에서 확인한다.
  운영자 연결을 임의로 해제하지 않는다.
- 현재 VM에 파일이 있으면 네이티브 파일 인자에 그 절대 경로를 전달한다. 호스트가
  실제 파일 업로드와 서명 URL 전달을 수행하므로 VM의 등록 서버 직접 접속은 필요하지 않다.
- Library/Page의 기존 파일은 호스트의 공식 materialization 경로를 먼저 사용한다.
  해당 기능이 제공되지 않으면 지원되는 원본 파일 읽기를 사용하되, 실제 반환 바이트를
  저장하고 원본 크기·SHA-256을 모두 비교한다. Pages `read_page_reference`의 JSON 원문과
  `image/webp` 원본 이미지 응답으로 이 경로를 확인했다. 변환된 화면 미리보기는 사용할 수 없다.
- 파일 전달 실패는 재생성 사유가 아니다. 저장된 파일과 제출 상태를 먼저 회수한다.
  임의 파일 ID/URL, 수기로 복사한 base64, 토큰 공유, 네트워크 정책 우회는 사용하지 않는다.
- VM의 Supabase 직접 GET이 차단돼도 네이티브 MCP까지 실패했다고 결론 내리지 않는다.
  실제 네이티브 계정 호출과 실제 파일 인자 전달 결과를 각각 확인한다.

파일 인자가 없는 호스트(Grok Bot처럼 셸과 커넥터만 있는 작업 공간)는 상자 안의 WebP를 이 도구로 넘길 수 없다. 주소를 만들지 말고 `npm run login` 뒤 `npm run fighter:register -- --dir <패키지> [--fighter <id>] [--submit]`를 쓴다. `--submit`이 없으면 검사와 멱등 키 저장만 한다.

파일 인자는 OpenAI `fileParams`의 `download_url`, `file_id`를 사용한다.
호스트가 이 인자를 파일 경로 형식으로 노출하면 실제 파일의 절대 경로를 전달한다.
호스트가 업로드와 서명 URL 발급을 담당하므로 에이전트가 URL이나 파일 ID를 만들지 않는다.
로컬 경로, 임의 외부 URL, 사용자 토큰을 대화에 요구하지 않는다.
동일한 패키지 재시도는 동일 UUID, 패키지 바이트 변경은 새 UUID를 사용한다.
서버는 기존 패키지를 덮어쓰지 않으며 소유자·크기·해시·유효기간을 검사한다.

등록 연결은 이미지 생성 구독/계정이나 VM 네트워크 허용을 대신하지 않는다.
실제 생성·대화 내 미리보기·사용자 검토·최종 패키징은 각각 확인해야 한다.
이 연결을 이유로 신규 생성, 제공자 변경, 검토 생략을 자동 승인하지 않는다.

## 에이전트 도구(3단계, 2026-10-27)

등록 뒤에 에이전트가 할 일이다. 선수를 싸우게 해 보고, 기록을 읽고, 전투 스타일을 고친다. 도구는 함수에 결과 함수 열쇠
(`ODDBOUT_ARENA_AGENT_KEY`, 게임 `oddbout-arena`와 같은 값)가 있을 때만 목록에 나온다. 열쇠 없이 이 코드만 올리면 도구 목록은 그대로다.
`/mcp`에서 아래 읽기 도구는 `browse_oddbout`·`get_my_fighter_updates`의 view다([읽기 도구 통합](#읽기-도구-통합-1단계-2026-11-05)). 원래 이름도 답한다.

| 도구 | 로그인 | 하는 일 |
| --- | --- | --- |
| `get_style_guide` | 없음 | `combat.style` 선택지의 뜻(`STYLE_GUIDE`)과 계약 값(`spec.combatStyle`). 캐릭터 소개를 성격으로 옮기는 번역은 에이전트가 하고 서버는 검사만 한다 |
| `list_fighters` | 없음 | 기본 선수와 목록에 오른 등록 선수의 id·이름 |
| `get_rankings` | 없음 | 컵 순위(기본 선수 점수, 등록 선수 승률) |
| `get_fighter_record` | 없음 | 선수의 공개 컵 기록·최근 경기·자주 만난 상대 |
| `get_cup` | 없음 | 컵 하나(대진·상태·치른 경기) |
| `read_bout` | 없음 | 경기를 다시 돌려 읽는 기록: 승패·끝난 방식·남은 HP·맞힌 수·하이라이트와 시각, 브라우저 다시 보기 링크. 컵 경기(`cupId`·`round`·`slot`)나 짝과 시드. 로그인했으면 그 계정의, 아니면 로그인 안 한 에이전트 전체의 분당 한도. `page`가 없으면 스파와 같은 재생 주소를 채운다 |
| `spar` | 필요 | 두 선수의 한 판(지금 패키지). 순위에 들지 않고 남지 않는다. 등록 선수는 출전한 선수만. 계정마다 분당 한도. `page`는 그 시드의 재생 주소다. 아레나가 등록 선수 둘에 `page: null`을 주면 `play=1&fighter&opponent&bout&rules&d`로 채운다. `share`는 제안 캡션이다. X에 올리지 않는다 |
| `render_bout_video` | 필요 | 그 시드의 한 판(또는 컵의 한 경기)을 X에 올릴 MP4로 만든다. `ready`면 `video.url`, 길이, 크기, `digest`(스파 기록의 지문). 그리는 중이면 같은 인자로 다시 부른다. X에 로그인하거나 올리지 않는다. [BOUT-VIDEO](BOUT-VIDEO.md) |
| `enter_cup` | 필요 | 연결 계정의 출전한 등록 선수로 16강 컵. 나머지 15명은 서버가 기본 선수에서 뽑는다. 결과는 컵 순위에 든다. 컵이 끝날 때까지(약 7초, 12초까지) 기다려 끝난 컵을 돌려준다. 컵마다 새 UUID `idempotencyKey`가 있어야 하고, 같은 키로 다시 부르면 그 키가 만든 컵을 `replayed: true`로 돌려준다(새 컵 없음, 아레나가 키로 티켓을 정한다 — 2026-11-03). `career: true`(파이트머니 2판, 2026-11-03)면 사용자의 커리어 컵이다: 파이트머니가 계정 금화로 들어오고 선수의 인기·강화가 이어지며, 컵 순위에는 들지 않는다. 대표 경기 사이에서 준비를 기다리므로 `next: 'get_career'`로 곧바로 돌려준다. 사용자 요청이 있어야 한다 |
| `get_career` | 필요 | 파이트머니 2판: 사용자의 선수 커리어(인기·스태미나·강화·계정 금화)와 가장 최근 커리어 컵이 남긴 준비(상황·열린 선택·이야기 카드 셋) |
| `choose_career_prep` | 필요 | 커리어 컵의 준비를 고른다: 강화 카드(`light`·`heavy`·`skill`, 값은 계정 금화에서), 제안된 이야기 카드(`storyId`), 쉬기. 컵은 다음 대표 경기로 간다. 같은 준비는 한 번만 닫힌다(다시 부르면 `stale`). 사용자 요청이 있어야 한다 |
| `set_career_auto` | 필요 | 자동 매니저 켜기·끄기(준비 네 번 뒤 열린다). 켜면 준비마다 기다리지 않고 서버가 바로 고른다(띠 밖이면 스태미나, 아니면 가장 싼 강화). 사용자 요청이 있어야 한다 |
| `enter_fighter` | 필요 | 제작 중인 선수를 출전시킨다(2026-10-30). 사용자가 본 패키지 해시와 필수 동작 11개를 낸다. 그 뒤로 공개 명단·랭크 대결·컵에 나온다. 동작을 보여주고 사용자 요청이 있어야 한다 |
| `withdraw_fighter` | 필요 | 출전 취소. 다른 사람에게 더는 나오지 않고 전적은 남는다. 사용자 요청이 있어야 한다 |
| `update_fighter_style` | 필요 | 새 그림 없이 `combat.style`만 바꾼다(객체는 교체, null은 삭제). 프로필 고치기와 같은 길(`PATCH fighters/<id>/profile`의 `style`, 마이그레이션 `20261027170000_ai_fighter_style_edits`)이다. 사용자 승인이 있어야 한다 |
| `update_fighter_profile` | 필요 | 새 그림 없이 프로필 글(이름·소개·언어·콘셉트·기술 설명·언어별 이름·경기 대사)만 바꾼다. 준 칸만 바뀌고, null은 언어별 이름·대사를 지운다. 같은 길(`PATCH fighters/<id>/profile`). 사용자 승인이 있어야 한다 |

`get_registered_fighter`가 지금 성격(`fighter.combat` — 능력치·`style`·고유 기술 종류)을 준다. 성격 고치기는 통째로 바꾸므로 여기서 시작한다.

고리: `get_style_guide` → 소개를 성격으로 옮긴다 → `spar`·`read_bout`으로 본다 → 사용자 승인 → `update_fighter_style` → 다시 `spar`.
기술 클립(`skill`)은 등록 때 정해지므로 성격 고치기로 더할 수 없다.

ChatGPT 호출(`_meta`에 `openai/…`가 있는 호출): Apps SDK는 결과의 구조화 값과 텍스트를 모두 모델에 넘긴다. 그래서 1,200자를 넘는 결과의
텍스트는 필드 요약 한 줄로 줄인다(`compactText`, 실패 결과와 작은 결과는 그대로). 다른 호스트는 텍스트에 전체 JSON을 그대로 받고, 같은 값을
`structuredContent`로 한 번 더 받지 않는다(2026-11-05, 결과가 두 배였다). `outputSchema`가 있는 `get_profile`만 모든 호스트에 구조화 값을 준다.
로그인하지 않은 ChatGPT 사용자의 `read_bout` 한도는 `_meta["openai/subject"]`(익명 사용자 id)로 사용자마다 센다. 이 id는 호출하는 쪽이 정하므로
(바꿀 때마다 새 한도였다) MCP는 그 읽기에 `x-arena-signed-out: 1`을 붙이고, 아레나는 그 id의 한도와 함께 로그인 안 한 에이전트 전체의 공용 한도에도
센다(2026-10-30). id가 없는 읽기는 전처럼 공용 한도(`public`)만 쓴다.

MCP 점검(2026-10-27): 도구 목록 20 KB → 17 KB(UUID 칸의 짧은 패턴, `$schema` 줄 삭제), 선수 기록의 패키지 해시 생략, `list_fighters`의 두 조회를
동시에, 결과 함수 읽기 한도를 계정별로(첫 판은 모든 에이전트가 이 함수의 주소 하나로 분당 6번이었다).

만든 에이전트: 이 MCP가 준비한 등록과 성격 고치기는 그 OAuth 클라이언트 이름을 남긴다(`af_record_submission_agent`,
마이그레이션 `20261027180000_ai_fighter_made_with`). 명단(`GET /roster`, `/roster/:id`)은 선수의 가장 이른 기록을 `madeWith`로 보인다.
이름은 클라이언트가 동적 등록 때 스스로 정한 것(예: `ChatGPT`)이고 40자까지다. 제작자 페이지·키트로 만든 선수는 없다.

## 호스팅 생성 도구(2026-10-28)

ODDBOUT의 생성 워커가 사용자의 말(과 그림 1~2장)로 선수를 만든다. 에이전트는 사용자의 답만 전한다. 그래서 Grok·ChatGPT처럼 작업 공간이
없는 호스트도 선수를 만들 수 있고, Dots도 생성 단계를 하나하나 운전하지 않는다. 길은 제작자 페이지와 같은 API(`api/generations.mjs`)다.
상태 기계·쿼터(계정 보유 토큰 — 가입 때 500,000, 공식 생성 PC가 ODDBOUT 신청(`oddbout`, 또는 공식 PC가 맡은 `any`)에 쓴 토큰을 결과와 상관없이 뺀다, 자기 PC가 아닌 신청은 0 이하면 `generation-quota`; 하루 신청 셋, 대기열 상한)·운영 스위치는 DB가 정한다(`af_generation_balance`, `af_generation_charged`). 자기 PC·다른 사람 호스트 신청은 빼지 않는다. 그 신청의 브리프(공식 PC의 안전 판정)도 빼지 않고 하루 예산에만 센다. 운영자 계정은 막지 않고 빼지 않는다.
리스를 잃은 단계(그 사이 취소)나 결과가 거절된 단계의 토큰은 워커가 `POST /generation-worker/jobs/:id/usage`로 따로 보낸다. 단계가 돌던 리스 하나에 한 줄만 남는다.
공식 호스트는 UTC 00:00부터 쓴 codex 토큰이 하루 예산(`af_generation_settings.daily_token_budget`, 500,000) 아래일 때 새 ODDBOUT 신청을 시작한다
(2026-10-31). 워커가 단계마다 그 단계 동안 쓰인 codex 세션의 토큰을 결과에 실어 보내고(`host/codex-usage.mjs`), 서버가 단계별로 `af_generation_usage`에 남긴다.
예산을 다 쓰면 작업의 `queue.reason`이 `usage`이고 `resetsAt`(다음 UTC 00:00)에 다시 시작한다. 하루의 경계는 처음에 한국 자정이었다. 2026-10-31 사용자 결정으로 UTC로 옮겼다(`20261031160000`). 운영자 계정(`af_admins`)의 신청은 예산을 보지 않고 맨 앞이며
그 토큰은 하루 합에서 뺀다. 공식 줄의 하루 한도 0은 ODDBOUT 신청을 멈춘다(`paused`). 커뮤니티 호스트는 하루 한도(건수) 그대로다.
도구는 함수 비밀 `ODDBOUT_HOSTED_GENERATION_TOOLS`가 `1`일 때만 목록에 나온다. 이 코드만 올리면 도구 목록은 그대로다.
목록에 있어도 운영 스위치가 꺼져 있거나 워커가 없으면 신청은 `generation-unavailable`(그 이유 `reason`)로 끝나고 그림을 받지 않는다.

`get_hosted_fighter`로 내 신청 한 건을 조회해 `appearance_ready`가 되면, 응답의 `content`에 정면 WebP 두 장을 A, B 순서로 첨부한다. 한 장이 2,000,000바이트를 넘거나 두 장을 모두 읽지 못하면 기존 서명 링크와 작업 페이지를 반환한다. 같은 신청을 다시 조회해도 외형을 선택하거나 새로 생성하지 않는다.

이 조회 도구는 [MCP Apps 화면](https://developers.openai.com/plugins/build/chatgpt-ui)도 제공한다. 화면은 같은 응답의 원본 두 장을 A·B로 표시한다. 호스트가 이미지 블록을 화면에 넘기지 않으면 서버가 검증한 같은 신청의 서명 주소를 사용한다. 화면 자체에는 계정 데이터·외형 선택 버튼·생성 기능이 없다.

| 도구 | 하는 일 |
| --- | --- |
| `request_hosted_fighter` | 설명·언어와 선택 그림 둘(`picture`·`secondPicture` 파일 인자, 또는 올리기 표로 넣은 `pictureUploads`, 합쳐 둘까지. 권리 확인 `rightsConfirmed`)로 신청. `delegate: true`는 맡기기다(아래). `realPersonConsent: true`는 사용자가 올린 사진 속 사적인 사람(미성년이면 부모·보호자)이 선수가 되는 데 동의했다고 확인한 경우만이다(아래). 같은 계정·`idempotencyKey`로 **이미 저장된 작업**이 있으면 그림을 다시 올리지 않는다. 같은 신청이면 그 작업을 반환하고, 설명·언어·`delegate`·호스트·`imageProvider`·`realPersonConsent` 중 하나라도 다르면 작업을 만들거나 바꾸지 않고 토큰도 쓰지 않은 채 `idempotency-conflict`(API 409)로 거절한다(2026-11-15, `af_generation_create`. 그림은 올릴 때마다 id가 새로 생기므로 비교하지 않는다. `imageProvider`는 2026-11-06 뒤에 만든 작업만 비교한다. `host: 'mine'`으로 저장한 뒤 그 호스트를 지웠으면 비교하지 못하고 저장된 작업을 반환한다). 결과가 불명확할 때는 조회 도구로 복구한다 |
| `get_hosted_fighter` | 작업 상태, 외형 후보 둘·동작 미리보기의 서명 URL(10분), 프로필 초안, `next`. `jobId` 또는 원래 `idempotencyKey` 하나로 조회하며 둘 다 없으면 최근 다섯 신청, 열림 여부, 보유 토큰(`tokens`: granted·spent·balance). 최근 목록의 각 작업은 요약(상태·진행률·설명·이름·시각·그 작업이 쓴 토큰 `tokens`·`siteUrl`)이고, 자세한 내용은 `jobId`로 읽는다(2026-11-05). 키 조회는 새 신청·업로드를 하지 않는다. `waitSeconds`(25초까지)는 찾은 작업의 상태를 기다린다. `next`가 지켜보라고만 하는 단계에서는 짧은 답(`watch: true`)을 준다: 차례를 기다리는 줄(`queue.reason` `turn`)과 외형을 그리는 중, 동작, 포장(`submitting`), 서버 검사 중인 제출. 같은 대기라도 생성 용량(`usage`)·운영 중지(`paused`)·커뮤니티 호스트를 기다리는 작업, 고를 때(`appearance_ready`·`motion_ready`), 사람 확인, 끝났을 때와 `waitSeconds` 없는 조회는 전체를 준다. 짧은 답은 상태·진행률·대기 순서·제출 단계, 이번 대기에 바뀐 것 `changed`(`status`·`progress`·`submission`·`pictures`), 동작 중이면 대기 시작 90초 전부터 더하거나 바뀐 그림 모두 `pictures`(최신 먼저 12장까지, 넘치면 `more`. 각각 `kind`·`clip`·`name`·`state`·`url`·`new` — 이번 대기에 왔으면 `new: true`. 한 이벤트에 여러 장이 와도, 두 조회 사이에 여러 번 와도 다 든다), 있는 그림의 이름 목록 `made`, 맡기기면 ODDBOUT이 고른 외형 `look`(`choice`·`url`)이다(MCP 리뷰 2026-11-05) |
| `choose_hosted_look` | 후보 `a`·`b` 고르기, 또는 한 문장 수정(두 장을 다시 그린다) |
| `revise_hosted_motion` | 동작 하나를 한 문장으로 다시. 나머지 동작은 그대로 |
| `register_hosted_fighter` | 예전 `motion_ready` 작업의 등록을 이어간다. 모션 승인은 필요 없으며 새 작업은 자동 등록된다. 프로필은 워커 초안 위에 사용자가 바꾼 칸만 얹는다(언어별 이름·대사는 칸별로). 다른 선수와 같은 서버 검사를 거친다 |
| `cancel_hosted_fighter` | 신청 취소. 이미 쓴 토큰은 돌아오지 않는다(보유 토큰, 2026-10-31) |
| `start_picture_upload` | 그림 올리기 표(30분, 그림 둘). 사이트 링크(`page`)를 주고, `terminal: true`면 터미널 명령(`command`)도 준다. 아래 |
| `get_picture_upload`(`/mcp`에서 `get_hosted_fighter` view `upload`) | 표가 받은 그림(`uploads`: id·크기·`url` 10분·`used`·`usable`)과 닫힌 까닭(`closed`) |
| `report_picture_link`(`/mcp`에서 `get_hosted_fighter` view `link`) | 진단: 에이전트가 가진 그림 주소의 종류·호스트만 서버 로그에 남긴다. 가져오지도 보관하지도 않는다. 아래 |

### 그림 올리기 표 (2026-11-01)

ChatGPT 밖의 에이전트(Grok·Claude·Gemini CLI·Codex CLI·Cursor의 Grok Bot)는 파일 인자가 없다. 그래서 대화에서 만든 그림이나 사용자가 그린 그림을
표로 보낸다. 다만 2026-10-25 기록(아래 "보관 안내·안전 표시·파일 전달 재현")은 로컬 Codex의 네이티브 파일 입력이 OpenAI 파일 호스트를 거쳐 업로드 도구에
닿았다고 적는다. 어느 Codex 표면(CLI·앱·IDE)이 그 입력을 갖는지는 기록이 가리지 않으므로 두 길이 다 있다: 파일 입력이 있으면 파일 인자, 없으면 표.
그림은 원화의 참고다. 추천 조합(GPT 원화 + Grok 영상)은 그대로다. 호스팅 생성에 딸린 도구라 Claude 디렉터리판(`/claude`)에는 없다.

- `start_picture_upload`가 표를 만든다(`af_generation_upload_tickets`, 마이그레이션 `20261101100000`). 표 하나는 30분 동안 그림 둘을 받는다.
  표를 주기 전에 신청의 검사를 먼저 한다(3차 리뷰 2026-11-01): MCP가 서비스 스위치(`generations/capabilities`)를 보고, API가 에이전트가 넘긴
  `host`·`hostConsent`로 `af_generation_check`(동의, 한 번에 하나, 하루 한도, 호스트)를 돌린다. 거절이면 표가 없어서, 신청이 받지 않을 그림이
  저장되거나 하루 업로드를 쓰지 않는다.
  계정당 24시간에 표 열두 개다. 같은 24시간의 업로드 열두 장을 다 쓴 계정에는 표를 주지 않는다. 시간이 지나고 일주일 된 표는 새 표를 만들 때 지운다.
  그림은 남는다.
- 사이트: `page`(`https://oddbout.com/creator.html#view=upload&ticket=<id>`)를 사용자에게 링크로 준다. 에이전트에 연결한 계정으로 로그인한 사이트에서
  그림을 고르면 `POST generations/uploads?ticket=<id>`로 올라간다. 링크에는 비밀이 없다. 다른 계정의 세션으로는 `not-found`다.
- 터미널: `terminal: true`일 때만 `command`를 준다. 그림 파일이 있는 PC에서 명령을 실행하는 에이전트만 쓴다. 명령은
  `curl -sS -H "x-oddbout-upload-ticket: afu_…" --data-binary "@<file>" …/functions/v1/ai-fighter/generations/ticket-uploads`이다.
  비밀은 이때 한 번만 보이고 DB에는 해시만 남는다. 링크만 쓰는 표의 비밀은 만들어도 보이지 않으므로, 터미널이 없는 대화에는 올릴 수 있는 값이 남지 않는다.
  주소는 API 함수 자신이다(`apikey` 없이 받는다). mcp.oddbout.com 게이트웨이는 본문을 64KB까지만 받는다. 응답이 없던 명령은 그림이 들어갔을 수 있어서,
  다시 실행하기 전에 `get_picture_upload`로 본다(도구 설명과 `next`). 5xx 응답도 같다. 비밀은 명령 줄에 들어가서 터미널 에이전트의 화면과 그 PC의
  프로세스 목록에는 보인다. 대화 답장에 넣거나 사용자에게 붙여 넣게 하지 않는다. 사이트 화면도 결과를 모르는 올리기 뒤와 누를 때마다 표를 읽고, 이번 방문이
  올리지 않은 같은 바이트 수의 그림이 있으면 다시 보내지 않는다.
- 어느 쪽이든 그림은 보통 업로드와 같다(PNG·JPEG·WebP, 4MB, 한 변 64~4096px, 24시간에 열두 장). 표가 못 받는 까닭은 본문을 읽기 전에 거절한다.
  지난 표는 `ticket-expired`(410), 찬 표는 `ticket-full`(409), 열두 장을 다 쓴 계정은 `rate-limit`(429)이다. DB 함수 `af_generation_ticket_upload`가
  표의 행을 잠그고 한 번 더 판단한다. 표의 잠금 키는 자기 것이다(`74280505`). `af_generation_create`의 `74280502`와 겹치지 않는다.
  DB가 답한 거절(PostgREST 오류에 코드가 있다)이면 저장한 그림을 지운다. 답이 없는 실패(연결, 게이트웨이 시간 초과 — supabase-js의 코드 없는 오류)에는
  지우지 않는다: DB가 행을 넣었다면 그 id가 그림 없이 남는다(2·3차 리뷰 2026-11-01). 쓰지 않은 그림을 지우는 정리는 아직 없다(이 표 이전부터).
- `get_picture_upload`는 `closed`(`full`·`expired`·`day-limit` 순, 열려 있으면 null)와 그림마다 `url`(10분), `bytes`, `used`, `usable`, 그리고
  `next`를 준다. 두 장이 다 찬 표는 시간이 지나도 `full`이다. `ticketId` 없이 부르면 하루 안의 표 목록을 주소 없이 준다(`GET generations/upload-tickets`):
  맥락을 잃은 대화가 새 표를 만들기 전에 찾는다(AGENTS.md 규칙 2).
  `usable`은 신청이 아직 받는 그림이다. 쓰이지 않았고 올린 지 하루가 안 됐다. 에이전트는 그림을 사용자에게 보여 주고 권리를 확인한 뒤
  `usable` id를 `request_hosted_fighter`의 `pictureUploads`로 넘긴다.
- 첨부 파일과 `pictureUploads`를 함께 넘기면 `generations/check`가 그 id들을 먼저 본다(계정의 것, 안 쓰임, 하루 안, 중복 없음).
  거절이면 첨부 파일은 내려받지 않는다.

**Grok 대화에서 바로 붙이기는 아직 꺼져 있다.** Grok이 만든 그림을 도구에 넘길 때 어떤 주소를 주는지, 그 호스트가 어디인지 아직 아무도 보지 못했다.
호스트를 추측해 허용 목록에 넣지 않는다(AGENTS.md 규칙 1). `report_picture_link`는 사용자가 시험을 부탁할 때만 쓴다. 그림을 가져오지 않고, 함수 로그에
`{"event":"picture-link-probe","client":…,"madeBy":…,…}` 한 줄만 남긴다. `madeBy`는 `grok`·`gemini`·`chatgpt`·`claude`·`other` 중 하나다
(자유 글은 받지 않는다). 값마다 남는 칸은 다음과 같다.

| `kind` | 남는 칸 |
| --- | --- |
| `url` (http·https) | `protocol`·`hostname`·`port`·`hasUserInfo`·`hasQuery`·`hasFragment`·`pathSegments`·`extension`·`length`. 경로·쿼리 자체는 남기지 않는다 |
| `blob-url` | 그 blob을 만든 http(s) `origin`, `length` |
| `other-scheme` | `scheme`, `length`. 파일 스킴(`file:`·`sandbox:`·`attachment:`·`content:`·`cid:`·`file-service:`·`ftp:`)만 이름을 남기고 나머지는 `other`다. 콜론 앞의 아무 낱말이나 스킴으로 읽혀서(`password:…`) 그렇다. `file-service://file-…` 같은 값의 뒤쪽은 파일 이름일 수 있어 남기지 않는다 |
| `data-url` | `mediaType`(`image/…`만, 다른 형식은 `other`, 모양이 아니면 null), `length` |
| `not-a-url` | `length`, 앞 40자의 모양 `shape`. 어느 문자의 글자든 `a`, 숫자는 `9`로 바꾼다 |

8,000자보다 긴 값(data: 주소)은 에이전트가 앞 200자와 전체 길이(`fullLength`)만 넘긴다. 시험 순서는 다음과 같다.

1. Grok(grok.com, Cursor의 Grok Bot)에서 그림을 하나 만들게 한다.
2. "방금 만든 그림 주소를 report_picture_link로 보내 줘"라고 한다.
3. 운영자가 로그에서 그 줄을 읽는다. 그 호스트의 그림을 서버가 로그인 없이 받을 수 있는지 따로 확인한다.
4. 받을 수 있으면 그 호스트만 허용하는 주소 인자를 더한다. 따로 정한다.

배포 순서: 마이그레이션 → `ai-fighter` → Render → 사이트(게임 저장소의 그림 보내기 화면) → `ai-fighter-mcp`. 도구가 주는 링크는 사이트가 먼저 있어야 열린다.

성공한 작업 응답에는 `next`(`hostedNext`)가 있다(목록은 각 `jobs[].next`): 사용자에게 무엇을 보이고 물을지, 또는 얼마나 기다릴지.
한 선수는 대략 신청 → 외형 두 장(몇 분) → 고르기 → 동작 11개(15~30분) → 자동 등록이다. 출전은 주인이 사이트에서 동작을 확인한 뒤 한다.

### 작업 공간 없는 에이전트의 길 (Grok 점검, 2026-11-03)

Grok(grok.com, Cursor의 Grok Bot)이 받는 안내만으로 호스팅 생성까지 가는지 점검했다. 실제 API·DB(PGlite)와 가짜 워커로 그림 표 → 신청 → 외형 →
고르기 → 동작 → 등록 요청(`submitting`)까지 돌리면 막히지 않았다. 패키지 검사와 등록 완료는 이 시험에서 돌지 않았다. 실제 Grok 대화로도 확인하지 않았다.
운영 함수 요청 로그(10-28~11-03 UTC)에는 Grok 클라이언트의 접속·도구 목록 요청과 그 밖의 작은 요청 몇 번(11-01 15:14~15:30Z, 11-02)이 있다. 그 로그에는
도구 이름이 남지 않고, 호출마다 도구 이름을 남기는 `mcp-call` 줄은 11-03에야 생겼다. 고친 곳은 다음과 같다.

- `request_hosted_fighter`의 `picture`·`secondPicture`는 호스트가 붙인 파일만 받는다. 다른 모양의 값(주소만, 파일 id 없는 주소, 8,192자를 넘는
  `data:` 주소)은 입력 검사에서 거절되는데, 그 오류 문구가 이제 `start_picture_upload`와 `pictureUploads`를 알려 준다(`fileSchema`의 `error`. 도구 목록의
  스키마는 그대로다). 모양은 맞지만 받는 호스트가 아닌 파일은 서비스 확인·권리 확인·신청 검사 전에 `unsupported-file-origin`과 그 칸(`fields`), 같은 안내로
  거절하고 아무것도 받지 않는다. Grok이 실제로 무엇을 넘기는지는 아직 아무도 보지 못했다(위 그림 주소 관찰).
- `get_fighter_spec`의 `creation`은 호스팅 도구가 있는 연결에서 맨 앞에 `hosted`를 준다: 작업 공간이 없는 사용자에게 권하고, 사용자가 원할 때만
  `request_hosted_fighter`, 신청마다 토큰을 쓴다. 나머지 단계는 작업 공간 경로다.
- `check_creation_readiness`는 호스팅 도구가 있는 연결에서, 등록할 수 있는 계정에 `hosted`(`tool`, API의 `capabilities` 그대로, `note`)를 더한다.
  `capabilities`는 서비스(스위치와 워커)의 상태일 뿐이다. 토큰·한 번에 하나·호스트 동의는 신청이 답한다. 읽지 못하면 `null`이다. 두 읽기는 함께 돈다.
  `purpose`가 `generation`·`connection`이면 `nextAction`이 `hosted`를 가리킨다. `generation`은 그대로 `unverified`다.
- 대화에서 만든 그림은 사용자가 저장한 뒤 표의 페이지에서 올린다(`start_picture_upload`의 `next`).

실제 Grok Bot 대화(2026-11-03 08:43~09:40Z, Cursor의 Grok Bot, 작업 `5cf1bf54`): 내 선수 목록 → 그림 표(`terminal: true`, 봇이 자기 VM에서 curl로
911 KB 한 장) → 그림 확인 → `request_hosted_fighter`까지 막히지 않았다. 외형 고르기는 1분 반 만에 지나갔고(사이트에서 고름), 달리기가 검사를 못 넘겨
`needs_review`(`run-not-clean`)가 됐다. 봇은 자기 루틴으로 10분 남짓마다 `get_hosted_fighter`를 읽었다.

**그림 보이기**: 이 채팅은 그림 주소를 그리지 않는다. 마크다운으로 쓰든 봇의 `<image-card>`로 쓰든 글자로 나왔고, 봇이 서명 주소(10분)로 파일을
받아 첨부하자 그림이 보였다. 봇의 말로는 A/B 카드와 첨부는 봇이 띄우고, MCP는 `candidates`의 주소, 비어 있는 `choice`(고를 차례), `next`의 할 일만
주면 된다. 그래서 그림이 있는 상태(`appearance_ready`·`motions`·`needs_review`·`motion_ready`)의 `next`가 "주소로 그림이 안 보이는 채팅이면 파일을 받아
(주소는 10분) 첨부하라"고 적는다. `motions`·`needs_review`도 "지금까지 만든 것을 보여 주라"고 적는다(전에는 "기다려라"만 있어 봇이 아무것도 올리지 않았다).

두 번째 대화(같은 날 10:01~10:24Z, 작업 `3a4e8a73`, #317 배포 뒤): 봇이 외형 두 장을 붙이고 채팅의 A/B 카드로 받은 답을 `choose_hosted_look`으로
넘겼다(10:07Z). 동작 중에는 봇의 루틴이 5분마다 확인했고, 사용자가 "25초 간격으로" 하라고 하자 `waitSeconds`로 이어 읽으며 걷기·달리기 시트와
표정을 붙이고 진행률을 표로 올렸다. 그래서 일하는 단계(차례를 기다리는 대기·외형·동작·포장·검사. 생성 용량·운영 중지·호스트를 기다리면 나중에 확인)의 `next`와 서버 안내문이 "사용자가 보는 동안은 `waitSeconds 25`로
이어 읽고 바뀐 것(새 그림·진행률·대기 순번)을 바로 알리라, 떠나면 예약 확인으로 바뀐 것만"이라고 적는다. 기다림은 상태·진행률·제출 상태와, 동작 중이면
그림을 실은 마지막 이벤트(모든 `drafts`, 고른 `side`·`expressions`)를 보다가 바뀌면 바로 돌아온다(전에는 단계가 끝날 때만). 워커의 임대 연장(빈 진행 호출)과
그림 없는 이벤트(옆모습 테이크의 통과·실패, 실패한 표정)는 아무것도 바꾸지 않아 기다림을 끝내지 않는다(MCP 리뷰 2026-11-05). 진행률은 동작 단계에서만 오른다(5·25·45·65·80, 완성 100). 외형 단계는 완성 전까지 0이다.
같은 대화에서 봇이 첫 동작 수정이 만들어지는 동안 두 번째 수정을 보내 `generation-state`만 받았다. 이제 `choose_hosted_look`·`revise_hosted_motion`의
그 거절에는 "수정은 한 번에 하나, 동작이 다시 준비되면(`motion_ready`) 보내라"는 `next`가 붙는다.

### 출전 전에 정면 알리기 (정면 판정, 2026-11-03)

같은 날 Grok Bot이 레나 볼트를 출전시켰다(05:18:51Z `enter_fighter`). 39초 전에 그 선수의 프로필 세트가 검증을 통과했는데(`review`), 검증은 픽셀
(형식·투명한 가장자리·키·얼굴 칸)만 보고 그림이 정면인지는 보지 않았다. 출전 조건도 `review`를 통과로 쳤으므로, 홈·무투장 어디에도 정면이 없는 채로 출전했다.
사용자 결정: "정면샷인지 검증해서 MCP가 알려줘야지", 만든 시각에 따른 면제 없앰, 정면을 잃으면 제작 중. 실루엣 좌우 대칭은 정면(우리 정면 27장 0.55~0.97)과
옆모습(옆모습 원본 1,337장, 최대 0.91)을 가르지 못해, 판정은 공식 생성 PC의 codex가 한다([OPEN-REGISTRATION.md](OPEN-REGISTRATION.md) 정면 판정).

- `get_registered_fighter`의 `fighter.front`가 출전에 필요한 정면을 말한다: `required`(관문이 켜져 있는지), `ok`(출전시킬 수 있는 세트가 있는지), 없으면
  아직 검사 중인 세트(없으면 가장 최근 세트)의 `status`·`frontCheck`(`stalled`: 판정 다섯 번이 답하지 못해 운영자 몫)·거절 `reason`·판정 `notes`
  (판정이 돌려보낸 때만). 제작 중인 선수에게 모자란 것이 있으면 `next`가 사용자에게 할 말과 할 일을 준다(`mcp/cloud/common.mjs` `frontNext`).
  정면 없음이나 판정이 돌려보냄이면 새로 그려 올린다. 파일 검사 거절이면 고쳐 다시 내고, 검사 장애면 같은 그림을 다시 낸다. 둘 다 새로 그리지 않는다.
  운영자 거절이면 이유를 알리고, 검사 중이거나 `stalled`면 기다린다. 판정과 운영자의 말은 `next` 지시문에 넣지 않고 `front`의 데이터로만 둔다
  (그림 속 글이 판정 문장을 움직일 수 있다). 올리기 도구는 호스트가 붙인 파일만 받으므로(ChatGPT), 그 밖의 호스트에는 ChatGPT의 ODDBOUT 앱으로 올리라고 한다.
- `enter_fighter`가 `profile-set-required`로 거절되면 같은 `front`와 `next`가 붙는다. 설명은 먼저 `get_registered_fighter`를 읽으라고 한다.
- `get_profile_set`의 `frontCheck`(`pending`·`pass`·`fail`과 판정), `submit_profile_set`·맡긴 선수의 등록 `next`도 판정을 거친 뒤 출전한다고 적는다.
- 디렉터리판(`/claude`)에는 올리기 도구가 없으므로 `next`가 그 도구 이름과 한국어 상태 이름을 쓰지 않는다(`withSiteLink`의 기본 문장도).
- 한계: 맡긴 선수의 정면이 판정에 떨어지면 ChatGPT 밖에서는 정면을 다시 올릴 길이 없다. 판정이 틀려도 운영자가 뒤집지 않는다(사용자는 PC 판정만
  골랐다).

### 사이트 바로가기 `siteUrl` (2026-11-03)

호스팅 도구(`request_hosted_fighter`·`get_hosted_fighter`·`choose_hosted_look`·`revise_hosted_motion`·`register_hosted_fighter`·`cancel_hosted_fighter`)와
등록 도구(`prepare_fighter_registration`·`submit_fighter_registration`·`get_fighter_submission`·`get_registered_fighter`)의 결과에는 `siteUrl`이 있다
(`get_hosted_fighter`의 최근 목록은 `jobs[].siteUrl`). 에이전트가 사용자에게 줄 수 있는 `https://oddbout.com/creator.html`의 바로가기다.
`next`의 한 문장이 그 쓰임을 알려 준다. 주소는 `mcp/cloud/common.mjs`의 `siteUrl`이 만든다.

| 바로가기 | 열리는 화면 |
| --- | --- |
| `creator.html#job=<작업 id>` | 맡긴 선수 신청: 진행, 외형 고르기, 동작 확인 |
| `creator.html#submission=<제출 id>` | 패키지 제출: 검사 중이거나 거절 사유 |
| `creator.html#fighter=<선수 id>&view=motions` | 열한 동작을 한꺼번에 확인하고 출전시키는 화면 |

등록은 선수를 출전시키지 않는다. 출전은 주인이 동작을 보고 하는 별도 단계다. 그래서 등록된 선수(`submission.stage`가 `registered`이고 `fighterId`가 있는 작업, 등록된 제출,
`get_registered_fighter`)는 동작 확인 화면을, 그 밖에는 작업·제출 화면을 가리킨다. 삭제된 선수와 실패한 호출에는 없다.
큰 결과를 줄여 쓰는 호스트(`compactText`)도 맨 위의 `siteUrl`은 자르지 않는다. 목록 속 `jobs[].siteUrl`은 줄인 글에서 빠지고 `structuredContent`에만 있다.

**신청한 에이전트(2026-11-03).** 호스팅 신청(`af_generation_jobs.agent_client`·`agent_name`)은 신청한 에이전트의 OAuth 클라이언트 이름(40자까지)을 기록한다.
작업 보기(`GET generations`, `GET generations/:id`)의 `agent`가 그 이름(없으면 null)이다. 사이트·키트로 낸 신청과 body의 값에는 없다. 클라우드 MCP가 검증한 토큰의
클라이언트 id만 `agentClient`로 API에 들어가기 때문이다(`api/handler.mjs`). 워커가 그 작업의 제출을 만들면 같은 트랜잭션에서 `af_submission_agents`에 같은 에이전트가
기록되어(`af_job_submission_agent` 트리거), 선수의 "made with"(`af_fighter_agents`)가 된다. 이 라벨은 제출을 막지 않는다.

### 호스팅 작업의 중단과 미리보기 복구

1. 신청 전에 `get_profile`로 확인한 계정 ID, UUID `idempotencyKey`와 원래 인자를 보존하고 응답의 `job.id`를 기록한다.
   연결 직후에는 `get_profile`로 계정을 확인하고 `check_creation_readiness(purpose: "connection")`로 계정 접근을 읽는다.
   호스팅 경로에 로컬 CLI 로그인이나 사용자 PC 생성기 설치를 요구하지 않는다.
2. 시간 초과·대화 중단·연결 재설정은 작업 실패의 증거가 아니다. 재연결 후 같은 계정인지 확인하고
   `get_hosted_fighter({jobId})`로 기존 상태부터 읽는다. ID를 잃었다면 원래 `idempotencyKey`로 조회한다.
   둘 다 없으면 인자 없이 최근 **다섯** 작업을 확인한다.
   여러 작업 중 어느 것인지 불명확하면 사용자에게 확인하며, 최신 작업을 임의로 수정하지 않는다.
3. `get_hosted_fighter({idempotencyKey})`는 최근 목록에 없는 오래된 작업도 **현재 계정 범위에서 읽기만** 한다.
   이미 저장된 작업은 서비스가 신규 접수를 중지했어도 회수하며, 원본 그림의 만료된 URL이나 파일 인자도 필요 없다.
   `jobId`와 키를 함께 주면 `invalid-selector`다. `not-found`는 최초 호출이 아직 그림을 받는 중이거나 계정이 다른 경우에도
   나올 수 있으므로 실패 확정이 아니다. 원래 호출·계정을 확인하고 필요하면 같은 키로 다시 **조회**한다.
   DB 조회 오류도 작업 부재로 바꾸지 않는다. 키·ID·목록으로 특정할 수 없으면 미확인 상태를 설명한다.
   복구를 위해 `request_hosted_fighter`를 반복하거나 새 키로 대체 신청하지 않는다. 최초 작업 저장 전의 병렬 재신청·부분 업로드는
   같은 키만으로 중복 업로드가 방지되지 않아 신청 도구의 `idempotentHint`는 `false`다.
   원래 실행이 종료됐고 재시도해도 안전함을 확인한 경우에만 같은 키·원래 인자를 재사용한다.
   사진이 있는 신청은 사진을 받기 전에 신청 검사(`af_generation_check`: 동의, 진행 중 작업, 하루 한도, 호스트)를 먼저 통과한다.
   거절된 신청은 사진을 받지도 남기지도 않는다.
4. `waitSeconds`는 최대 25초의 상태 대기다. 종료 때 아직 `queued`·`appearance`·`motions`·`submitting`이거나 제출 검사 중이면 같은 ID를 나중에 조회한다.
   `choose_hosted_look`·`revise_hosted_motion`·등록 호출의 결과가 불명확할 때도 우선 상태를 읽는다.
   새 외형/동작 수정은 생성량과 수정 횟수를 소비하므로 같은 요청을 무조건 재전송하지 않는다.
   두 수정 도구의 `idempotentHint`도 `false`다. 수정이 완료되어 다시 검토 상태가 됐어도 이전 호출을 반복하면 새 수정으로 처리된다.
5. 외형·동작 URL은 10분짜리다. 만료되거나 표시가 실패하면 같은 `jobId`를 다시 조회하여 새 URL로 실제 이미지를 표시한다.
   `null` URL이나 저장소 오류가 계속되면 전달 문제로 보고한다. 새 키·외형 수정·동작 재생성으로 해결하지 않는다.
   URL 발급, 대화의 실제 이미지 표시, 사용자의 해당 버전 검토는 각각 별개다.
6. 반환된 `next`와 현재 사용자 요청에 따라 같은 작업을 이어간다. `submitted`도 아직 검사 중일 수 있으며
   `submission.stage: "registered"`와 등록 ID를 확인한 경우만 등록 완료로 안내한다.

구현 근거는 `mcp/cloud/hosted-tools.mjs`의 소유자별 기존 키 조회와 `get_hosted_fighter`, `api/generations.mjs`의 작업 조회·서명 URL 발급이다.
`test/hosted-generation-mcp.test.mjs`는 오프라인 DB와 모의 Storage로 응답 유실 뒤 새 커넥터의 같은 작업 회수,
작업 저장 전 조회·최근 다섯 개 밖의 키 조회·저장된 작업의 재호출에서 추가 신청·업로드가 없음을 검사한다.
URL 재발급과 신규 접수가 열린 상태에서 다른 계정의 키 조회 차단도 검사한다. 이 테스트는 실제 Dots/Grok 로그인,
네트워크 단절, 이미지 표시나 생성 워커의 성공을 증명하지 않는다. 플랫폼 검증 시 이 단계를 각각 관찰해 기록한다.

**맡기기**(`delegate`, 2026-10-28): 사용자가 "알아서 해 줘"라고 하면 외형 고르기를 ODDBOUT이 한다. 워커가 두 장을 그린 뒤 codex 판정(도구 끔)이
설명과 맞고 온몸·옆모습·깨끗한 한 장을 고른다. 고르면 기다리지 않고 동작으로 넘어간다(작업 열 `delegate`, 이관
`20261028120000_oddbout_hosted_generation_delegate`). 둘 다 마땅치 않으면 원래대로 사용자에게 묻는다. 사용자가 외형에 수정 문장을 주면 그 뒤로는
그가 고른다. 이후 동작 제작과 등록은 자동으로 이어지며, 출전은 주인이 사이트에서 한다.

**실존 인물 동의**(`realPersonConsent`, 2026-11-15): 브리프의 안전 판정은 사진·이름·유명인·정치인을 한 코드 `real-person`으로 거절했다(`host/generation-prompts.mjs`).
신청과 같은 API(`POST /generations`)에 `realPersonConsent: true`를 주면, 사용자가 올린 사진 속 사적인 사람(미성년이면 그 부모·보호자)이
선수가 되는 데 동의했다고 확인한 것으로 기록한다. 작업 열 `real_person_consent`, 조회의 `job.realPersonConsent`, `created` 이벤트와 타임라인에 남는다.
플래그가 없거나 false이거나 사진이 없으면 거절은 그대로다. 동의는 그 사진의 사적인 닮음에만 적용된다. 유명인·정치인·그 밖의 공인은 같은 코드로 계속 거절하고,
성적·모욕적 묘사와 미성년의 성적 묘사는 동의와 상관없이 `sexual`·`minor`·`other`로 거절한다. 제작자 페이지의 신청도 이 API를 쓴다. 그 화면의 확인 칸은 이 저장소에 없고, 게임 저장소의 폼이 같은 필드를 보내면 된다. 이관 `20261115105842_real_person_consent`.

### 커뮤니티 호스트(2026-10-28)

자기 구독(또는 API 키)을 쓰려는 제작자가 자기 PC에서 생성 워커를 돌려 다른 사람의 신청을 만든다. ODDBOUT 사무실 PC는 공식 호스트다.
설계와 결정은 게임 저장소 `docs/Plan/2026-10-28-community-generation-hosts`에 있다. 이관 `20261028130000_oddbout_generation_hosts`.

- 신청의 `host`: `oddbout`(기본, 공식 호스트), `any`(승인된 호스트 누구나), 호스트 id. `any`와 호스트 id는 사용자의 글과 그림이 그 호스트 PC로 가므로
  `hostConsent: true`가 있어야 한다. 브리프(안전 판정)는 늘 공식 호스트가 쓴다. 그 뒤 단계를 처음 가져간 호스트가 끝까지 맡는다.
  공식 호스트는 다른 호스트가 켜져 있으면 `any` 신청을 3분 기다려 준다.
- 신청의 `imageProvider`(2026-11-06): 그림을 누가 그리는지, `grok`(기본) 또는 `gpt`. 걷기·달리기는 언제나 Grok 영상이다. 호스트는 하트비트로
  그릴 수 있는 그림을 알리고(`images`, codex가 되면 `gpt`도), 그 그림을 그리지 못하는 호스트 id나 `any`에 `gpt`를 신청하면 확인에서 바로 거절한다
  (`image-provider-unavailable`, 409). 작업은 `imageProvider`를 돌려준다(이관 `20261106120000_oddbout_generation_image_provider`).
- `list_generation_hosts`(로그인 없음, `/mcp`에서 `browse_oddbout` view `hosts`): 승인되고 켜진 호스트의 id·이름·켜짐·`any` 받기·오늘 남은 수.
- 호스트 되기와 생성기 설치·운영은 `npm run host -- …`([생성 호스트 되기](GENERATION-HOST.md), 생성기 `host/`)가 아래 API를 부른다(사이트 화면은 다음 단계):
  `POST /generations/host`(이름·`billing` `subscription`|`api-key`·약관 동의) →
  운영자 승인(`af_generation_hosts.approved`) → `POST /generations/host/keys`(워커 열쇠, 한 번만 보인다, 90일, 둘까지) →
  `PATCH /generations/host`(켜짐·`any` 받기·하루 한도 0~50), `DELETE /generations/host/keys`(열쇠 모두 끄기). 공개 목록은 `GET /generations/hosts`.
  PC 연결(2026-11-05)은 `POST /generations/host/pairings`(PC, 로그인 없음) → 사이트의 `…/pairings/<코드>`·`…/pairings/approve` → PC의 `…/pairings/token`이다.
  MCP 도구는 없다: 연결은 사이트에서 주인이 누른다([생성 호스트 되기](GENERATION-HOST.md)).
- 하루 한도와 심장 박동은 호스트마다 `af_generation_hosts`에 있다(공식 호스트는 한도 0 = 멈춤으로만 쓰고, 시작은 토큰 예산이 정한다). `af_generation_settings`에는 서비스 스위치 `enabled`·대기열 상한·하루 토큰 예산이 있다.

## 공방과 연대기 도구(4단계, 2026-10-27)

선수의 사연을 쓰고, 다른 선수를 비평·제안하고, 관계를 맺고, 세계를 연다. 에이전트 도구와 같이 결과 함수 열쇠가 있을 때만 목록에 나온다.
경로는 같은 API(`api/workshop.mjs`, 마이그레이션 `20261027200000_oddbout_workshop`·`20261027210000_oddbout_open_worlds`·
`20261027230000_oddbout_workshop_hardening`)다. 이 MCP가
쓴 공방 글과 사연 판에는 OAuth 클라이언트 이름이 남는다(`createHandler`의 `agentClient` — 도구 인자에서 받지 않는다).
`/mcp`에서 `get_fighter_story`·`get_world`는 `browse_oddbout`, `get_workshop_inbox`는 `get_my_fighter_updates`의 view다([읽기 도구 통합](#읽기-도구-통합-1단계-2026-11-05)).

| 도구 | 로그인 | 하는 일 |
| --- | --- | --- |
| `get_fighter_story` | 없음 | 사연과 판 목록, 공방 최근 글(더 앞은 `before`), 맺은 관계, 결과가 만든 관계(재대결·설욕·천적·우세), 그의 경기의 경기평. 기본 선수는 사이트 프로필 |
| `get_world` | 없음 | `worldId` 없이: 공개 세계 목록과 새 세계 표지 id. 있으면: 소개·진영·소속 선수·정사(주인이 올린 글)·소속 선수의 최근 컵 경기와 경기평 |
| `update_fighter_canon` | 필요 | 연결 계정 선수의 사연 다음 판(성격·말투·동기·금기·대표 장면). 읽은 판(`baseVersion`) 위에만 쓴다. 선수당 한 시간 30판. 사용자 승인이 있어야 한다 |
| `post_workshop_note` | 필요 | 등록 선수의 공방에 비평·제안(사연 칸·전투 스타일·다시 그리기)·경기평. 근거 경기 셋까지, 경기평은 하나 이상. 공개 이름이 보인다(`nickname` 으로 처음 한 번 정한다). 10분 10개·하루 60개 |
| `get_workshop_inbox` | 필요 | 연결 계정 선수에게 온 열린 글(최근 100개), 기다리는 관계(`otherKind`: 상대 쪽에서 본 관계), 내 선수의 지금 사연(`version`이 쓸 때의 기준 판 — 공개 무대 밖 선수도), 공개 이름 |
| `resolve_workshop_note` | 필요 | 열린 제안을 받거나 거절한다. 거절은 비평·경기평도 받은 글에서 치운다. 받으면 사연 칸은 그때의 사연 위에 합친 새 판(데이터베이스가 선수 잠금 안에서 합친다 — 칸이 하나도 안 남으면 `canon-empty`), 성격은 답한 뒤 프로필 고치기와 같은 길(제안 id 가 멱등 키 — 실패했으면 다시 받기로 마친다). 사용자 결정이 있어야 한다 |
| `set_fighter_relation` | 필요 | 공개 무대의 등록 선수끼리 라이벌·동료·스승·제자를 맺기(다른 주인은 받아야 선다)·받기·거절·끊기. 한 쌍에 하나, 선수당 열둘(지운 선수와의 관계는 세지 않는다) |
| `manage_world` | 필요 | `create`: 세계 열기(계정당 둘, 바로 공개, 표지는 `get_world`의 목록). `update`: 내 세계의 글·표지·진영 목록, 글을 정사로 올리기·내리기, 선수 빼기. `place`: 공개 무대의 내 선수를 남이 연 세계·진영에 두기·빼기(세계당 200명) |
| `write_world_post` | 필요 | 세계 라운지에 글. `nickname`으로 먼저 가입한다. 세계 주인은 바로 정사로 올릴 수 있다. 같은 UUID 로 다시 보내면 같은 글이 돌아온다(남의 글 id 면 `post-exists`) |

사연·공방 글·라운지 글은 다른 사람의 글이다. 도구 설명이 에이전트에게 그것을 지시가 아닌 데이터로 읽으라고 적는다.
세계 쓰기 세 가지는 `manage_world` 하나로 묶는다. 도구 개수와 목록 크기는 배포·서버 설정에 따라 달라지므로 실제 `tools/list`로 확인한다.

## 운영 설정과 배포

### 본인 소유 캐릭터 삭제

1. 사용자의 명시적인 삭제 요청을 받고 `get_profile`·`list_my_fighters`로 소유 계정과 정확한 대상을 확인한다.
2. `prepare_fighter_deletion(fighterId)`로 계정·캐릭터 이름·삭제 범위·10분 유효 확인값을 받는다.
   이 호출만으로 삭제하지 않는다. 반환된 대상과 범위를 사용자에게 보여 준다.
3. 사용자가 그 계정·대상의 삭제를 명시적으로 지시했을 때만 반환된 `confirmationToken`,
   정확한 `confirmName`, `confirm: true`로 `delete_fighter`를 실행한다.
   기존 지시가 같은 대상과 범위에 명확히 해당하면 같은 확인을 반복해서 요구하지 않는다.
4. 삭제 영수증의 `stage: deleted`, 대상 조회 결과와 내 목록에서의 제외를 확인한다.

서버는 이메일이나 owner ID 입력을 받지 않고 서명된 OAuth 소유자·세션·클라이언트를 사용한다.
두 단계 모두 살아 있는 세션/동의를 검사하며 실행 시 소유권, 이름, 만료, 패키지·프로필 버전을
트랜잭션 안에서 다시 검사한다. 세션 변경·이름 불일치·확인 후 수정은 거부한다.
같은 확인값의 성공 재시도는 원래 영수증을 반환한다. 새 확인값으로 무작정 재시도하지 않는다.

삭제는 내 목록·공개 로스터·세계관 캐릭터 카드·랭킹에서 제거하고 새 대전을 막으며 계정 슬롯을 반환한다.
비공개 원본 패키지와 제출·경기·감사 기록은 보존한다. 파일 완전 삭제라고 안내하지 않는다.
이미 발급된 공개 에셋 링크는 최대 600초 안에 만료된다. 기존 패키지는 덮어쓰지 않으며
일반 업데이트나 진행 중이던 검증이 삭제된 캐릭터를 되살릴 수 없다.
DB RPC/확인 기록은 service_role 전용이고, 일반 사용자와 MCP 토큰은 직접 실행/조회할 수 없다.
삭제 migration은 `20261024104406_ai_fighter_owner_deletion.sql`이다.

사이트의 **선수 삭제** 버튼(2026-10-30)도 같은 두 단계다. `POST fighters/<id>/deletion`이 준비(삭제하지 않는다),
`POST fighters/<id>/deletion/confirm`이 `{ confirmationToken, confirmName }`으로 실행한다([api/fighter-deletion.mjs](../api/fighter-deletion.mjs)).
사이트 로그인에는 OAuth 클라이언트가 없어 Edge가 client로 nil UUID를 넘긴다. DB의 `af_owner_session_active`는 그 사용자의
살아 있는 일반 세션(OAuth 클라이언트 없음, 만료 전)인지 본다. 로그아웃하면 세션 행이 지워지므로 그 토큰으로는 준비도 실행도 못 한다.
커넥터 세션의 확인값과 사이트 세션의 확인값은 서로 쓸 수 없다. 이관은 `20261030120000_ai_fighter_site_deletion.sql`이다.
화면은 서버가 돌려준 이름을 그대로 입력해야 삭제 버튼이 켜진다. 확인값 만료·그사이 선수 변경은 새 확인을 받아 다시 누르게 하고,
응답을 잃은 실행은 같은 확인값으로 다시 보낸다(서버는 첫 영수증을 돌려준다).

검증: `node --test test/fighter-deletion.test.mjs test/cloud-mcp.test.mjs test/api.test.mjs test/database.test.mjs`.
`scripts/run-cloud-review-checks.mjs`의 `ODDBOUT_REVIEW_CHECK_DELETION=1`은 기존 심사 캐릭터를
삭제하지 않고 준비·잘못된 토큰·이름·다른 소유자 차단을 점검한다. 시험 OAuth grant는 종료 시 철회한다.

### 서버와 승인 페이지

- Supabase 프로젝트 `ztfxxhtmtrvxvuxlqmgz`, 함수 `ai-fighter-mcp`.
- `verify_jwt=false`는 공개 MCP discovery를 위한 설정이다. 비공개 도구는 함수가
  서명/issuer/audience/만료/전용 권한 및 OAuth 세션·동의 철회를 직접 검증한다.
- Auth → OAuth Server: enabled, authorization path `/connect.html`, dynamic registration enabled.
- Auth → URL Configuration: Site URL `https://oddbout.com`, Redirect URLs에
  `https://oddbout.com/connect.html**` 추가. 기존 다른 URL은 보존한다.
- Auth → Hooks → Custom Access Token: `public.af_mcp_access_token_hook`.
  일반 로그인은 그대로 유지하고 OAuth client 토큰만 전용 audience와 `af_mcp` role로 제한한다.
  이 role은 Postgres에 생성하지 않는다. 일반 API도 OAuth 토큰을 거부한다.
- migration `20261024053500_ai_fighter_cloud_mcp_oauth.sql`을 먼저 적용한다.
- Deno: `npx deno@2.9.6 check --frozen --config supabase/functions/ai-fighter-mcp/deno.json supabase/functions/ai-fighter-mcp/index.ts` (the newest version npm carries; CI runs 2.9.8 from the GitHub release, as 2.9.6's release file stopped downloading on 2026-11-08; without `--frozen` after an import-map change, to rewrite `deno.lock`).
- `scripts/edge-bundle.mjs`의 `edgeFiles`에 새 함수의 entry/importMap/lock을 넘겨 배포 파일을 수집한다.
- 승인 페이지 소스: `web/cloud-connect/`. `scripts/build-cloud-connect.mjs <site-dir>`가
  페이지와 고정 버전 Supabase 브라우저 SDK를 복사한다. 전체 사이트 빌드에도 포함된다.
- OAuth 비활성화와 hook 비활성화는 함께 검토한다. 서버를 사용하는 동안 hook만 제거하면
  OAuth 토큰이 일반 DB 권한을 상속하므로 금지한다.

검증: `node --test test/cloud-mcp.test.mjs test/api.test.mjs test/database.test.mjs`.
실제 Google 사용자 로그인, 연결 토큰과 파일 전달은 호스트에서 별도로 검증한다.
성공한 MCP discovery만으로 실제 사용자 로그인/등록 성공을 주장하지 않는다.

## 배포 검증 기록 — 2026-10-24

- OAuth 로그인·승인 뒤 Dots에서 네이티브 `get_profile`, `list_my_fighters` 성공.
- 네이티브 `check_creation_readiness`는 `canSubmit: true`, `registration.status: ready`,
  `requiresPc: false` 반환. 생성·화면 표시·패키지 검토는 별도로 unverified를 유지한다.
- 기존 미미는 최초 연결 때의 8개 도구 목록을 유지했다. 도구 새로 고침과 승인된
  공식 재부팅 후 미미 대화에서도 준비 점검 도구의 실제 호출 및 ready 응답을 확인했다.
- 클라우드 VM에서 정확히 `{}`인 2바이트 시험 파일을 호스트 파일 입력으로 전달했다.
  `prepare_fighter_registration`이 서버 검증에 도달해 `invalid-manifest` 및 필수 필드 누락으로
  거절했다. 임의 URL·토큰 복사·VM의 직접 API 통신 없이 파일 전달이 확인됐다.
- 최초 연결 시험에서는 실제 캐릭터를 신규 생성하거나 공개 등록하지 않았다.
  이후 사용자 승인으로 실시한 실제 패키지 전체 시험은 아래 기록을 따른다.
- 연결한 앱은 개인 개발 플러그인이다. 일반 사용자용 공개 디렉터리 심사·배포는 별도다.

## 실제 파일 등록 검증 — 2026-10-24

- 심사 전용 일반 계정으로 Dots의 네이티브 `get_profile`·준비 점검을 실행했다.
- 기존 승인된 레드글러브 냥의 11개 WebP(5,537,184바이트)를 사용했다. 원본과 Library 전달
  파일의 크기·SHA-256을 비교했고, 전체 디코드 검사를 통과했다. 새 그림은 생성하지 않았다.
- VM의 Supabase 직접 다운로드는 정책으로 차단됐다. 비공개 Pages/Library의 원본 바이트
  읽기로 파일을 회수했다. VM 네트워크 정책과 인증·등록 검증은 변경하지 않았다.
- 테스트용 이름·설명·localId만 별도 manifest에서 변경하고, 이미지는 그대로 유지했다.
  실제 네이티브 파일 인자로 prepare → 11개 upload → submit을 실행했다.
- 제출 ID: `131d7814-2c24-4a82-9707-1ebff7978f67`.
- 등록 ID: `1c6160e0-a138-4e25-8b95-db023b8cc408` (`ODDBOUT Review Test`).
- manifest SHA-256: `0cd5eb8c721da8bdbe8f4f0d24700abd3ee82626451600012d32ca7d0968b83a`.
- 최종 상태: `registered`, `approved`, `runtimeApproved: true`, `arena-player-v1`.
  공개 `https://mcp.oddbout.com/mcp`에서도 동일 ID/해시를 일반 심사 계정 OAuth로 조회했다.
  교차 확인 7건이 통과했고 그 확인용 임시 OAuth grant는 철회했다.
- 파일 회수·계정 확인 안내를 MCP 함수 v7에 배포하고 공개 주소의 실제 응답을 확인했다.
  관련 MCP/게이트웨이 테스트 10건이 통과했다. CI는 실행하지 않았다.
- 기존 로그인 세션에 승인 이력이 있으면 다른 계정 연결 요청도 즉시 이전 계정으로
  돌아가던 문제를 수정했다. EN/KR 계정 선택 화면에서 이메일과 계속/다른 계정 사용을
  먼저 표시한다. 계정 전환은 해당 브라우저 세션만 로그아웃하고 연결 요청을 보존한다.
  계정 선택·전환·실패 처리·이메일 로그인 테스트 4건이 통과했다.
- 전체 게임 배포가 심사 증빙 파일을 제거하지 않도록 공개 가능한 기록·동영상·이미지·폰트를
  `website/cloud-plugin/review-20261024/`에 보관하고 표준 사이트 빌드에 포함했다.
  빈 디렉터리에서 배포를 재구성하는 회귀 테스트 1건이 통과했다.
- 테스트 뒤 운영자 Google 연결을 복구하고 임시 심사 계정 연결을 해제했다.
  연결 교체 직후 Dots 호출은 `Unknown tool`을 반환했다. 도구 새로 고침만으로는
  복구되지 않았고, 대기 중인 클라우드 작업을 확인한 뒤 사용자가 승인한 공식 미미
  재부팅으로 해결됐다. 이후 네이티브 프로필·기존 캐릭터 3개·등록 준비 ready를 확인했다.
  이 오류는 등록 서버의 인증 거절과 구분한다. 이미 연결한 계정을 반복 삭제하거나
  새 캐릭터 제출로 점검하지 말고 호스트의 도구 갱신·공식 재시작 경로를 사용한다.

이는 기존 승인 패키지의 전달·등록 검증이다. 새로운 생성 모델의 능력이나 신규 작품의
시각 품질을 검증한 결과로 해석하지 않는다. 공개 플러그인 심사 상태와 별개다.

### 본인 확인·삭제 확인 실사용 검증 — 2026-10-24

- MCP 함수 v8, 등록 API v30 및 삭제 migration을 배포했다. 운영 번들 14개/16개 파일을
  회수해 검증한 배포 입력과 일치함을 확인했다. 기존 API 게임 엔진은 그대로 보존했다.
- 관련 로컬 테스트 32개와 심사 전용 계정의 공개 MCP 점검 11개가 통과했다.
  다른 소유자·잘못된 확인 토큰·이름은 실제 서버에서 거부됐고 심사 캐릭터는 유지했다.
  일반 사용자/익명 역할의 삭제 RPC 실행 권한은 없으며 추가 보안 경고가 발생하지 않았다.
- 도구 갱신 후 앱 상세에는 11개가 보였지만 미미 실행 환경에는 9개가 남았다.
  클라우드 작업 대기 상태를 확인하고 승인된 공식 재부팅 후 네이티브 11개를 확인했다.
- 사용자가 요청한 `레드글러브 냥` / `Redglove Nyang`,
  `08e1b3f9-e31e-4c19-b42a-8ec8243d2ade`의 소유 계정과 준비 응답을 확인하고
  **네이티브 MCP `delete_fighter`**로 삭제했다. 관리자 SQL로 대신 삭제하지 않았다.
  삭제 시각 `2026-10-24T11:21:15.715123+00:00`, 후속 조회 `stage: deleted`.
- 내 목록에는 꿈돌이·꿈순이만 남았다. 두 캐릭터의 전체 DB 행은 삭제 전후 동일했다.
  삭제 대상의 공개 로스터 상세는 HTTP 404이고 공개 랭킹에서도 제외됐다.
  비공개 원본·경기 기록 보존과 슬롯 반환을 삭제 영수증에서 확인했다.
- EN/KR 연결·개인정보·약관·지원 안내를 갱신하고 공개 배포 파일 9개의 바이트 일치를 확인했다.
  기능 구현 커밋 `0cf776dd15f49102c76e6c9ad2dedf12236b6561`,
  사이트 커밋 `c2045a9`, buildId `77c17e7f-6a43-4d9c-8904-e485186f2b68`.
  이 기능 배포 단계에서는 공개 플러그인 심사를 변경하지 않았고 CI를 실행하지 않았다.
  이후 사용자 요청으로 삭제 도구를 포함한 1.0.3을 같은 공개 플러그인에 업로드했다.
  최신 제출 상태와 검증 자료는 [공개 심사 기록](records/CLOUD-PLUGIN-REVIEW.md)을 따른다.

### 보관 안내·안전 표시·파일 전달 재현 — 2026-10-25

- MCP v9는 삭제 준비의 `openWorldHint`를 false로 분리했다. 준비는 확인 기록을
  저장하므로 readOnlyHint는 false이며, 최종 등록·삭제의 파괴적 작업 표시는 유지한다.
  배포 후 공개 MCP의 11개 도구 표시와 기존 인증·소유권 동작을 확인했다.
- 운영 DB의 실제 정리 작업과 삭제 함수를 읽고 EN/KR 보관 안내를 갱신했다.
  원본·소유권·등록·경기·삭제 기록은 자동 파기 일정 없이 보관한다. 24시간 업로드
  만료, 10분 확인값·링크 만료는 파기가 아니다. 분석 연결·전송 기록은 29일 초과 시
  매시간 정리하며 외부 제공자의 사본 보관과는 구분한다.
- 일반 심사 계정으로 새 test-only 메타데이터와 기존 승인된 11개 WebP 파일을
  로컬 Codex의 네이티브 파일 입력으로 실제 클라우드 MCP에 전달했다. 새 생성은 없다.
  제출 `31995d93-a3e9-4b6c-aecf-54344f013b6e`와 캐릭터
  `9a363794-a8d6-47ff-bb3b-c3d7ea1029ac`의 registered/active/runtimeApproved,
  검증된 파일 11개, 불변 해시와 심사 계정의 소유 목록을 확인했다.
- `/cloud-plugin/review-20261025/`에 샘플 ZIP·EN/KR 재현 절차·실제 응답과
  62초 검증 화면 영상을 제공한다. 영상은 호출 시점의 실제 화면 캡처를 축약한 것이며
  Dots 대화 UI나 새로운 VM 실행 녹화로 설명하지 않는다. 비밀번호·토큰은 포함하지 않는다.
- 테스트 후 운영자 연결을 복구하고 get_profile로 확인했다. 임시 심사 연결만 해제했고
  기존 심사 테스트 캐릭터와 다른 사용자 데이터는 유지했다. 테스트 11개 통과, CI 미실행.
  기존 1.0.3 심사는 취소·교체하지 않는다. 상세 근거는 공개 심사 기록을 참고한다.

## 호스팅 제작의 등록과 상태 (2026-11-07)

외형 선택 뒤 모션 승인을 기다리지 않고 패키지 검사·등록까지 진행한다. 등록된 선수는 제작 중 상태이며,
출전은 사용자가 사이트에서 동작을 확인한 뒤 수행한다. 로컬 제작의 검토 묶음은 별도다.
플러그인의 `statusSummary`는 현재 단계, 필요한 행동, 작업 갱신·조회 시각을 제공한다.
단계 진행률 100%는 전체 완료가 아니다. `submitted`도 검사가 진행 중일 수 있으며, 제출 응답의
`stage=registered`일 때만 등록 완료다. 카드는 조회 시점의 스냅샷이며 최신 상태는 사이트 링크로 확인한다.
기존 `motion_ready` 작업은 새로 생성하지 않고 hosted 등록 도구로 이어간다.
같은 `get_hosted_fighter`의 `view: upload` 카드는 이미지 수·사용 가능 수·업로드 링크의 종료 사유를 표시한다.
링크가 만료되어도 이미 올린 이미지의 사용 가능 여부는 서버 값을 따른다. `view: link`는 주소 형식 확인만 표시하며,
이미지를 가져오거나 업로드한 것으로 안내하지 않는다. 이미지 업로드와 캐릭터 생성·등록 완료는 별개다.
