export default {
  name: 'siteSettings',
  title: 'Pengaturan Website',
  type: 'document',
  fields: [
    {
      name: 'whatsappNumber',
      title: 'Nomor WhatsApp',
      type: 'string',
      description: 'Isi dengan kode negara, contoh: 6282244911102 (tanpa spasi, tanpa tanda +)',
      validation: (Rule) =>
        Rule.required()
          .regex(/^62[0-9]{8,13}$/, {
            name: 'nomor WhatsApp',
            invert: false,
          })
          .error('Format harus diawali 62, contoh: 6282244911102'),
    },
    {
      name: 'instagramUsername',
      title: 'Username Instagram',
      type: 'string',
      description: 'Tanpa tanda @, contoh: annacakejember',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'aboutText',
      title: 'Isi Bagian "Tentang Kami"',
      type: 'text',
      rows: 5,
      description: 'Cerita singkat tentang Anna Cake, 2-3 kalimat. Ini yang muncul di bagian About halaman website.',
      validation: (Rule) => Rule.required().max(500),
    },
  ],
  preview: {
    prepare() {
      return {
        title: 'Pengaturan Website',
        subtitle: 'Nomor WA, Instagram, & Isi About',
      }
    },
  },
}