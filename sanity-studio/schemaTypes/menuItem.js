export default {
  name: 'menuItem',
  title: 'Menu Kue',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Nama Kue',
      type: 'string',
      description: 'Contoh: Eclairs, Risoles Mayo',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Deskripsi Singkat',
      type: 'text',
      rows: 2,
      description: 'Kalimat pendek yang menggambarkan kue ini. Contoh: "Lembut dengan isian fla premium."',
      validation: (Rule) => Rule.required().max(100),
    },
    {
      name: 'price',
      title: 'Harga (Rp)',
      type: 'number',
      description: 'Tulis angka saja tanpa titik/koma. Contoh: untuk Rp 15.000, tulis 15000',
      validation: (Rule) => Rule.required().positive(),
    },
    {
      name: 'image',
      title: 'Foto Kue',
      type: 'image',
      options: { hotspot: true },
      description: 'Upload foto kue yang jelas dan menarik',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'order',
      title: 'Urutan Muncul di Website',
      type: 'number',
      description: 'Isi angka 1, 2, 3, dst untuk mengatur urutan tampil. Angka kecil muncul duluan.',
    },
    {
      name: 'isAvailable',
      title: 'Kue Ini Masih Dijual?',
      type: 'boolean',
      description: 'Matikan (geser ke kiri) kalau kue ini sedang tidak dijual/kosong',
      initialValue: true,
    },
  ],
  orderings: [
    {
      title: 'Urutan Muncul di Website',
      name: 'orderAsc',
      by: [{ field: 'order', direction: 'asc' }],
    },
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'price',
      media: 'image',
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ? `Rp ${subtitle.toLocaleString('id-ID')}` : 'Harga belum diisi',
        media,
      }
    },
  },
}