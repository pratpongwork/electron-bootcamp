# Electron Bootcamp

> Workshop site สำหรับสอน Intern — ครอบคลุม Electron พื้นฐานจนถึงการ integrate กับ Angular

**Live site:** เปิดไฟล์ `index.html` ผ่าน browser โดยตรง ไม่ต้องติดตั้งอะไรเพิ่ม

---

## ภาพรวม

Workshop 3 ชั่วโมง แบ่งเป็น 8 modules ออกแบบสำหรับ intern ที่มีพื้นฐาน JavaScript และ Node.js บ้างแล้ว

| Module | หัวข้อ | เวลา |
|--------|--------|------|
| 0 | ภาพรวมและ Agenda | 5 นาที |
| 1 | Electron คืออะไร? | 20 นาที |
| 2 | Architecture: Main & Renderer Process | 25 นาที |
| 3 | Setup & Hello World | 25 นาที |
| 4 | IPC Communication | 25 นาที |
| 5 | Demo: Angular Note App | 45 นาที |
| 6 | Packaging & Distribution | 20 นาที |
| 7 | Resources & Q&A | 10 นาที |
| 8 | Electron + Angular (Zone.js & Signals) | 30 นาที |

---

## เนื้อหาที่ครอบคลุม

**Electron พื้นฐาน**
- Main Process vs Renderer Process
- Preload Script และ `contextBridge`
- IPC ด้วย `ipcMain.handle` / `ipcRenderer.invoke`
- `BrowserWindow`, app lifecycle, native menu

**Angular + Electron**
- Project setup ด้วย `electron-vite` (Angular template)
- Type-safe IPC ด้วย `electron-env.d.ts`
- Angular Service pattern สำหรับ IPC
- Zone.js problem กับ IPC callbacks — NgZone vs Signals
- `ChangeDetectionStrategy.OnPush` + `signal()` + `computed()`

**Packaging**
- `electron-builder` — config, output formats
- build สำหรับ macOS / Windows / Linux
- Auto-update ด้วย `electron-updater`
- Code Signing overview

---

## วิธีใช้

```bash
git clone https://github.com/pratpongwork/electron-bootcamp.git
cd electron-bootcamp
open index.html   # macOS
# หรือลาก index.html ไปวางใน browser
```

ไม่มี dependency ใดๆ — ใช้ CDN สำหรับ Prism.js (syntax highlight) และ Lucide icons

---

## Tech Stack (Workshop Site)

| ส่วน | เทคโนโลยี |
|------|-----------|
| UI | HTML / CSS / Vanilla JS |
| Syntax Highlight | Prism.js |
| Icons | Lucide Icons |
| Font | Inter + JetBrains Mono |

---

## Features ของ Workshop Site

- Sidebar navigation พร้อม progress bar
- Timer จับเวลาตั้งแต่เปิดหน้า
- Code block ทุกอันมีปุ่ม Copy
- Quiz พร้อม feedback
- Keyboard shortcut: `←` `→` เปลี่ยน module
- Responsive (collapse sidebar บน mobile)
- Dark mode สไตล์ Dev

---

## Demo Project ใน Workshop

**Angular Note App** (Module 5) ครอบคลุม:

```
electron-notes-ng/
├── electron/
│   ├── main.ts          ← Main Process
│   └── preload.ts       ← contextBridge + types
└── src/
    ├── electron-env.d.ts  ← IPC type declarations
    └── app/
        ├── app.component.ts   ← Signals + OnPush
        ├── app.component.html
        └── services/
            └── notes.service.ts  ← IPC service
```

Features: save/load file, auto-save, word count, native menu integration

---

## Created by

**Pratpong** — Electron v33 · Angular 19 · 2026
