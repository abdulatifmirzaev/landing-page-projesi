// Turkish copy. `en.ts` must keep the same shape.
// Demo documents use [[fieldIndex|text]] to mark the span a CRM field is read from.
export const tr = {
  meta: {
    title: "DocAI | Belgeleri okuyan, CRM'i güncelleyen yapay zekâ",
    description:
      'DocAI teklifleri, sözleşmeleri, faturaları ve formları okur, içindeki bilgiyi çıkarır ve CRM kaydına dönüştürür. AppSheet Solutions ürünüdür.',
  },
  nav: {
    process: 'Nasıl çalışır',
    capabilities: 'Yetenekler',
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
    kicker: 'Yapay zekâ ile belge otomasyonu',
    title: ['Belgeler gelir.', 'CRM kendini günceller.'],
    sub: 'DocAI teklifleri, sözleşmeleri, faturaları ve formları okur, içindeki bilgiyi çıkarır ve CRM kaydına dönüştürür. Elle veri girişi olmadan.',
    primary: "WhatsApp'tan yazın",
    secondary: 'Nasıl çalışır',
    scroll: 'Kaydırın',
  },
  problem: {
    kicker: 'Bugün',
    items: [
      {
        title: 'Belgeler her yerden geliyor.',
        note: "E-posta ekleri, telefonla çekilmiş fotoğraflar, taranmış formlar, PDF'ler.",
      },
      { title: 'Biri hepsini elle giriyor.', note: 'Aç, oku, kopyala, yapıştır. Her belge için yeniden.' },
      {
        title: 'CRM hep bir adım geride.',
        note: 'Kayıt eksik kalınca takip, teklif ve tahsilat da gecikir.',
      },
    ],
  },
  process: {
    kicker: 'Nasıl çalışır',
    heading: 'Dört adım.',
    step: 'Adım',
    steps: [
      {
        title: 'Topla',
        text: 'E-posta, paylaşılan klasör, form ya da telefondan bir fotoğraf. Bütün belgeler tek kuyruğa düşer.',
      },
      {
        title: 'Oku',
        text: 'DocAI belgenin türünü tanır ve içeriğini okur: taranmış, fotoğraflanmış ya da dijital.',
      },
      {
        title: 'Çıkar ve doğrula',
        text: 'Müşteri, tutar, tarih, vade gibi alanları ayıklar. Emin olmadığı yerde durur ve size sorar.',
      },
      {
        title: "CRM'e yaz",
        text: 'Kayıt açılır ya da güncellenir, belge müşteriye bağlanır, sıradaki iş ilgili kişiye atanır.',
      },
    ],
  },
  caps: {
    kicker: 'Yetenekler',
    heading: 'DocAI ne yapar',
    items: [
      {
        title: 'Sınıflandırır',
        text: 'Teklif mi, sözleşme mi, fatura mı? Her belge geldiği anda türüne göre ayrılır.',
      },
      {
        title: 'Alanları çıkarır',
        text: 'Belgedeki bilgi yapılandırılmış veriye dönüşür: kim, ne, ne kadar, ne zaman.',
      },
      {
        title: 'Karşılaştırır',
        text: 'Çıkan bilgiyi mevcut kayıtlarınızla karşılaştırır, uyuşmayanı işaretler.',
      },
      {
        title: 'Soruları yanıtlar',
        text: 'Belgelerinize soru sorun: “Bu müşterinin sözleşmesi ne zaman bitiyor?”',
      },
    ],
  },
  demo: {
    kicker: 'Örnek',
    title: 'Bir belgeyle deneyin.',
    sub: "Bir örnek belge seçin ve DocAI'nin onu CRM kaydına nasıl çevirdiğini izleyin.",
    sample: 'Canlandırmadır. Örnek veri kullanır; gerçek bir müşteriye ait değildir.',
    tabsLabel: 'Örnek belge seçin',
    docLabel: 'Gelen belge',
    run: 'DocAI ile işle',
    again: 'Yeniden oynat',
    recordTitle: 'CRM kaydı',
    recordEmpty: 'Kayıt, belge işlenince burada oluşur.',
    status: { idle: 'Bekliyor', running: 'Okunuyor…', done: 'Kayıt oluşturuldu' },
    docs: [
      {
        tab: 'Teklif talebi',
        kind: 'E-posta',
        lines: [
          'Kimden: [[1|Deniz Arslan]] <deniz@ornekmakina.example>',
          'Konu: Teklif talebi',
          '',
          'Merhaba,',
          '[[0|Örnek Makina A.Ş.]] olarak [[2|40 adet DN20 hidrolik hortum]] için teklifinizi rica ediyoruz.',
          'Teslimatın [[3|15 Aralık 2026]] tarihine kadar [[4|Bursa]] depomuza yapılması gerekiyor.',
          'İyi çalışmalar.',
        ],
        fields: [
          { label: 'Müşteri', value: 'Örnek Makina A.Ş.' },
          { label: 'İlgili kişi', value: 'Deniz Arslan' },
          { label: 'Talep', value: '40 × DN20 hidrolik hortum' },
          { label: 'Termin', value: '15 Aralık 2026' },
          { label: 'Teslimat', value: 'Bursa' },
          { label: 'Sonraki adım', value: 'Teklif hazırla · satış ekibine atandı' },
        ],
      },
      {
        tab: 'Sözleşme',
        kind: 'PDF',
        lines: [
          'HİZMET SÖZLEŞMESİ',
          '',
          'Taraflar: Sağlayıcı ile [[0|Örnek Lojistik Ltd. Şti.]]',
          'Konu: [[1|Aylık bakım ve destek hizmeti]]',
          'Başlangıç: [[2|1 Ocak 2027]] · Süre: [[3|12 ay]]',
          'Aylık bedel: [[4|18.500 TL + KDV]]',
          'Fesih için 30 gün önceden yazılı bildirim gerekir.',
        ],
        fields: [
          { label: 'Müşteri', value: 'Örnek Lojistik Ltd. Şti.' },
          { label: 'Sözleşme', value: 'Aylık bakım ve destek hizmeti' },
          { label: 'Başlangıç', value: '1 Ocak 2027' },
          { label: 'Bitiş', value: '31 Aralık 2027' },
          { label: 'Aylık bedel', value: '18.500 TL + KDV' },
          { label: 'Sonraki adım', value: 'Yenileme hatırlatması · 1 Kasım 2027' },
        ],
      },
      {
        tab: 'Fatura',
        kind: 'Taranmış görsel',
        lines: [
          'FATURA   No: [[1|ÖRN-2026-0412]]',
          '',
          'Sayın [[0|Örnek Yapı A.Ş.]]',
          'Düzenleme tarihi: [[2|20 Kasım 2026]]',
          'Vade: [[3|20 Aralık 2026]]',
          'Danışmanlık hizmeti   36.000,00 TL',
          'KDV %20   7.200,00 TL',
          'Genel toplam: [[4|43.200,00 TL]]',
        ],
        fields: [
          { label: 'Müşteri', value: 'Örnek Yapı A.Ş.' },
          { label: 'Fatura no', value: 'ÖRN-2026-0412' },
          { label: 'Tarih', value: '20 Kasım 2026' },
          { label: 'Vade', value: '20 Aralık 2026' },
          { label: 'Tutar', value: '43.200,00 TL' },
          { label: 'Sonraki adım', value: 'Tahsilat takibi · 17 Aralık 2026' },
        ],
      },
    ],
  },
  agency: {
    kicker: 'AppSheet Solutions',
    title: ['Sistemi ajans kurar.', 'Belgeleri DocAI bağlar.'],
    text: "DocAI, İstanbul merkezli yazılım ekibi AppSheet Solutions'ın ürünüdür. Ekip operasyonunuzu yürüten ERP'yi kurar; DocAI o sisteme giren belgeleri okur ve CRM'e işler.",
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
    title: ['Aklınızda bir', 'süreç mi var?'],
    sub: 'Belgelerinizden bir örnek gönderin. İlk sürümde neyin otomatikleşeceğini birlikte çıkaralım.',
    whatsapp: { label: 'WhatsApp', action: 'Sohbeti açın' },
    email: { label: 'E-posta', action: 'E-posta yazın', copy: 'Adresi kopyala', copied: 'Kopyalandı' },
    upwork: { label: 'Upwork', value: 'AppSheet Solutions ajansı', action: 'Profili görün' },
  },
  faq: {
    title: 'Sık sorulanlar',
    items: [
      {
        q: 'DocAI hangi belgelerle çalışır?',
        a: 'Teklif, sözleşme, fatura, sipariş formu, başvuru formu gibi iş belgeleriyle. Kurulumda sizin belge türlerinize ve alanlarınıza göre ayarlanır.',
      },
      {
        q: "Kullandığımız CRM'e bağlanır mı?",
        a: 'DocAI, AppSheet ve Google Cloud üzerinde kurulan sistemlerle birlikte çalışacak şekilde tasarlanır. Başka bir CRM kullanıyorsanız bağlantı seçeneklerini ilk görüşmede konuşuruz.',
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
    tagline: 'Belgeler gelir. CRM kendini günceller.',
    product: 'AppSheet Solutions ürünüdür',
    rights: '© 2026 DocAI',
    city: 'İstanbul',
    top: 'Başa dön',
  },
};

export type Dict = typeof tr;
