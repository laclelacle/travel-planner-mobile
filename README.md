# 여행의 조각 — React Native 모바일 플래너

기존 여행 준비 웹 플래너의 Supabase 데이터 구조를 재사용한 React Native + TypeScript 앱입니다. Expo Router의 하단 탭으로 한눈에 보기, 일정, 예산, 입장권, 짐 싸기, 여행 기록을 제공합니다.

Codex로 구현했고, 기능 요구사항 정의와 실기기 검증은 직접 진행했습니다.

> 로그인 전에는 코드에 포함된 가상 `도쿄 여행` 기본 정보와 샘플 준비물이 표시됩니다. 일정·지출·입장권·지난 여행 목록은 비어 있고 예산은 0원으로 시작합니다. 등록된 Google 계정으로 로그인하면 웹 플래너의 현재 여행 데이터를 불러옵니다.

로그인은 개발자 본인 계정만 허용되며, 로그인 후 화면은 아래 탭별 스크린샷으로 확인할 수 있습니다.

## 화면 미리보기

### 1. 한눈에 보기

![한눈에 보기 탭](docs/screenshots/overview.png)

### 2. 일정

![일정 탭](docs/screenshots/plans.png)

### 3. 예산

![예산 요약과 지출 입력](docs/screenshots/budget.png)

#### 총 지출 기록 목록

![예산 탭의 총 지출 기록 목록](docs/screenshots/budget-list.png)

### 4. 입장권

![입장권 탭](docs/screenshots/tickets.png)

### 5. 짐 싸기

![짐 싸기 입력과 진행률](docs/screenshots/packing.png)

#### 준비물 목록

![짐 싸기 탭의 준비물 목록](docs/screenshots/packing-list.png)

### 6. 여행 기록

![여행 기록 탭](docs/screenshots/history.png)

## 구현 기능

- 6개 하단 탭: 한눈에 보기, 일정, 예산, 입장권, 짐 싸기, 여행 기록
- 일정·지출·입장권·준비물 추가와 삭제
- 일정과 입장권 날짜 오름차순 표시
- 원화/엔화 지출 및 KB Pay/엔화 현금 결제 수단 표시
- 준비물 체크/해제, 전체/기내/위탁 필터와 진행률
- 지난 여행의 DAY별 상세 기록 펼치기
- 기존 Supabase Google 로그인과 `travel_data` 연결
- 모바일에서 일정·지출·입장권·준비물을 추가·삭제하고 준비물 체크 상태를 변경하면 웹 데이터에 반영

## Supabase 모바일 리디렉션 설정

Supabase Dashboard의 `Authentication → URL Configuration → Redirect URLs`에 다음 주소를 추가합니다.

```text
travelpieces://google-auth
```
기존 웹사이트 Redirect URL은 삭제하지 않습니다. 모바일 앱에는 Project URL과 Publishable key만 사용하며 `service_role` 키는 넣지 않습니다.

## 프로젝트 구조

```text
src/app/_layout.tsx            앱 공통 데이터·화면 구조
src/app/(tabs)/                6개 하단 탭 화면
src/context/TravelDataContext  로그인, 불러오기, 자동 저장
src/types/cloudTravelData.ts   웹과 공유하는 여행 데이터 타입
src/storage/cloudTravelStorage Supabase 읽기/쓰기
src/components/AppScreen.tsx   모바일 공통 헤더와 카드 스타일
```

## 준비물 — iPhone 기준

- Node.js LTS
- iPhone과 PC가 연결된 동일한 Wi-Fi
- 빠른 확인: App Store의 Expo Go
- iPhone에 독립적인 개발 앱 설치: Apple Developer 계정과 EAS Build

## 설치와 빠른 확인

```powershell
cd travel-planner-mobile
npm install
npm run start:iphone
```

1. iPhone App Store에서 **Expo Go**를 설치합니다.
2. PC와 iPhone을 같은 Wi-Fi에 연결합니다.
3. 위 명령에 표시되는 QR 코드를 iPhone 기본 카메라로 읽습니다.
4. `Expo Go에서 열기`를 누르면 앱이 실행됩니다.

이 프로젝트의 `start:iphone`은 PC 내부 주소 대신 `exp.direct` 터널 주소를 생성합니다. QR을 읽었을 때 Safari가 잠깐 열릴 수 있지만, 페이지의 **Open in Expo Go**를 누르면 앱으로 전환됩니다. QR이 아닌 `localhost` 또는 `http://192...` 주소를 직접 열면 브라우저로만 열리므로 사용하지 않습니다.

## iPhone 개발 빌드 — Windows에서 EAS 사용

Expo Go에서 Google 로그인, Supabase 데이터 불러오기, 6개 탭 표시와 모바일의 추가·삭제·준비물 체크 변경이 웹 데이터에 반영되는 것을 확인했습니다. 개발 빌드는 필수가 아니며, Expo Go와 분리된 독립 개발 앱이 필요할 때 선택할 수 있습니다.

독립 개발 앱을 iPhone에 설치하려면 EAS 클라우드 빌드를 사용합니다. Apple의 기기 등록과 앱 서명 때문에 Apple Developer 계정이 필요합니다.

```powershell
cd travel-planner-mobile
npm install
npx eas-cli@latest login
npx eas-cli@latest build --profile development --platform ios
npm run start:dev-client
```

빌드 과정에서 Expo 계정, Apple 계정 로그인과 iPhone 기기 등록 안내가 나옵니다. 빌드가 끝나면 표시되는 설치 링크를 iPhone에서 열어 개발용 앱을 설치합니다. 이후 PC에서 `npm run start:dev-client`를 실행해 연결합니다.

## Android도 나중에 확인하려는 경우

Android Studio에서 에뮬레이터를 켜거나 실제 Android 기기를 연결한 뒤 아래처럼 로컬 개발 빌드를 설치할 수 있습니다.

```powershell
npx expo prebuild --clean
npx expo run:android
npm run start:dev-client
```

## 직접 확인할 동작

1. Google 로그인 후 웹과 같은 여행 제목과 데이터 개수가 보이는지 확인합니다.
2. 하단의 6개 탭이 모두 열리는지 확인합니다.
3. 일정·지출·입장권을 추가하고 웹을 새로 고쳤을 때 반영되는지 확인합니다.
4. 준비물을 추가·체크하고 진행률이 바뀌는지 확인합니다.
5. 앱을 완전히 종료했다 다시 열어도 Supabase 데이터가 다시 불러와지는지 확인합니다.

## 품질 확인

```powershell
npm run typecheck
npx expo-doctor
```
