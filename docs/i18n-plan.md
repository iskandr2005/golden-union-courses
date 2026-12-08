# خطة الترجمة

إجمالي المقاطع العربية في `app.js`: **204** عبر 35 دالة.

| الدالة | مقاطع | حروف |
| --- | --- | --- |
| `verifyResultHtml` | 17 | 870 |
| `notFound` | 16 | 392 |
| `count` | 16 | 92 |
| `trackLessonPage` | 15 | 1651 |
| `trackPage` | 12 | 818 |
| `unitPage` | 12 | 531 |
| `coursePage` | 10 | 740 |
| `lessonPage` | 10 | 669 |
| `examReview` | 9 | 470 |
| `seriesPage` | 8 | 245 |
| `shuffle` | 8 | 60 |
| `ordersPage` | 7 | 214 |
| `certRequestBody` | 7 | 181 |
| `planBanner` | 5 | 880 |
| `episodePage` | 5 | 271 |
| `parseCode` | 5 | 205 |
| `unlockPage` | 4 | 232 |
| `handleLicenseSubmit` | 4 | 96 |
| `planLabel` | 4 | 73 |
| `developerPage` | 3 | 262 |
| `render` | 3 | 195 |
| `initCert` | 3 | 83 |
| `itemOf` | 3 | 76 |
| `examPage` | 2 | 487 |
| `tracksPage` | 2 | 157 |
| `countryListHtml` | 2 | 153 |
| `home` | 2 | 107 |
| `sectionPage` | 2 | 84 |
| `payPage` | 2 | 19 |
| `initEpisode` | 1 | 252 |
| `blockHtml` | 1 | 142 |
| `plansPage` | 1 | 84 |
| `initVerify` | 1 | 27 |
| `countryPage` | 1 | 18 |
| `checkoutPage` | 1 | 4 |

## الترتيب المقترح

1. `home`, `sectionPage`, `coursePage` — أول شاشة بيشوفها أي حد.
2. `tracksPage`, `trackPage`, `unitPage`, `trackLessonPage` — قلب المنتج.
3. `examPage`, `examReview`, `submitExam` — الامتحانات ورسايل النتيجة.
4. `storePage`, `bookPage`, `plansPage`, `checkoutPage`, `payPage`, `ordersPage`, `unlockPage`.
5. `developerPage`, `verifyPage`, `certPage`, `notFound` والمتبقي.

## القاعدة
كل نص واجهة بيتحول لـ `t("مفتاح")`، والمفتاح بيتضاف في `i18n.js` بالأربع لغات في نفس الكوميت. 
مفيش نشر لأي شاشة نصها لسه عربي: الترجمة الناقصة أسوأ من عدمها.
