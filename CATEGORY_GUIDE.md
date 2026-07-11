# Project Categories Guide

Anda sekarang memiliki **dua kategori project**: Developer Projects dan Cybersecurity Projects.

## Struktur Data

Projects disimpan di `/data/projects.ts` dengan struktur:

```typescript
export type ProjectCategory = 'developer' | 'cyber'

interface Project {
  id: number
  category: ProjectCategory  // 'developer' atau 'cyber'
  title: string
  description: string
  shortDescription: string
  technologies: string[]
  images: string[]
  githubLink?: string
  youtubeLink?: string
  liveLink?: string
}
```

## Menambah Project Baru

### 1. Developer Project

```typescript
{
  id: 11,
  category: 'developer',
  title: 'Your Project Title',
  shortDescription: 'Short description here',
  description: 'Full detailed description...',
  technologies: ['React', 'Node.js', 'MongoDB'],
  images: ['/projects/yourproject-1.png', '/projects/yourproject-2.png'],
  githubLink: 'https://github.com/yourusername/project',
  youtubeLink: 'https://youtube.com/watch?v=...',
  liveLink: 'https://yourproject.com',
}
```

### 2. Cybersecurity Project

```typescript
{
  id: 11,
  category: 'cyber',  // Ubah ke 'cyber'
  title: 'Security Tool Name',
  shortDescription: 'Security focus description',
  description: 'Detailed security project description...',
  technologies: ['Python', 'TensorFlow', 'Docker'],
  images: ['/projects/security-1.png', '/projects/security-2.png'],
  githubLink: 'https://github.com/yourusername/security-tool',
}
```

## Mengganti Gambar Project

1. Generate atau upload gambar ke `/public/projects/`
2. Update path gambar di array `images` dalam project data
3. Contoh:
   ```typescript
   images: [
     '/projects/myproject-1.png',
     '/projects/myproject-2.png',
     '/projects/myproject-3.png',
     '/projects/myproject-4.png'
   ]
   ```

## Mengubah Nama Kategori

Jika ingin mengubah nama "Cybersecurity" menjadi "Security" atau kategori lain:

### Di `/app/page.tsx`:

```typescript
// Ubah button text
<button
  onClick={() => setSelectedCategory('cyber')}
  className={...}
>
  Security Projects  {/* Ubah dari "Cybersecurity Projects" */}
</button>

// Filter tetap gunakan: category === 'cyber'
```

### Catatan:
- `category` value ('developer', 'cyber') harus TETAP sama di `projects.ts`
- Yang bisa diubah hanya button text di `page.tsx`

## Best Practices

1. **Selalu gunakan 'developer' atau 'cyber'** sebagai category value
2. **Minimum 4-5 projects per kategori** untuk tampilan yang balance
3. **Gunakan images berkualitas tinggi** (minimal 800x600px)
4. **Setiap project butuh minimal 3-4 images** untuk gallery
5. **Update tech stack yang akurat** untuk setiap project

## Contoh Struktur File

```
/data
  ├── projects.ts (berisi semua projects dengan kategori)
  └── certifications.ts

/public/projects
  ├── ecommerce-1.png (developer project)
  ├── ecommerce-2.png
  ├── cyber-1.png (cyber project)
  ├── cyber-2.png
  └── ... (dan seterusnya)

/app
  └── page.tsx (filter tabs ada di sini)
```

## Testing

Setelah membuat perubahan:
1. Jalankan `npm run dev`
2. Refresh browser (Ctrl+R)
3. Test kedua tab "Developer Projects" dan "Cybersecurity Projects"
4. Pastikan projects tampil dengan benar di kategori masing-masing
5. Test klik project untuk memastikan modal bekerja

Selamat! Anda sekarang memiliki portfolio dengan kategori projects yang profesional!
