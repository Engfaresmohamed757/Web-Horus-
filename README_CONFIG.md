# إعداد HORUS - دليل التعديل

## كيفية تعديل الفيديو الخلفي

### ملف `config.js`

افتح ملف `config.js` وعدل الإعدادات التالية:

```javascript
video: {
    // ضع رابط الفيديو الخاص بك هنا
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    
    // يمكنك استخدام:
    // - رابط مباشر: "https://example.com/video.mp4"
    // - ملف محلي: "./videos/your-video.mp4"
    
    opacity: 0.5, // شفافية الفيديو (0.0 إلى 1.0)
}
```

## كيفية تعديل اللوجو

في ملف `config.js`:

```javascript
logo: {
    // ضع مسار الصورة الخاصة بك
    url: "./images/horus-logo.png",
    
    // خيارات أخرى:
    // url: "https://example.com/logo.png",
    // url: "data:image/png;base64,...", // صورة مشفرة
    
    // تغيير حجم اللوجو
    width: "48px",
    height: "48px",
}
```

## إضافة فيديو جاهز

### خيار 1: ملف محلي
1. ضع ملف الفيديو في مجلد `videos/`
2. عدل في `config.js`:
   ```javascript
   url: "./videos/horus-video.mp4"
   ```

### خيار 2: رابط مباشر
عدل في `config.js`:
```javascript
url: "https://example.com/path/to/video.mp4"
```

## إضافة لوجو جديد

### خيار 1: ملف محلي
1. ضع صورة اللوجو في مجلد `images/`
2. عدل في `config.js`:
   ```javascript
   url: "./images/your-logo.png"
   ```

### خيار 2: رابط مباشر
```javascript
url: "https://example.com/path/to/logo.png"
```

## تغيير شفافية الفيديو

في ملف `config.js`:
```javascript
opacity: 0.5, // يمكنك تغييرها من 0.0 (شفاف تماماً) إلى 1.0 (غير شفاف)
```

وفي ملف `styles.css`، يمكنك أيضاً تعديل:
```css
.video-background video {
    opacity: 0.5; /* غيّر هذه القيمة */
}

.video-overlay {
    background: rgba(26, 27, 70, 0.4); /* غيّر هذا للتحكم في الظل الداكن */
}
```

## مثال كامل لملف config.js

```javascript
const siteConfig = {
    video: {
        url: "./videos/horus-pyramid-background.mp4",
        opacity: 0.5,
    },
    
    logo: {
        url: "./images/horus-golden-logo.png",
        width: "48px",
        height: "48px",
    },
    
    branding: {
        siteName: "HORUS",
        tagline: "7,000 Years of Quality",
    }
};
```

## ملاحظات مهمة

1. **صيغة الفيديو**: استخدم MP4 للحصول على أفضل دعم للمتصفحات
2. **حجم الفيديو**: استخدم فيديو محسّن (ضغط جيد) لتقليل وقت التحميل
3. **اللوجو**: استخدم صورة عالية الجودة بحجم مناسب
4. **الشفافية**: الفيديو حالياً على 50% شفافية لضمان قراءة النصوص

## هيكل الملفات الموصى به

```
web-575/
├── index.html
├── styles.css
├── script.js
├── config.js
├── images/
│   └── horus-logo.png
├── videos/
│   └── horus-background.mp4
└── README_CONFIG.md
```

## استكشاف الأخطاء

إذا لم يظهر الفيديو:
1. تحقق من صحة رابط الفيديو
2. افتح Console في المتصفح للتحقق من الأخطاء
3. تأكد من أن الملف موجود في المسار الصحيح

إذا لم تظهر صورة اللوجو:
1. تحقق من مسار الصورة في `config.js`
2. تأكد من أن الصورة في المجلد الصحيح
3. افتح Console للتحقق من الأخطاء

