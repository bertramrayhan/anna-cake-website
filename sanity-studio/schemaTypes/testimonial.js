export default {
  name: 'testimonial',
  title: 'Testimoni Pelanggan',
  type: 'document',
  fields: [
    {
      name: 'customerName',
      title: 'Nama Pelanggan',
      type: 'string',
      description: 'Boleh nama lengkap, nama depan saja, atau inisial (misal: "Bu Rina" atau "R.")',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'quote',
      title: 'Isi Testimoni',
      type: 'text',
      rows: 3,
      description: 'Ketik ulang kalimat pujian dari chat pelanggan. Contoh: "Kuenya enak banget, langganan terus!"',
      validation: (Rule) => Rule.required().max(200),
    },
    {
      name: 'rating',
      title: 'Rating (1-5)',
      type: 'number',
      description: 'Opsional, isi 1 sampai 5 kalau pelanggan kasih rating bintang',
      validation: (Rule) => Rule.min(1).max(5),
    },
    {
      name: 'whatsappScreenshot',
      title: 'Screenshot Bukti Chat WhatsApp',
      type: 'image',
      description: 'Opsional. Upload screenshot chat asli sebagai bukti. Nanti muncul kalau kartu testimoni ini diklik/ditekan pengunjung website.',
    },
    {
      name: 'order',
      title: 'Urutan Muncul di Website',
      type: 'number',
      description: 'Isi angka 1, 2, 3, dst untuk mengatur urutan tampil',
    },
    {
      name: 'isPublished',
      title: 'Tampilkan di Website?',
      type: 'boolean',
      description: 'Matikan kalau testimoni ini belum mau ditampilkan',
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
      title: 'customerName',
      subtitle: 'quote',
      media: 'whatsappScreenshot',
    },
  },
}