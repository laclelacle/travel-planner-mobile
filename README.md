# 여행의 조각 — React Native 모바일 플래너

기존 여행 준비 웹 플래너의 Supabase 데이터 구조를 재사용한 React Native + TypeScript 앱입니다. Expo Router의 하단 탭으로 한눈에 보기, 일정, 예산, 입장권, 짐 싸기, 여행 기록을 제공합니다.

> 저장소에는 가상 폴백 데이터만 포함됩니다. 본인의 Google 계정으로 로그인하면 웹 플래너의 현재 여행을 불러오고 변경사항을 같은 Supabase 행에 저장합니다.

## 구현 기능

- 6개 하단 탭: 한눈에 보기, 일정, 예산, 입장권, 짐 싸기, 여행 기록
- 일정·지출·입장권·준비물 추가와 삭제
- 일정과 입장권 날짜 오름차순 표시
- 원화/엔화 지출 및 KB Pay/엔화 현금 결제 수단 표시
- 준비물 체크/해제, 전체/기내/위탁 필터와 진행률
- 지난 여행의 DAY별 상세 기록 펼치기
- 기존 Supabase Google 로그인과 `travel_data` 전체 현재 여행 동기화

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
cd "C:\Users\최가은\Desktop\최가은\여행\travel-planner-mobile"
npm install
npm run start:iphone
```

1. iPhone App Store에서 **Expo Go**를 설치합니다.
2. PC와 iPhone을 같은 Wi-Fi에 연결합니다.
3. 위 명령에 표시되는 QR 코드를 iPhone 기본 카메라로 읽습니다.
4. `Expo Go에서 열기`를 누르면 앱이 실행됩니다.

이 프로젝트의 `start:iphone`은 PC 내부 주소 대신 `exp.direct` 터널 주소를 생성합니다. QR을 읽었을 때 Safari가 잠깐 열릴 수 있지만, 페이지의 **Open in Expo Go**를 누르면 앱으로 전환됩니다. QR이 아닌 `localhost` 또는 `http://192...` 주소를 직접 열면 브라우저로만 열리므로 사용하지 않습니다.

## iPhone 개발 빌드 — Windows에서 EAS 사용

Expo Go가 아닌 독립된 개발용 앱을 iPhone에 설치하려면 EAS 클라우드 빌드를 사용합니다. Apple의 기기 등록과 앱 서명 때문에 Apple Developer 계정이 필요합니다.

Google OAuth는 안정적인 `travelpieces://` 복귀 주소가 필요하므로 Expo Go가 아니라 이 개발 빌드에서 확인합니다. Expo Go에서는 로컬 체크리스트 UI만 확인할 수 있습니다.

```powershell
cd "C:\Users\최가은\Desktop\최가은\여행\travel-planner-mobile"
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

## GitHub에 올리기 전

`node_modules`, 로컬 Expo 캐시, 자동 생성되는 `android`/`ios` 폴더는 `.gitignore`에 포함되어 있습니다. 원격 저장소 생성과 공개 여부는 직접 결정하세요.
