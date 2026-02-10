# Chronos: Phase 1 - MVP 핵심 기능 (DB & Auth) 구현 계획 및 실행 기록

## 목표 설명 (Goal Description)
이번 단계는 서비스의 심장인 **데이터베이스(DB)**와 **로그인(Auth)** 기능을 만드는 것입니다. 사용자가 회원가입을 하고 로그인을 해야 자기만의 목표를 저장할 수 있기 때문에 가장 기초적이면서 중요한 단계입니다.

## 사용자 검토 필요 (User Review Required)
> [!IMPORTANT]
> **패키지 설치**: 백엔드에서 비밀번호 암호를 위해 `passlib`, `bcrypt`, `python-jose` 라이브러리를 추가로 설치할 예정입니다.
> **프론트 라이브러리**: 프론트엔드 상태 관리를 위해 `zustand`, API 통신을 위해 `axios`를 설치할 예정입니다.

## 변경 제안 (Proposed Changes)

### 백엔드 (Python FastAPI)
#### [NEW] [backend/app/models/user.py](file:///e:/github/Chronos/chronos-project/backend/app/models/user.py)
- 사용자 정보를 저장할 DB 테이블 설계도(모델)를 만듭니다. (이메일, 닉네임, 비밀번호 등)

#### [NEW] [backend/app/core/security.py](file:///e:/github/Chronos/chronos-project/backend/app/core/security.py)
- 비밀번호를 `****` 형태로 암호화하는 기능과, 로그인 증명서(JWT 토큰)를 발급하는 기능을 작성합니다.

#### [MODIFY] [backend/requirements.txt](file:///e:/github/Chronos/chronos-project/backend/requirements.txt)
- 보안 관련 라이브러리(`passlib`, `bcrypt`, `python-jose`)를 추가합니다.

### 프론트엔드 (Next.js)
#### [NEW] [frontend/src/store/useStore.ts](file:///e:/github/Chronos/chronos-project/frontend/src/store/useStore.ts)
- 로그인한 사용자 정보를 브라우저에 저장해두기 위한 저장소(Zustand Store)를 만듭니다.

#### [NEW] [frontend/src/app/login/page.tsx](file:///e:/github/Chronos/chronos-project/frontend/src/app/login/page.tsx)
- 이메일과 비밀번호를 입력받는 로그인 화면을 만듭니다.

---

## 🛑 실행 기록 (Execution Log) - 백엔드 작업 완료

### 1. 설치 및 설정 (Installation & Config)
다음 파일들을 생성하고 라이브러리를 설치했습니다.
- `requirements.txt`: 인증 관련 라이브러리 추가
    - `passlib`, `python-jose`, `python-multipart`, `email-validator`
- `app/core/config.py`: 환경 변수 불러오기 (`pydantic-settings`)
- `app/db/session.py`, `app/models/user.py`: DB 연결 및 유저 테이블 정의
- `app/core/security.py`: 비밀번호 암호화 및 토큰 생성 로직

**실행한 명령어:**
```bash
# 백엔드 라이브러리 추가 후 재빌드
docker-compose up -d --build backend
```

### 2. 트러블슈팅 (Troubleshooting) - 오류 해결 과정

#### 🚨 문제 1: 비밀번호 암호화 길이 제한 오류
- **현상**: 회원가입 시 `ValueError: password cannot be longer than 72 bytes` 에러 발생.
- **원인**: `bcrypt` 라이브러리의 최신 버전 호환성 문제.
- **해결**: 구글, 애플 등에서 권장하는 최신 알고리즘인 **`Argon2`**로 교체.
    - `requirements.txt`: `passlib[bcrypt]` -> `passlib[argon2]` 로 변경.
    - `security.py`: 암호화 방식을 `argon2`로 설정 변경.

#### 🚨 문제 2: 환경 변수 누락
- **현상**: 서버 실행 시 `ValidationError: Field required [SECRET_KEY]` 에러 발생.
- **원인**: `.env` 파일에는 적었지만, `docker-compose.yml`에서 백엔드 컨테이너로 전달하는 설정을 깜빡함.
- **해결**: `docker-compose.yml`의 `backend` 서비스 환경 변수 섹션에 `SECRET_KEY`, `ALGORITHM` 등을 추가함.

### 3. 검증 결과 (Verification Result)
최종적으로 `signup` (회원가입) API를 테스트하여 성공했습니다.

**테스트 명령어 (성공):**
```powershell
$body = @{ email="argon@test.com"; password="password123"; nickname="ArgonUser" } | ConvertTo-Json; 
Invoke-RestMethod -Uri "http://localhost:8000/api/v1/auth/signup" -Method Post -ContentType "application/json" -Body $body
```
**결과 로그:**
- DB에 User 데이터 저장 성공.
- 200 OK 응답 확인.

---

### 프론트엔드 (Next.js) 작업

#### 4. 라이브러리 설치 (Dependencies)
로그인 상태 관리와 API 통신을 위해 다음 패키지를 프론트엔드 컨테이너 내부에 설치했습니다.
- `zustand`: 전역 상태 관리 (로그인한 유저 정보 저장)
- `axios`: 백엔드 API 호출

**실행한 명령어:**
```bash
docker-compose exec frontend npm install zustand axios
```

#### 5. 로그인 & 대시보드 UI (Login & Dashboard)
- `src/lib/axios.ts`: API 클라이언트 설정 완료.
- `src/store/useStore.ts`: 로그인 상태 관리(Zustand) 구현 완료.
- `src/app/login/page.tsx`: 로그인 페이지 구현 완료.
- `src/app/dashboard/page.tsx`: 대시보드(보호된 라우트) 구현 완료.

**[UPDATE] 추가 요구사항 반영**
- 기본 언어를 **English -> 한국어**로 변경합니다.
- 추후 **설정(Settings)** 페이지를 만들어 언어 변경 기능을 추가할 계획입니다. (Phase 2 예정)

#### 6. 회원가입 UI (Signup)
- `src/app/signup/page.tsx`: 이메일, 비밀번호, 닉네임을 입력받는 회원가입 페이지를 **한국어**로 구현합니다.

### 7. 최종 검증 (Verification)
- **DB 연결 확인**: 컨테이너 내부 쿼리를 통해 실제 User 데이터가 생성됨을 확인했습니다.
- **핫 리로딩 수정**: Windows 환경에서 파일 변경이 감지되지 않는 문제를 `WATCHPACK_POLLING=true`로 해결했습니다.

## ✅ Phase 1 완료
모든 인증 관련 기능(회원가입, 로그인, 대시보드, DB연동)이 정상 작동합니다.



