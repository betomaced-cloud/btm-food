import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = process.cwd();
const ANDROID_APP = path.join(ROOT, 'android', 'app');
const ANDROID_RES = path.join(ANDROID_APP, 'src', 'main', 'res');
const LOGO_SRC = path.join(ROOT, 'public', 'assets', 'aistudio', 'btm_c_transparent.png');
const GOOGLE_SERVICES_SRC = path.join(ROOT, 'google-services.json');
const ORANGE_HEX = '#FF6A00';
const ORANGE_RGB = [255, 106, 0];
const WEB_CLIENT_ID =
  '1082445603077-o7ltl8b29iac1gdodsfccfufcupprdqc.apps.googleusercontent.com';

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function readPng(filePath) {
  const buf = fs.readFileSync(filePath);
  let pos = 8;
  let w = 0;
  let h = 0;
  let ct = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      w = data.readUInt32BE(0);
      h = data.readUInt32BE(4);
      ct = data[9];
    } else if (type === 'IDAT') {
      idat.push(data);
    }
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const bpp = ct === 6 ? 4 : 3;
  const stride = w * bpp;
  const img = Buffer.alloc(w * h * bpp);
  for (let y = 0; y < h; y++) {
    const filter = raw[y * (stride + 1)];
    const rowOff = y * stride;
    const prevOff = (y - 1) * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? img[rowOff + x - bpp] : 0;
      const b = y > 0 ? img[prevOff + x] : 0;
      const c = x >= bpp && y > 0 ? img[prevOff + x - bpp] : 0;
      let val = raw[y * (stride + 1) + 1 + x];
      if (filter === 1) val = (val + a) & 255;
      else if (filter === 2) val = (val + b) & 255;
      else if (filter === 3) val = (val + ((a + b) >> 1)) & 255;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a);
        const pb = Math.abs(p - b);
        const pc = Math.abs(p - c);
        val = (val + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c)) & 255;
      }
      img[rowOff + x] = val;
    }
  }
  return { w, h, bpp, data: img };
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}

function writePng(filePath, w, h, rgba) {
  ensureDir(path.dirname(filePath));
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const raw = Buffer.alloc(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    rgba.copy(raw, y * (w * 4 + 1) + 1, y * w * 4, (y + 1) * w * 4);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  fs.writeFileSync(
    filePath,
    Buffer.concat([sig, makeChunk('IHDR', ihdr), makeChunk('IDAT', idat), makeChunk('IEND', Buffer.alloc(0))])
  );
}

function renderSquareIcon(src, size, padFrac, bgRgb, roundMask = false) {
  const out = Buffer.alloc(size * size * 4);
  const inner = size * (1 - padFrac * 2);
  const offset = size * padFrac;
  const half = size / 2;
  const radius = half;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const o = (y * size + x) * 4;
      if (roundMask) {
        const dx = x + 0.5 - half;
        const dy = y + 0.5 - half;
        if (dx * dx + dy * dy > radius * radius) {
          out[o] = 0;
          out[o + 1] = 0;
          out[o + 2] = 0;
          out[o + 3] = 0;
          continue;
        }
      }
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      const sx = (x - offset) * (src.w / inner);
      const sy = (y - offset) * (src.h / inner);
      if (sx >= 0 && sx < src.w - 1 && sy >= 0 && sy < src.h - 1) {
        const x0 = Math.floor(sx);
        const y0 = Math.floor(sy);
        const fx = sx - x0;
        const fy = sy - y0;
        const sample = (px, py) => {
          const i = (py * src.w + px) * 4;
          const al = src.data[i + 3] / 255;
          return [src.data[i] * al, src.data[i + 1] * al, src.data[i + 2] * al, al];
        };
        const p00 = sample(x0, y0);
        const p10 = sample(x0 + 1, y0);
        const p01 = sample(x0, y0 + 1);
        const p11 = sample(x0 + 1, y0 + 1);
        const lerp = (u, v, t) => u + (v - u) * t;
        const premR = lerp(lerp(p00[0], p10[0], fx), lerp(p01[0], p11[0], fx), fy);
        const premG = lerp(lerp(p00[1], p10[1], fx), lerp(p01[1], p11[1], fx), fy);
        const premB = lerp(lerp(p00[2], p10[2], fx), lerp(p01[2], p11[2], fx), fy);
        a = lerp(lerp(p00[3], p10[3], fx), lerp(p01[3], p11[3], fx), fy);
        if (a > 0.002) {
          r = Math.min(255, premR / a);
          g = Math.min(255, premG / a);
          b = Math.min(255, premB / a);
        }
      }
      if (bgRgb) {
        out[o] = Math.round(r * a + bgRgb[0] * (1 - a));
        out[o + 1] = Math.round(g * a + bgRgb[1] * (1 - a));
        out[o + 2] = Math.round(b * a + bgRgb[2] * (1 - a));
        out[o + 3] = 255;
      } else {
        out[o] = Math.round(r);
        out[o + 1] = Math.round(g);
        out[o + 2] = Math.round(b);
        out[o + 3] = Math.round(a * 255);
      }
    }
  }
  return out;
}

function writeSolidPng(filePath, w, h, rgbaColor) {
  const buf = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) {
    buf[i * 4] = rgbaColor[0];
    buf[i * 4 + 1] = rgbaColor[1];
    buf[i * 4 + 2] = rgbaColor[2];
    buf[i * 4 + 3] = rgbaColor[3];
  }
  writePng(filePath, w, h, buf);
}

if (!fs.existsSync(ANDROID_APP)) {
  console.error('android/ folder not found. Run `npx cap add android` first.');
  process.exit(1);
}

// 1. Copy google-services.json into android/app/
if (fs.existsSync(GOOGLE_SERVICES_SRC)) {
  fs.copyFileSync(GOOGLE_SERVICES_SRC, path.join(ANDROID_APP, 'google-services.json'));
  console.log('Copied google-services.json -> android/app/google-services.json');
}

// 2. Patch strings.xml with exact app name "BTMFood" and Web OAuth client ID
const valuesDir = path.join(ANDROID_RES, 'values');
ensureDir(valuesDir);
fs.writeFileSync(
  path.join(valuesDir, 'strings.xml'),
  `<?xml version='1.0' encoding='utf-8'?>
<resources>
    <string name="app_name">BTMFood</string>
    <string name="title_activity_main">BTMFood</string>
    <string name="package_name">com.btmfood.cliente</string>
    <string name="custom_url_scheme">com.btmfood.cliente</string>
    <string name="default_web_client_id">${WEB_CLIENT_ID}</string>
</resources>
`,
  'utf8'
);

// 3. Patch colors.xml with #FF6A00 everywhere
fs.writeFileSync(
  path.join(valuesDir, 'colors.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="colorPrimary">${ORANGE_HEX}</color>
    <color name="colorPrimaryDark">${ORANGE_HEX}</color>
    <color name="colorAccent">${ORANGE_HEX}</color>
    <color name="ic_launcher_background">${ORANGE_HEX}</color>
    <color name="btm_brand_orange">${ORANGE_HEX}</color>
</resources>
`,
  'utf8'
);

// 4. Create solid #FF6A00 background drawable & transparent 1x1 splash icon (zero square on Android 12+ launch)
const drawableDir = path.join(ANDROID_RES, 'drawable');
ensureDir(drawableDir);
fs.writeFileSync(
  path.join(drawableDir, 'splash_bg.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android">
    <solid android:color="${ORANGE_HEX}" />
</shape>
`,
  'utf8'
);
fs.writeFileSync(
  path.join(drawableDir, 'splash_transparent.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<shape xmlns:android="http://schemas.android.com/apk/res/android">
    <solid android:color="#00000000" />
    <size android:width="1dp" android:height="1dp" />
</shape>
`,
  'utf8'
);

// Replace any Capacitor default splash.png across all drawable* folders with solid #FF6A00 (no square)
for (const entry of fs.readdirSync(ANDROID_RES, { withFileTypes: true })) {
  if (entry.isDirectory() && entry.name.startsWith('drawable')) {
    const splashFile = path.join(ANDROID_RES, entry.name, 'splash.png');
    if (fs.existsSync(splashFile)) {
      writeSolidPng(splashFile, 64, 64, [...ORANGE_RGB, 255]);
    }
  }
}

// 5. Patch styles.xml & values-v31/styles.xml so launch window is pure #FF6A00 with zero square/white circle
fs.writeFileSync(
  path.join(valuesDir, 'styles.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme" parent="Theme.AppCompat.Light.DarkActionBar">
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
        <item name="android:statusBarColor">@color/btm_brand_orange</item>
        <item name="android:navigationBarColor">@color/btm_brand_orange</item>
        <item name="android:windowBackground">@drawable/splash_bg</item>
    </style>

    <style name="AppTheme.NoActionBar" parent="Theme.AppCompat.DayNight.NoActionBar">
        <item name="windowActionBar">false</item>
        <item name="windowNoTitle">true</item>
        <item name="colorPrimary">@color/colorPrimary</item>
        <item name="colorPrimaryDark">@color/colorPrimaryDark</item>
        <item name="colorAccent">@color/colorAccent</item>
        <item name="android:statusBarColor">@color/btm_brand_orange</item>
        <item name="android:navigationBarColor">@color/btm_brand_orange</item>
        <item name="android:windowBackground">@drawable/splash_bg</item>
    </style>

    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:background">@drawable/splash_bg</item>
        <item name="android:windowBackground">@drawable/splash_bg</item>
        <item name="android:statusBarColor">@color/btm_brand_orange</item>
        <item name="android:navigationBarColor">@color/btm_brand_orange</item>
        <item name="windowSplashScreenBackground">@color/btm_brand_orange</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/splash_transparent</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>
</resources>
`,
  'utf8'
);

const valuesV31Dir = path.join(ANDROID_RES, 'values-v31');
ensureDir(valuesV31Dir);
fs.writeFileSync(
  path.join(valuesV31Dir, 'styles.xml'),
  `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <style name="AppTheme.NoActionBarLaunch" parent="Theme.SplashScreen">
        <item name="android:windowBackground">@drawable/splash_bg</item>
        <item name="android:statusBarColor">@color/btm_brand_orange</item>
        <item name="android:navigationBarColor">@color/btm_brand_orange</item>
        <item name="android:windowSplashScreenBackground">@color/btm_brand_orange</item>
        <item name="android:windowSplashScreenAnimatedIcon">@drawable/splash_transparent</item>
        <item name="windowSplashScreenBackground">@color/btm_brand_orange</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/splash_transparent</item>
        <item name="postSplashScreenTheme">@style/AppTheme.NoActionBar</item>
    </style>
</resources>
`,
  'utf8'
);

// 6. Generate Android launcher & adaptive icons from existing project logo on #FF6A00
if (fs.existsSync(LOGO_SRC)) {
  const logo = readPng(LOGO_SRC);
  const mipmapSizes = [
    { dir: 'mipmap-mdpi', launcher: 48, fg: 108 },
    { dir: 'mipmap-hdpi', launcher: 72, fg: 162 },
    { dir: 'mipmap-xhdpi', launcher: 96, fg: 216 },
    { dir: 'mipmap-xxhdpi', launcher: 144, fg: 324 },
    { dir: 'mipmap-xxxhdpi', launcher: 192, fg: 432 },
  ];
  for (const spec of mipmapSizes) {
    const dirPath = path.join(ANDROID_RES, spec.dir);
    ensureDir(dirPath);
    writePng(
      path.join(dirPath, 'ic_launcher.png'),
      spec.launcher,
      spec.launcher,
      renderSquareIcon(logo, spec.launcher, 0.1, ORANGE_RGB, false)
    );
    writePng(
      path.join(dirPath, 'ic_launcher_round.png'),
      spec.launcher,
      spec.launcher,
      renderSquareIcon(logo, spec.launcher, 0.12, ORANGE_RGB, true)
    );
    writePng(
      path.join(dirPath, 'ic_launcher_foreground.png'),
      spec.fg,
      spec.fg,
      renderSquareIcon(logo, spec.fg, 0.22, null, false)
    );
  }

  const anydpiDir = path.join(ANDROID_RES, 'mipmap-anydpi-v26');
  ensureDir(anydpiDir);
  const adaptiveXml = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background" />
    <foreground android:drawable="@mipmap/ic_launcher_foreground" />
</adaptive-icon>
`;
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher.xml'), adaptiveXml, 'utf8');
  fs.writeFileSync(path.join(anydpiDir, 'ic_launcher_round.xml'), adaptiveXml, 'utf8');
  console.log('Generated Android adaptive & launcher icons from existing BTMFood logo on #FF6A00');
}

// 7. Patch AndroidManifest.xml with native permissions (INTERNET, CAMERA, READ_MEDIA_IMAGES),
//    Android 11+ Custom Tabs / Camera <queries>, and deep-link intent-filter for Google Auth Custom Tab return.
const manifestPath = path.join(ANDROID_APP, 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');

  const requiredPermissions = [
    '<uses-permission android:name="android.permission.INTERNET" />',
    '<uses-permission android:name="android.permission.CAMERA" />',
    '<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />',
    '<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" android:maxSdkVersion="32" />',
    '<uses-feature android:name="android.hardware.camera" android:required="false" />',
  ];

  const missingPermissions = requiredPermissions.filter((tag) => {
    const nameMatch = tag.match(/android:name="([^"]+)"/);
    return nameMatch ? !manifest.includes(nameMatch[1]) : false;
  });

  if (missingPermissions.length > 0) {
    manifest = manifest.replace(
      '</manifest>',
      `\n    <!-- BTMFood Native Permissions -->\n    ${missingPermissions.join('\n    ')}\n</manifest>`
    );
  }

  // Ensure <queries> declares Chrome Custom Tabs service & native Camera intent (required on Android 11+)
  if (!manifest.includes('android.support.customtabs.action.CustomTabsService')) {
    const queriesBlock = `
    <queries>
        <intent>
            <action android:name="android.support.customtabs.action.CustomTabsService" />
        </intent>
        <intent>
            <action android:name="android.media.action.IMAGE_CAPTURE" />
        </intent>
    </queries>`;
    manifest = manifest.replace('<application', `${queriesBlock}\n\n    <application`);
  }

  // Add Custom Tab OAuth callback deep link: com.btmfood.cliente://auth-callback
  if (!manifest.includes('android:host="auth-callback"')) {
    const deepLinkFilter = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data android:scheme="com.btmfood.cliente" android:host="auth-callback" />
            </intent-filter>`;
    manifest = manifest.replace('</activity>', `${deepLinkFilter}\n        </activity>`);
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log(
    'Patched AndroidManifest.xml with INTERNET, CAMERA, READ_MEDIA_IMAGES, Custom Tabs queries & auth-callback deep link'
  );
}

// 8. Ensure optional release signing config works cleanly if Play Store keystore env vars exist
const appGradlePath = path.join(ANDROID_APP, 'build.gradle');
if (fs.existsSync(appGradlePath) && process.env.ANDROID_KEYSTORE_PATH) {
  let gradle = fs.readFileSync(appGradlePath, 'utf8');
  if (!gradle.includes('signingConfigs')) {
    const signingBlock = `
    signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_PATH"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
    buildTypes {`;
    gradle = gradle.replace('    buildTypes {', signingBlock);
    gradle = gradle.replace(
      /release\s*\{/,
      'release {\n            signingConfig signingConfigs.release'
    );
    fs.writeFileSync(appGradlePath, gradle, 'utf8');
    console.log('Configured Android release signing from keystore secrets');
  }
}

console.log('Android AAB preparation complete for BTMFood (#FF6A00).');
