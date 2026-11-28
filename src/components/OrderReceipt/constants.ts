// ============================================================================
// CONSTANTS FOR ORDER RECEIPT
// ============================================================================

export const BUSINESS_INFO = {
    name: "TechLaundry",
    tagline: "Layanan Laundry Cepat & Terpercaya",
    phone: "0812-3456-7890",
} as const;

export const RECEIPT_CONFIG = {
    autoPrintDelay: 500, // milliseconds
    paperWidth: "80mm",
    pageMargin: "5mm",
} as const;

export const PRINT_STYLES = `
  @media print {
    body * {
      visibility: hidden;
    }
    #receipt-content, #receipt-content * {
      visibility: visible;
    }
    #receipt-content {
      position: absolute;
      left: 0;
      top: 0;
      width: 100%;
    }
    .no-print {
      display: none !important;
    }
    @page {
      size: ${RECEIPT_CONFIG.paperWidth} auto;
      margin: ${RECEIPT_CONFIG.pageMargin};
    }
  }
`;

export const RECEIPT_LABELS = {
    orderNumber: "Order:",
    date: "Tanggal:",
    customer: "Pelanggan",
    orderDetails: "Detail Order",
    service: "Layanan:",
    weight: "Berat:",
    estimatedCompletion: "Estimasi Selesai:",
    total: "TOTAL:",
    pointsEarned: "Points Earned:",
    notes: "Catatan",
    footer: {
        thanks: "Terima kasih atas kepercayaan Anda!",
        instruction: "Simpan struk ini sebagai bukti pengambilan",
        closing: "Selamat berbelanja kembali!",
    },
} as const;
