# React Native Android Build Troubleshooting Guide

## Common Issues and Solutions for `npm run android`

### Prerequisites Check

Before running `npm run android`, ensure you have:

1. **Android Studio installed** with Android SDK
2. **Java Development Kit (JDK) 17** installed
3. **Android SDK Platform Tools** installed
4. **Android Emulator** running or **physical device** connected
5. **Environment variables** properly set

### Environment Setup

Create or update your environment variables:

**Windows (PowerShell):**
```powershell
$env:ANDROID_HOME = "C:\Users\YourUsername\AppData\Local\Android\Sdk"
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
```

**Windows (Command Prompt):**
```cmd
set ANDROID_HOME=C:\Users\YourUsername\AppData\Local\Android\Sdk
set JAVA_HOME=C:\Program Files\Java\jdk-17
```

**macOS/Linux:**
```bash
export ANDROID_HOME=$HOME/Android/Sdk
export JAVA_HOME=/usr/lib/jvm/java-17-openjdk
export PATH=$PATH:$ANDROID_HOME/emulator
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Common Error Solutions

#### 1. **SDK Location Not Found**
```
Error: SDK location not found. Define location with an ANDROID_SDK_ROOT environment variable or by setting the sdk.dir path in your project's local.properties file.
```

**Solution:**
Create `android/local.properties` file:
```
sdk.dir=C:\\Users\\YourUsername\\AppData\\Local\\Android\\Sdk
```

#### 2. **No Connected Devices**
```
Error: No connected devices found.
```

**Solutions:**
- Start Android Emulator from Android Studio
- Connect physical device with USB debugging enabled
- Run: `adb devices` to check connected devices

#### 3. **Gradle Build Failed**
```
Error: Could not determine the dependencies of task ':app:compileDebugJavaWithJavac'.
```

**Solutions:**
```bash
cd android
./gradlew clean
cd ..
npm run android
```

#### 4. **Metro Bundler Issues**
```
Error: Metro has encountered an error
```

**Solutions:**
```bash
npx react-native start --reset-cache
```

#### 5. **Build Tools Version Issues**
Update `android/build.gradle`:
```gradle
buildscript {
    ext {
        buildToolsVersion = "34.0.0"
        minSdkVersion = 21
        compileSdkVersion = 34
        targetSdkVersion = 34
    }
}
```

#### 6. **JDK Version Issues**
Ensure you're using JDK 17:
```bash
java -version
```

#### 7. **Port Already in Use**
```
Error: Metro bundler process exited with code 1
```

**Solution:**
```bash
npx react-native start --port=8082
```

### Step-by-Step Debugging Process

1. **Clean everything:**
```bash
cd android
./gradlew clean
cd ..
rm -rf node_modules
npm install
```

2. **Check device connectivity:**
```bash
adb devices
```

3. **Start Metro bundler separately:**
```bash
npx react-native start
```

4. **In a new terminal, run Android:**
```bash
npx react-native run-android
```

### Android Studio Setup Checklist

1. **Install Android Studio**
2. **Open SDK Manager** (Tools → SDK Manager)
3. **Install required SDK versions:**
   - Android 13 (API Level 33)
   - Android 14 (API Level 34)
4. **Install SDK Tools:**
   - Android SDK Build-Tools
   - Android SDK Platform-Tools
   - Android SDK Tools
5. **Create or start AVD** (Tools → AVD Manager)

### Physical Device Setup

1. **Enable Developer Options:**
   - Go to Settings → About Phone
   - Tap "Build Number" 7 times
2. **Enable USB Debugging:**
   - Settings → Developer Options → USB Debugging
3. **Connect device and run:**
```bash
adb devices
npx react-native run-android
```

### Alternative Commands to Try

If `npm run android` fails, try:

```bash
# Method 1: Direct React Native CLI
npx react-native run-android

# Method 2: Specify device
npx react-native run-android --deviceId=YOUR_DEVICE_ID

# Method 3: Reset cache
npx react-native run-android --reset-cache

# Method 4: Verbose output for debugging
npx react-native run-android --verbose
```

### Common File Locations

**Windows:**
- Android SDK: `C:\Users\YourUsername\AppData\Local\Android\Sdk`
- Java: `C:\Program Files\Java\jdk-17`

**macOS:**
- Android SDK: `~/Library/Android/sdk`
- Java: `/Library/Java/JavaVirtualMachines/jdk-17.jdk/Contents/Home`

**Linux:**
- Android SDK: `~/Android/Sdk`
- Java: `/usr/lib/jvm/java-17-openjdk`

### Still Having Issues?

If none of the above solutions work:

1. **Share the complete error message**
2. **Check your React Native version:**
```bash
npx react-native --version
```

3. **Verify your project structure has:**
   - `android/` folder
   - `package.json` with "android" script
   - `metro.config.js`

4. **Try creating a fresh React Native project to test your environment:**
```bash
npx react-native init TestApp
cd TestApp
npm run android
```

Remember to always run these commands from your project root directory where `package.json` is located!