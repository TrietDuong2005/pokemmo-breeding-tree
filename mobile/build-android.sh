#!/usr/bin/env bash
# Build file APK đã ký của PBTC. Chạy trên GitHub Actions (đã có sẵn Android SDK).
# Cần các biến môi trường: ANDROID_KEYSTORE_BASE64, ANDROID_KEYSTORE_PASSWORD, ANDROID_KEY_ALIAS, ANDROID_KEY_PASSWORD
set -euo pipefail
cd "$(dirname "$0")"

VERSION=$(node -p "require('../package.json').version")
IFS=. read -r MAJ MIN PAT <<< "$VERSION"
CODE=$((MAJ * 10000 + MIN * 100 + PAT))
echo "PBTC Android $VERSION (versionCode $CODE)"

npm install --no-audit --no-fund
node copy-web.js
rm -rf android
npx cap add android

# Phiên bản app
GRADLE=android/app/build.gradle
sed -i -E "s/versionCode [0-9]+/versionCode $CODE/; s/versionName \"[^\"]*\"/versionName \"$VERSION\"/" "$GRADLE"
grep -q "versionCode $CODE" "$GRADLE"

# Biểu tượng PBTC (thay biểu tượng mặc định của Capacitor)
rm -rf android/app/src/main/res/mipmap-anydpi-v26
cp -r res/. android/app/src/main/res/

# Khoá ký app: phải giữ nguyên qua các phiên bản để cài đè được
echo "$ANDROID_KEYSTORE_BASE64" | base64 -d > "$PWD/pbtc-release.p12"

cd android
chmod +x gradlew
./gradlew assembleRelease --no-daemon \
  -Pandroid.injected.signing.store.file="$PWD/../pbtc-release.p12" \
  -Pandroid.injected.signing.store.password="$ANDROID_KEYSTORE_PASSWORD" \
  -Pandroid.injected.signing.key.alias="$ANDROID_KEY_ALIAS" \
  -Pandroid.injected.signing.key.password="$ANDROID_KEY_PASSWORD"
cd ..

mkdir -p dist
cp android/app/build/outputs/apk/release/app-release.apk "dist/PBTC-$VERSION.apk"
rm -f pbtc-release.p12
echo "Xong: mobile/dist/PBTC-$VERSION.apk"
