export const SALES_FLOW_STAGES = [
          { t: 'Quotation', d: 'Tahap awal: penawaran harga dibuat untuk pelanggan — berisi item, jumlah, diskon, dan pajak. Belum ada komitmen pembelian di tahap ini.' },
          { t: 'Purchase Order', d: 'Pelanggan menyetujui penawaran dan menerbitkan purchase order sebagai komitmen resmi untuk membeli.' },
          { t: 'Sales Order', d: 'Pesanan dikonfirmasi di sisi penjual berdasarkan purchase order; dari dokumen inilah stok dan pengiriman disiapkan.' },
          { t: 'Invoice', d: 'Tagihan diterbitkan dari sales order yang sudah terkonfirmasi, lengkap dengan pajak dan total yang harus dibayar pelanggan.' },
          { t: 'Payment', d: 'Pembayaran pelanggan dicatat dan dilacak sampai lunas, dan status dokumen terupdate mengikuti pembayaran yang masuk.' }
        ];
