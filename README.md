# كورة لايف (Kora Live)

تطبيق ويب لمتابعة مباريات كرة القدم مباشرة، معمول للموبايل، بالعربي.

## المميزات
- مباريات اليوم (وأي يوم) في البطولات المختارة، مع النتيجة والدقيقة وتحديث كل 30 ثانية.
- صفحة ماتش: تحليل سريع، إحصائيات (استحواذ، تسديدات، ركنيات، كروت، تمرير، تدخلات)، أحداث، تشكيل، تعليق مباشر.
- جداول الدوريات وترتيب الهدافين.
- فرق مفضلة وتنبيهات أهداف (والتطبيق مفتوح).
- مشاركة أي ماتش بلينك.
- PWA: يتثبت على الشاشة الرئيسية.

## البيانات
ESPN public API (مجاني، بدون مفتاح):
- `https://site.api.espn.com/apis/site/v2/sports/soccer/{league}/scoreboard`
- `https://site.api.espn.com/apis/site/v2/sports/soccer/{league}/summary?event={id}`
- `https://site.api.espn.com/apis/v2/sports/soccer/{league}/standings`
- `https://sports.core.api.espn.com/v2/sports/soccer/leagues/{league}/seasons/{year}/types/1/leaders`

غير متاح مجانًا: xG، تنبيهات push والتطبيق مقفول (محتاجة سيرفر)، تعليق عربي.

## الإعلانات
مساحات الإعلانات موجودة في الكود (`ad-slot`). لتفعيل AdSense: ضيف سكربت AdSense في `index.html` وحوّل كل `div.ad-slot` لوحدة إعلان.

## التشغيل محليًا
`python3 -m http.server` ثم افتح `http://localhost:8000`.
