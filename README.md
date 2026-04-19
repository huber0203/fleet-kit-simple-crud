# simple-crud-kit

Next.js 15 + Tailwind + Supabase admin panel + 1 張 CRUD 表.
適合替換小公司手寫 Excel 流程.

## 使用方式

99agent fleet agent 會:
1. 讀客戶的 intake spec
2. Clone 這個 kit
3. 把 `<!-- CUSTOMIZE -->` 標記處替換成客戶的真實 entity/fields/roles
4. 建 Supabase migration
5. pnpm build + 測試 + 開 PR
