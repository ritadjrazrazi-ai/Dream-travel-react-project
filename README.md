# Dream Travel — React JS Project

مشروع موقع وكالة سياحية باستعمال React JS و Vite، جاهز للرفع على GitHub والنشر على Vercel.

## 1) تشغيل المشروع على الحاسوب

1. ثبّتي **Node.js LTS** إذا ما كانش مثبت.
2. افتحي مجلد `dream-travel-react` في VS Code.
3. افتحي Terminal من VS Code.
4. نفّذي الأوامر التالية بالترتيب:

```bash
npm install
npm run dev
```

5. افتحي الرابط الذي يظهر في Terminal، غالباً `http://localhost:5173`.

## 2) اختبار نسخة الإنتاج

```bash
npm run build
```

إذا انتهى الأمر دون أخطاء، المشروع جاهز للنشر. مجلد النتيجة اسمه `dist`.

## 3) رفع المشروع إلى GitHub

1. ادخلي إلى https://github.com وسجّلي الدخول.
2. اضغطي **New repository**.
3. اكتبي الاسم `dream-travel` واختاري **Public** ثم **Create repository**.
4. افتحي Terminal داخل مجلد المشروع ونفّذي (بدّلي الرابط برابط مستودعك الحقيقي):

```bash
git init
git add .
git commit -m "Create Dream Travel website"
git branch -M main
git remote add origin https://github.com/USERNAME/dream-travel.git
git push -u origin main
```

إذا طلب GitHub تسجيل الدخول، أكملي المصادقة في المتصفح.

## 4) ربط GitHub مع Vercel والنشر

1. ادخلي إلى https://vercel.com وسجّلي الدخول باستعمال GitHub.
2. اختاري **Add New → Project**.
3. اختاري مستودع `dream-travel` ثم **Import**.
4. اتركي إعدادات Vite الافتراضية:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. اضغطي **Deploy** وانتظري حتى ينتهي النشر.
6. افتحي رابط `*.vercel.app` الذي يعطيه Vercel وتأكدي أن الموقع يخدم.

## 5) تحديث المشروع بعد أي تعديل

```bash
git add .
git commit -m "Update website"
git push
```

Vercel يعاود النشر تلقائياً بعد كل `push`.

## 6) التسليم للأستاذة

- تأكدي أن رابط Vercel يفتح من نافذة خاصة أو من هاتف آخر.
- انسخي رابط الموقع المنشور كاملاً.
- ادخلي إلى Google Classroom وافتحي خانة الواجب المخصص.
- الصقي رابط Vercel في خانة الإجابة/الرابط ثم اضغطي **Turn in / تسليم**.

**مهم:** لا ترسلي رابط GitHub وحده؛ المطلوب حسب ورقة الأستاذة هو رابط الموقع المنشور على Vercel. احتفظي كذلك برابط GitHub إذا طلبته الأستاذة.

## محتويات المشروع

- `src/App.jsx` — واجهة الموقع وتفاعلات البحث، تفاصيل الوجهة ونموذج التواصل.
- `src/style.css` — التصميم والألوان والاستجابة للهاتف.
- `src/main.jsx` — نقطة تشغيل React.
- `index.html` — عنوان ووصف الصفحة.
