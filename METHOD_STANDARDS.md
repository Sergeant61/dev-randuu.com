# Method Standards - Meteor Vite Svelte Demo

Bu dokuman, projede Meteor method'ları yazarken uyulması gereken standartları içerir.

## 📋 Genel Prensipler

### 1. Method Adlandırma Konvansiyonu

```typescript
// Pattern: app.{module}.{submodule}.{action}
'app.tenants.appointmentSubjects.list'
'app.tenants.appointmentSubjects.create'
'app.tenants.appointmentSubjects.appointmentSlots.list'
'app.tenants.appointmentSubjects.appointments.create'
```

### 2. Dosya Yapısı

```
imports/api/methods/
  ├── app/
  │   └── tenants/
  │       ├── create.ts
  │       ├── list.ts
  │       ├── delete.ts
  │       ├── index.ts
  │       └── appointment-subjects/
  │           ├── create.ts
  │           ├── list.ts
  │           ├── delete.ts
  │           ├── index.ts
  │           ├── appointment-slots/
  │           └── appointments/
  ├── auth/
  └── admin/
```

## 🔧 Method Türleri ve Standartları

### 1. LIST Methods (Listeleme)

**Standart Yapı:**

```typescript
import { createMethod } from 'meteor/jam:method'
import { CollectionIndex, Collection } from '/imports/api/collections/collection-name'
import { listWithSlugMethodSchema } from '/imports/api/common-schemas/options'
import { checkRole } from '/imports/api/methods/before/check-role'
import { FetchByIndex } from '/lib/utils/db/fetch-by-index'

export const list = createMethod({
  name: 'app.module.submodule.list',
  before: [checkRole(['permissions.module.submodule.read'])],
  schema: listWithSlugMethodSchema,
  serverOnly: true,
  async run(data) {
    const { slug, options } = data

    return await FetchByIndex.find({
      collection: Collection,
      selector: { slug },
      options,
      index: CollectionIndex,
    }).fetchAsync()
  },
})
```

**Kurallar:**

- ✅ Sadece `slug` ve `options` parametreleri
- ✅ `listWithSlugMethodSchema` kullan
- ✅ `FetchByIndex` ile arama yap
- ✅ Collection Index kullan
- ❌ Custom filtreleme ekleme (ayrı search method'u oluştur)
- ❌ Manual query building

### 2. CREATE Methods (Oluşturma)

**Standart Yapı:**

```typescript
export const create = createMethod({
  name: 'app.module.submodule.create',
  before: [checkRole(['permissions.module.submodule.create'])],
  schema: z.object({
    slug: z.string().min(1),
    item: ItemSchema.omit({ slug: true /* other auto fields */ }),
  }),
  serverOnly: true,
  async run(data) {
    const { slug, item } = data

    // Validations...

    const itemId = await Collection.insertAsync({ ...item, slug })

    return {
      item: await Collection.findOneAsync({ _id: itemId }),
    }
  },
})
```

**Kurallar:**

- ✅ Schema'dan auto-generated alanları omit et
- ✅ Validation kontrolları yap
- ✅ Oluşturulan item'ı geri döndür
- ✅ Meaningful return object (`{ item: ... }`)

### 3. UPDATE Methods (Güncelleme)

**Standart Yapı:**

```typescript
export const update = createMethod({
  name: 'app.module.submodule.update',
  before: [checkRole(['permissions.module.submodule.update'])],
  schema: z.object({
    slug: z.string().min(1),
    _id: z.string().min(1),
    updates: z.object({
      // Sadece güncellenebilir alanlar
    }),
  }),
  serverOnly: true,
  async run(data) {
    const { slug, _id, updates } = data

    // Item existence check
    const item = await Collection.findOneAsync({ _id, slug })
    if (!item) {
      throw new Meteor.Error('error', 'Item bulunamadı')
    }

    // Build update data
    const updateData = { ...updates }

    await Collection.updateAsync(_id, { $set: updateData })

    return {
      item: await Collection.findOneAsync({ _id }),
      message: 'Item başarıyla güncellendi',
    }
  },
})
```

### 4. DELETE Methods (Silme)

**Standart Yapı:**

```typescript
export const deleteMethod = createMethod({
  name: 'app.module.submodule.delete',
  before: [checkRole(['permissions.module.submodule.delete'])],
  schema: z.object({
    slug: z.string().min(1),
    _id: z.string().min(1),
  }),
  serverOnly: true,
  async run(data) {
    const { slug, _id } = data

    await Collection.removeAsync({ slug, _id })
  },
})
```

**Kurallar:**

- ✅ Method adı `deleteMethod` (delete reserved keyword)
- ✅ Soft delete varsa status update et
- ✅ Hard delete için `removeAsync` kullan

## 🔐 Permission (Yetki) Standartları

### Permission Adlandırma:

```typescript
// Pattern: permissions.{module}.{submodule}.{action}
'permissions.tenants.appointmentSubjects.create'
'permissions.tenants.appointmentSubjects.read'
'permissions.tenants.appointmentSubjects.update'
'permissions.tenants.appointmentSubjects.delete'

// Alt modüller için:
'permissions.tenants.appointmentSubjects.appointmentSlots.create'
'permissions.tenants.appointmentSubjects.appointments.read'
```

### CheckRole Kullanımı:

```typescript
// Tek permission
before: [checkRole(['permissions.module.action'])]

// Multiple permissions (OR logic)
before: [checkRole(['permissions.admin', 'permissions.module.action'])]
```

## 📁 Index Dosyaları

**Standart index.ts yapısı:**

```typescript
import { create } from './create'
import { deleteMethod } from './delete'
import { list } from './list'
import { update } from './update'

const moduleName = {
  list,
  create,
  update,
  delete: deleteMethod,
}

export default moduleName
```

## 🚫 Yapmayın (Don'ts)

### ❌ List Method'unda Custom Filtering

```typescript
// YANLIŞ - Karmaşık filtreleme
schema: listWithSlugMethodSchema.extend({
  status: z.enum(['active', 'inactive']).optional(),
  dateFrom: z.string().optional(),
  // ... daha fazla filtre
})
```

### ❌ Manual Query Building

```typescript
// YANLIŞ - Manuel query
const result = await Collection.find({
  slug,
  status: { $in: ['active'] },
  createdAt: { $gte: new Date(dateFrom) },
}).fetchAsync()
```

### ❌ Inconsistent Return Objects

```typescript
// YANLIŞ - Tutarsız return
return item

// DOĞRU - Consistent return
return { item }
```

## ✅ En İyi Uygulamalar

### 1. Error Handling

```typescript
if (!item) {
  throw new Meteor.Error('error', 'Açıklayıcı hata mesajı')
}
```

### 2. Type Safety

```typescript
// Zod schema'ları kullan
import { ItemSchema } from '/imports/api/collections/items'

schema: z.object({
  item: ItemSchema.omit({ slug: true }),
})
```

### 3. Async/Await

```typescript
// Hep async/await kullan
const item = await Collection.findOneAsync({ _id })
await Collection.insertAsync(data)
```

### 4. MongoDB Operatörleri

```typescript
// MongoDB'nin doğal operatörlerini kullan
await Collection.updateAsync(_id, {
  $set: updateData,
  $unset: { field: 1 },
  $push: { array: newItem },
})
```

## 🔍 Özel Durumlar

### Search Methods (Gelişmiş Filtreleme)

Eğer complex filtreleme gerekiyorsa, ayrı bir search method'u oluştur:

```typescript
export const search = createMethod({
  name: 'app.module.submodule.search',
  before: [checkRole(['permissions.module.submodule.read'])],
  schema: z.object({
    slug: z.string().min(1),
    filters: z.object({
      status: z.enum(['active', 'inactive']).optional(),
      dateFrom: z.string().optional(),
      dateTo: z.string().optional(),
      // ... diğer filtreler
    }),
    options: optionsSchema,
  }),
  // ... complex filtering logic
})
```

### Bulk Operations

```typescript
export const createBulk = createMethod({
  name: 'app.module.submodule.createBulk',
  // ... bulk creation logic
})
```

## 📝 Commit Messages

```bash
# Method ekleme
git commit -m "feat: add appointments CRUD methods

- Add create, list, update, delete methods
- Implement permission checks
- Add proper error handling"

# Method güncelleme
git commit -m "refactor: standardize appointments list method

- Remove custom filtering
- Use standard listWithSlugMethodSchema
- Follow project conventions"
```

---

**Not:** Bu standartlar projenin tutarlılığını sağlamak için oluşturulmuştur. Yeni method eklerken bu kurallara uyun.
