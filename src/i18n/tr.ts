// Turkish copy. `en.ts` must keep the same shape.
// Demo documents use [[fieldIndex|text]] to mark the span a field is read from.
export const tr = {
  meta: {
    title: 'DocAI | Fabrikanın kâğıt işini yapan yapay zekâ',
    description:
      'DocAI irsaliyeleri, faturaları, siparişleri ve sayım formlarını okur; stok, depo ve muhasebe kayıtlarını elle veri girmeden işler. AppSheet Solutions ürünüdür.',
  },
  nav: {
    process: 'Akış',
    teams: 'Bölümler',
    demo: 'Örnek',
    agency: 'Ajans',
    contact: 'İletişim',
    cta: "WhatsApp'tan yazın",
    by: 'AppSheet Solutions ürünü',
    skip: 'İçeriğe geç',
    switchTo: 'Switch to English',
    home: 'DocAI ana sayfa',
  },
  hero: {
    kicker: 'Fabrikalar için belge otomasyonu',
    title: ['İrsaliye gelir.', 'Stok kendini günceller.'],
    sub: 'DocAI irsaliyeleri, faturaları, siparişleri ve sayım formlarını okur; stok, depo ve muhasebe kayıtlarını elle veri girmeden işler.',
    primary: "WhatsApp'tan yazın",
    secondary: 'Akışı görün',
    scroll: 'Kaydırın',
    toasts: ['İrsaliye okundu', 'Stok güncellendi', 'Fatura siparişle eşleşti'],
  },
  problem: {
    kicker: 'Bugün fabrikada',
    items: [
      {
        title: 'Mal geldi, stok hâlâ eski.',
        note: 'İrsaliye masada bekliyor; sistemdeki sayı gerçeği göstermiyor.',
      },
      {
        title: 'Fatura bir yerde, sipariş başka yerde.',
        note: 'Eşleştirmek için biri klasör, e-posta ve Excel arasında dolaşıyor.',
      },
      {
        title: 'Ay sonu geldi, herkes Excel başında.',
        note: 'Aynı rakamlar üç kez elle giriliyor; hata da oradan çıkıyor.',
      },
    ],
  },
  process: {
    kicker: 'Akış',
    heading: 'Rampadan deftere, dört adım.',
    step: 'Adım',
    steps: [
      {
        title: 'Mal kabul',
        text: 'İrsaliye, fatura ya da sipariş: kâğıt, PDF ya da telefondan çekilmiş bir fotoğraf olarak gelir.',
      },
      {
        title: 'DocAI okur',
        text: 'Belgenin türünü tanır; ürün, miktar, tedarikçi, tutar ve tarihi çıkarır.',
      },
      {
        title: 'Stok güncellenir',
        text: 'Giriş kaydı açılır, ürün depodaki yerine yazılır. Uyuşmayan miktar işaretlenir.',
      },
      {
        title: 'Muhasebeye işlenir',
        text: 'Fatura sipariş ve irsaliyeyle eşleşir, cari hesaba işlenir, vade takibe girer.',
      },
    ],
  },
  teams: {
    kicker: 'Bölümler',
    title: 'Her bölümün kâğıt işi, tek akışta.',
    sub: 'Belge hangi masaya düşerse düşsün, aynı kayda dönüşür.',
    items: [
      {
        title: 'Depo',
        text: 'İrsaliyeler ve sayım formları stok hareketine dönüşür.',
        chips: ['İrsaliye', 'Sayım formu', 'Transfer fişi'],
      },
      {
        title: 'Satın alma',
        text: 'Sipariş, irsaliye ve fatura birbiriyle eşleşir; fark varsa görünür.',
        chips: ['Sipariş', 'İrsaliye', 'Fatura'],
      },
      {
        title: 'Üretim',
        text: 'İş emirleri ve kalite formları kâğıtta kalmaz, kayda geçer.',
        chips: ['İş emri', 'Kalite formu', 'Vardiya raporu'],
      },
      {
        title: 'Muhasebe',
        text: 'Faturalar cari hesaba işlenir, vadeler takibe girer.',
        chips: ['Fatura', 'Dekont', 'Masraf fişi'],
      },
    ],
  },
  demo: {
    kicker: 'Örnek',
    title: 'Bir belgeyle deneyin.',
    sub: "Bir örnek belge seçin ve DocAI'nin onu kayda nasıl çevirdiğini izleyin.",
    sample: 'Canlandırmadır. Örnek veri kullanır; gerçek bir firmaya ait değildir.',
    tabsLabel: 'Örnek belge seçin',
    docLabel: 'Gelen belge',
    run: 'DocAI ile işle',
    again: 'Yeniden oynat',
    recordEmpty: 'Kayıt, belge işlenince burada oluşur.',
    status: { idle: 'Bekliyor', running: 'Okunuyor…', done: 'Kayıt oluşturuldu' },
    docs: [
      {
        tab: 'İrsaliye',
        kind: 'Telefon fotoğrafı',
        record: 'Stok girişi',
        lines: [
          'SEVK İRSALİYESİ   No: [[1|ÖRN-İRS-0931]]',
          '',
          'Gönderen: [[0|Örnek Çelik San. A.Ş.]]',
          'Sevk tarihi: [[2|26 Kasım 2026]]',
          'Ürün: [[3|Çelik levha 3 mm]]',
          'Miktar: [[4|240 adet]]',
          'Teslim alan: Depo 2 mal kabul',
        ],
        fields: [
          { label: 'Tedarikçi', value: 'Örnek Çelik San. A.Ş.' },
          { label: 'İrsaliye no', value: 'ÖRN-İRS-0931' },
          { label: 'Tarih', value: '26 Kasım 2026' },
          { label: 'Ürün', value: 'Çelik levha 3 mm' },
          { label: 'Miktar', value: '240 adet' },
          { label: 'Sonraki adım', value: 'Stok girişi açıldı · Depo 2, raf B-14' },
        ],
      },
      {
        tab: 'Tedarikçi faturası',
        kind: 'PDF',
        record: 'Muhasebe kaydı',
        lines: [
          'FATURA   No: [[1|ÖRN-2026-0412]]',
          '',
          'Satıcı: [[0|Örnek Çelik San. A.Ş.]]',
          'Sipariş no: [[2|ÖRN-SİP-0207]]',
          'Çelik levha 3 mm   240 adet',
          'Vade: [[3|26 Aralık 2026]]',
          'Genel toplam: [[4|172.800,00 TL]]',
        ],
        fields: [
          { label: 'Tedarikçi', value: 'Örnek Çelik San. A.Ş.' },
          { label: 'Fatura no', value: 'ÖRN-2026-0412' },
          { label: 'Sipariş', value: 'ÖRN-SİP-0207' },
          { label: 'Vade', value: '26 Aralık 2026' },
          { label: 'Tutar', value: '172.800,00 TL' },
          { label: 'Sonraki adım', value: 'Sipariş ve irsaliyeyle eşleşti · cari hesaba işlendi' },
        ],
      },
      {
        tab: 'Sayım formu',
        kind: 'Taranmış form',
        record: 'Stok düzeltme',
        lines: [
          'DEPO SAYIM FORMU',
          '',
          'Depo: [[0|Depo 2]]   Raf: [[1|B-14]]',
          'Sayım tarihi: [[2|30 Kasım 2026]]',
          'Ürün: [[3|Çelik levha 3 mm]]',
          'Sistemde: 240 adet',
          'Sayılan: [[4|236 adet]]',
        ],
        fields: [
          { label: 'Depo', value: 'Depo 2' },
          { label: 'Raf', value: 'B-14' },
          { label: 'Tarih', value: '30 Kasım 2026' },
          { label: 'Ürün', value: 'Çelik levha 3 mm' },
          { label: 'Sayılan', value: '236 adet' },
          { label: 'Sonraki adım', value: '4 adet fark işaretlendi · onay bekliyor' },
        ],
      },
    ],
  },
  agency: {
    kicker: 'AppSheet Solutions',
    title: ['Sistemi ajans kurar.', 'Belgeleri DocAI bağlar.'],
    text: "DocAI, İstanbul merkezli yazılım ekibi AppSheet Solutions'ın ürünüdür. Ekip stok, depo ve üretimi yürüten ERP'yi kurar; DocAI o sisteme giren belgeleri okur ve kayda işler.",
    servicesLabel: 'Ajansın yaptığı işler',
    services: [
      'AppSheet ve Apps Script ile ERP',
      'Google Cloud üzerinde ERP',
      "AppSheet'ten Google Cloud'a geçiş",
    ],
    site: 'appsheet.com.tr',
    upwork: 'Upwork ajans profili',
    newTab: '(yeni sekmede açılır)',
  },
  contact: {
    kicker: 'İletişim',
    title: ['Hangi kâğıt işi', 'en çok vaktinizi alıyor?'],
    sub: 'Birkaç örnek belge gönderin. İlk sürümde neyin otomatikleşeceğini birlikte çıkaralım.',
    whatsapp: { label: 'WhatsApp', action: 'Sohbeti açın' },
    email: { label: 'E-posta', action: 'E-posta yazın', copy: 'Adresi kopyala', copied: 'Kopyalandı' },
    upwork: { label: 'Upwork', value: 'AppSheet Solutions ajansı', action: 'Profili görün' },
  },
  faq: {
    title: 'Sık sorulanlar',
    items: [
      {
        q: 'DocAI hangi belgelerle çalışır?',
        a: 'İrsaliye, fatura, sipariş, sayım formu, iş emri, kalite formu gibi fabrika belgeleriyle. Kurulumda sizin belge türlerinize ve alanlarınıza göre ayarlanır.',
      },
      {
        q: 'Kullandığımız sisteme bağlanır mı?',
        a: 'DocAI, AppSheet ve Google Cloud üzerinde kurulan sistemlerle birlikte çalışacak şekilde tasarlanır. Başka bir ERP ya da muhasebe programı kullanıyorsanız bağlantı seçeneklerini ilk görüşmede konuşuruz.',
      },
      {
        q: 'Yapay zekâ emin olmadığında ne olur?',
        a: 'Kaydı kendi başına tamamlamaz. Alanı işaretler ve onayınıza sunar; son karar ekibinizde kalır.',
      },
      {
        q: 'Nasıl başlarız?',
        a: "WhatsApp'tan ya da e-postayla yazın. Birkaç örnek belge üzerinden kapsamı çıkarır, ilk sürümü birlikte planlarız.",
      },
    ],
  },
  footer: {
    tagline: 'İrsaliye gelir. Stok kendini günceller.',
    product: 'AppSheet Solutions ürünüdür',
    rights: '© 2026 DocAI',
    city: 'İstanbul',
    top: 'Başa dön',
  },
};

export type Dict = typeof tr;
