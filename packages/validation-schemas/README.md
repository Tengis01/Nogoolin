---
owner: "@Tengis01"
cadence: sprint
last_reviewed: 2026-12-26
next_review: 2027-01-09
---

# @nogoolin/validation-schemas

Web, API, mobile-ийн хуваалцдаг Zod schema-ийн package. Client талын шалгалт нь хэрэглэгчид алдааг эрт харуулна. API нь холбогдох route-ийн body, query эсвэл path параметрийг client-ээс үл хамааран шалгана.

Хэрэглэдэг газар: `backend/api`, `apps/web`, `apps/mobile` (`"@nogoolin/validation-schemas": "workspace:*"`). Mobile аппын хөгжүүлэлт түр зогссон; энэ хувилбарын mobile хэрэглээ нь вебд байна.

## Import

```typescript
import { inquiryInputSchema } from '@nogoolin/validation-schemas';

const result = inquiryInputSchema.safeParse({ customer_name: 'Тэмцээ', phone: '88123456' });
if (!result.success) console.log(result.error.issues);
```

## Гол schema

| Export | Юуг шалгадаг | Дүрэм |
|---|---|---|
| `phoneSchema` | Утасны дугаар | Яг 8 цифр, `^\d{8}$` (D-10); `+976`, зай, зураас хүлээн авахгүй |
| `slugSchema` | URL slug | 1–120 тэмдэгт, жижиг латин үсэг ба цифр, `-`-ээр тусгаарлана |
| `uuidSchema`, `idParamsSchema`, `productImageParamsSchema`, `cartItemParamsSchema` | Path параметр | UUID биш ID нь `400` болно, Postgres-ийн `500` биш |
| `userRoleSchema`, `productStatusSchema`, `inquiryStatusSchema` г.м. | Enum | Postgres enum-ийг давтана (`supabase/migrations`) |
| `inquiryInputSchema` | `POST /inquiries` body | `customer_name` ≥ 2 тэмдэгт, `phone` = `phoneSchema`, `message` сонголтот, `product_id` UUID эсвэл `null`, сонголтот. `email` зэрэг нэмэлт талбарыг Zod үр дүнгээс хасна. Вебийн маягт `message`-ийг заавал бөглүүлнэ. |
| `inquiryStatusPatchSchema` | `PATCH /admin/inquiries/:id/status` | Зөвхөн `status` (`new`, `contacted`, `closed`), илүү талбар хориотой (`strict`) |
| `adminInquiryListQuerySchema` | `GET /admin/inquiries` query | `page` ≥ 1 (анхдагч 1), `limit` 1–50 (анхдагч 12), `status`, `product_id`, `date_from`, `date_to` сонголтот; огноог `Date.parse`-аар шалгана. |

`cart.schema.ts` болон inquiry-ийн `customer_id` нь backend-ийн одоогийн өгөгдөл, route-д үлдсэн ч нийтийн вебд хэрэглэгчийн бүртгэл, wishlist байхгүй. `order.schema.ts`-ийн export нь захиалгын API бүртгэгдсэн гэсэн үг биш. [API баримт](../../docs/api/README.md)-аас хамрах хүрээг үзнэ үү.

## Шинэ schema нэмэх

1. `src/<name>.schema.ts` файл үүсгэж, хуваалцах дүрмийг (`phoneSchema`, `uuidSchema`, enum) `common.ts`-ээс import хийнэ.
2. `src/index.ts`-д `export * from './<name>.schema.js';` нэмнэ.
3. Enum нэмбэл Postgres enum-тай ижил байлгана.
4. `pnpm --filter @nogoolin/validation-schemas type-check` ажиллуулна. Package-д тест байхгүй (`test` script нь «no tests yet»).

> AI-ийн тусламжтай бичсэн (local Qwen 3.5 9B draft, хүн засаж кодтой тулгасан; ICSI438 Sem11 homework sprint).
