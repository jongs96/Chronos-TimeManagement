# Chronos: Phase 0 - 환경 설정 계획 (Environment Setup Plan)

## 목표 설명 (Goal Description)
이번 단계의 목표는 Docker Compose를 사용하여 강력한 개발 환경을 구축하는 것입니다. 백엔드(FastAPI), 프론트엔드(Next.js), 데이터베이스(PostgreSQL)를 모두 연결하여 서로 통신할 수 있는 상태로 만듭니다. 본격적인 기능을 만들기 전에 이 기본 인프라(Hello World 상태)가 튼튼한지 검증해야 합니다.

## 사용자 검토 필요 (User Review Required)
> [!IMPORTANT]
> **Docker Desktop 필수**: 사용자님의 PC에 Docker Desktop이 설치되어 있고 실행 중이어야 합니다. 실행되지 않으면 `docker-compose` 명령어가 실패합니다.

> [!NOTE]
> **포트(Port) 설정**: 다음 포트를 사용할 예정입니다.
> - 프론트엔드: `3000`
> - 백엔드: `8000`
> - 데이터베이스: `5432`
> 만약 다른 프로그램이 이 포트를 사용 중이라면 알려주세요.

## 변경 제안 (Proposed Changes)

### 루트 디렉토리 (Root Directory)
#### [NEW] [docker-compose.yml](file:///e:/github/Chronos/chronos-project/docker-compose.yml)
- 서비스 정의: `frontend`(화면), `backend`(서버), `db`(DB).
- 각 서비스가 서로 소통할 수 있는 네트워크(Network)와 데이터를 저장할 공간(Volume)을 설정합니다.

#### [NEW] [.env](file:///e:/github/Chronos/chronos-project/.env)
- 환경 변수 파일입니다. DB 접속 정보, 비밀번호 등의 설정을 담습니다.

### 백엔드 (Python FastAPI)
#### [NEW] [backend/Dockerfile](file:///e:/github/Chronos/chronos-project/backend/Dockerfile)
- Python 3.11 환경을 만듭니다.
- `requirements.txt`에 적힌 라이브러리들을 설치합니다.

#### [NEW] [backend/requirements.txt](file:///e:/github/Chronos/chronos-project/backend/requirements.txt)
- `fastapi`, `uvicorn`, `sqlalchemy` 등 필요한 도구 목록입니다.

#### [NEW] [backend/app/main.py](file:///e:/github/Chronos/chronos-project/backend/app/main.py)
- 서버가 잘 켜졌는지 확인하는 기본 "Hello World" 인사 코드를 작성합니다.

### 프론트엔드 (Next.js)
#### [NEW] [frontend/Dockerfile](file:///e:/github/Chronos/chronos-project/frontend/Dockerfile)
- Node.js 18+ 환경을 만듭니다. (추후 20으로 업그레이드됨)
- Next.js 앱을 실행할 준비를 합니다.

> 참고: `npx create-next-app` 명령어로 Next.js 기본 코드를 먼저 생성한 뒤에 Dockerfile을 추가할 예정입니다.

## 검증 계획 (Verification Plan)

### 자동 테스트
- `docker-compose up --build` 명령어를 실행합니다.
- 로그에 에러 없이 모든 서버가 켜지는지 확인합니다.
- `curl http://localhost:8000/` 접속 시 `{"message": "Hello from Chronos Backend"}` 메시지가 나오는지 확인합니다.
- 브라우저로 `http://localhost:3000` 접속 시 Next.js 환영 화면이 뜨는지 확인합니다.

### 수동 검증
- 프론트엔드 화면이 잘 뜨는지, 백엔드 서버가 죽지 않고 잘 살아있는지 눈으로 직접 확인합니다.
