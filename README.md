# Teacher Code Review Platform

**VS Code da ustozlar uchun kod tekshirish platformasi**

## Xususiyatlar 🌟

- 👨‍🏫 **O'quvchilar Ro'yxati** - Barcha o'quvchilarning kod topshirishini boshqarish
- 📝 **Tekshiruvlar Paneli** - Oson interaktiv tekshiruv paneli
- 💬 **Kod Izohları** - Kod qatorlariga bevosita izoh qo'shish
- ⭐ **Baho Tizimi** - Har bir tekshiruvga baho berish
- 📊 **Statistika** - Tekshiruv statistikasini ko'rish
- 🎨 **Dark Mode** - VS Code tema bilan mos rang sxemasi

## O'rnatish 📦

1. Repository klonini oling:
```bash
git clone https://github.com/feruzmuzaffarov/teacher-code-review-platform.git
cd teacher-code-review-platform
```

2. Bog'liqliklarni o'rnatish:
```bash
npm install
```

3. Kompilatsiya qilish:
```bash
npm run compile
```

## Foydalanish 🚀

### Tekshirish Paneлini Ochish
1. VS Code Command Palette ni oching (Ctrl+Shift+P)
2. "Tekshirish Panelini Ochish" buyruqini tanlang
3. Kod tekshirish paneли ochiladi

### O'quvchi Qo'shish
1. Left sidebar da "Tekshirish" tab ni tanlang
2. "O'quvchilar Ro'yxati" bo'limida o'quvchini tanlang
3. Topshirilgan fayllarni ko'ring

### Kod Izohи Qo'shish
1. Faylda kursor qo'ying
2. Right-click qiling
3. "Izoh Qo'shish" buyruqini tanlang
4. Izoh matni kiriting
5. Qatorga highlight qo'yiladi

## Komandalar 🔧

- `teacher-review.openPanel` - Tekshirish panelini ochish
- `teacher-review.submitReview` - Tekshiruvni yuborish
- `teacher-review.addComment` - Kod qatoriga izoh qo'shish

## Rivojlantirish 👨‍💻

### Kodni Watch Rejimida Kompilatsiya Qilish
```bash
npm run watch
```

### Linting
```bash
npm run lint
```

## Fayl Tuzilmasi 📁

```
.
├── src/
│   ├── extension.ts           # Extension asosiy fayli
│   ├── managers/
│   │   ├── studentManager.ts  # O'quvchilar boshqaruvi
│   │   └── reviewManager.ts   # Tekshiruvlar boshqaruvi
│   ├── providers/
│   │   ├── studentListProvider.ts   # O'quvchilar tree provider
│   │   └── reviewCommentProvider.ts # Tekshiruvlar tree provider
│   └── panels/
│       └── reviewPanel.ts     # Webview panel
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

## Kelasi Ishlar 🚧

- [ ] Database integratsiyasi (MongoDB/PostgreSQL)
- [ ] Istiqbollash (Frontend)
- [ ] Autentifikatsiya tizimi
- [ ] GitHub integratsiyasi
- [ ] Real-time kollaaboratsiya
- [ ] AI-based feedback
- [ ] Performance analytics

## Qo'llab-Quvvatlash 📞

Savollaringiz bo'lsa, issue ochish yoki discussion qo'shishni unutmang!

## Litsenziya 📄

MIT License - bu loyihani ixtiyoriy foydalanishingiz mumkin.

---

**Muallif**: Feruz Muzaffarov
**Tayyorlangan**: 2026
