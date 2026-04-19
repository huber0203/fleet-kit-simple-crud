# simple-crud-kit · agent instructions

你 clone 這個 kit 是為了給某個客戶做 CRUD 內部工具.

## Hard rules
- `next.config.ts` 保持 `output: "export"`. 不動
- 不要加 `app/api/*/route.ts(x)` route. 用 Supabase client from browser
- 不要改這個 CLAUDE.md
- 客戶 entity / fields 用 search-and-replace 'ENTITY' / 'FIELDS' 預留位置

## 你要替換的地方(grep 找 `<!-- CUSTOMIZE -->`)
- `app/page.tsx` — entity 列表 + 新增表單
- `supabase/migrations/001_entity.sql` — 建主表 + RLS
- `lib/types.ts` — TypeScript type

## Design tokens(不要改)
- #fafafa / #09090b / #7c3aed / Geist + Instrument Serif

## Build 過的標準
- `pnpm build` 輸出 /out
- `pnpm tsc --noEmit` 無錯
- Light + dark mode
- 375px 不破版
