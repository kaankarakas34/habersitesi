import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const storagePath = path.join(root, 'data/storage.json');
const data = JSON.parse(fs.readFileSync(storagePath, 'utf8'));

// Ensure editorial author uses the publication brand name
const editorialAuthor = data.authors.find(a => a.id === 'editorial');
if (editorialAuthor) {
  editorialAuthor.name = 'Sağlık Turizmi Radarı Editörlüğü';
}

const articlesToInsert = [
  {
    slug: 'ankara-kamu-hastaneleri-saglik-turizmi-araci-kuruluslar',
    title: 'Ankara\'da 382 Yetkili Sağlık Tesisi: Kamu Hastaneleri Uluslararası Hasta Kazanımında Yeni Model Arıyor',
    spot: 'Ankara İl Sağlık Müdürlüğü ev sahipliğinde 23 Ekim 2026\'da USHAŞ, kamu hastaneleri ve uluslararası sağlık turizmi yetkili aracı kuruluşlar bir araya geldi; başkentte 382 sağlık tesisinin yetki belgesine sahip olduğu açıklandı.',
    category: 'gundem',
    contentType: 'haber',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T09:00:00.000Z',
    readingTime: 6,
    isHeadline: true,
    isSecondaryHeadline: false,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Ankara\'da kamu hastaneleri ve uluslararası sağlık turizmi yetkili aracı kuruluş temsilcilerinin koordinasyon toplantısı.',
    imageSource: 'DHA / Ankara İl Sağlık Müdürlüğü',
    tags: ['Ankara', 'Kamu Hastaneleri', 'USHAŞ', 'Yetkili Aracı Kuruluşlar', 'Yetki Belgesi', 'Uluslararası Hasta'],
    sources: [
      {
        name: 'DHA — Kamu Hastaneleri ile Sağlık Turizmi Aracı Kuruluşların Temsilcileri Buluştu (23.10.2026)',
        url: 'https://www.dha.com.tr/saglik-yasam/kamu-hastaneleri-ile-saglik-turizmi-araci-kuruluslarin-temsilcileri-bulustu-2968179',
        isOfficial: false
      },
      {
        name: 'Sağlık Turizmi Daire Başkanlığı — Yetkili Sağlık Tesisleri',
        url: 'https://shgmturizmdb.saglik.gov.tr/TR-76664/yetkili-saglik-tesisleri.html',
        isOfficial: true
      }
    ],
    seoTitle: 'Ankara\'da 382 Yetkili Sağlık Tesisi: Kamu Hastaneleri ve Aracı Kuruluşlar Buluştu',
    seoDescription: 'Ankara İl Sağlık Müdürlüğü ve USHAŞ koordinesinde 23 Ekim 2026\'da kamu hastaneleri ile yetkili aracı kuruluşlar buluştu. Kamu hastanelerinde uluslararası hasta iş akışı ve 382 yetkili tesis verisi.',
    content: `
<div class="p-4 bg-teal-50 border-l-4 border-[#00A6A6] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Gerçekleşmiş tanıtım ve iş birliği görüşmesi (Olay ve haber tarihi: 23 Ekim 2026). Toplantıda kamu hastanelerinin hizmet kapasitesi tanıtıldı; imzalanmış sözleşme veya gerçekleşmiş hasta sevki sayısı açıklanmadı.
</div>

<p>Ankara İl Sağlık Müdürlüğü ev sahipliğinde 23 Ekim 2026 tarihinde düzenlenen buluşmada Uluslararası Sağlık Hizmetleri A.Ş. (USHAŞ), başkentteki kamu hastaneleri ve uluslararası sağlık turizmi yetkili aracı kuruluş temsilcileri bir araya geldi. Toplantıda <strong>Bilkent Şehir Hastanesi</strong>, <strong>Etlik Şehir Hastanesi</strong>, <strong>Etimesgut Şehit Sait Ertürk Devlet Hastanesi</strong> ve <strong>Ankara Osmanlı Ağız ve Diş Sağlığı Hastanesi</strong> uluslararası hastalara sunulan klinik branşları ve altyapı olanaklarını tanıttı.</p>

<p>Ankara İl Sağlık Müdürü toplantıda yaptığı açıklamada, başkent genelinde <strong>382 sağlık tesisinin</strong> uluslararası sağlık turizmi kapsamında yetkilendirildiğini bildirdi. Bu gelişme, <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> için uluslararası hasta kazanımının münferit hasta başvurularından daha sistematik aracı kuruluş kanallarına yönelmesi olasılığını gündeme taşıyor.</p>

<h2>Veri doğrulama: 382 rakamı neyi ifade ediyor?</h2>
<p>Toplantıda paylaşılan <strong>382</strong> sayısı, Ankara il sınırları içinde uluslararası sağlık turizmi <a href="/haber/saglik-turizmi-yetki-belgesi-listeleri-5-ekim-2026">yetki belgesi</a> almış kamu, üniversite ve özel sağlık tesislerinin toplamını ifade etmektedir; <strong>gelen yabancı hasta sayısı değildir</strong>. Ayrıca 23 Ekim'deki program bir tanıtım ve koordinasyon buluşması olup toplantı sonucunda imzalanmış ticari sözleşme adedi veya kesinleşmiş hasta yönlendirme kotası duyurulmamıştır.</p>

<h2>Kamu hastanelerinde yetkili aracı kuruluşlarla çalışma rehberi: İş akışı nasıl işliyor?</h2>
<p>Türkiye'de yürürlükteki <a href="/haber/uluslararasi-saglik-turizmi-ve-turistin-sagligi-hakkinda-yonetmelik-madde-madde-aciklama">mevzuat</a> çerçevesinde kamu hastaneleri ile yetkili aracı kuruluşlar arasındaki operasyonel süreç beş temel halkadan oluşur:</p>
<ul>
  <li><strong>Yetki ve sözleşme doğrulaması:</strong> Aracı kuruluşun Bakanlık tarafından verilen geçerli <a href="/haber/2026-saglik-turizmi-yetki-belgesi-takip-tablosu">yetki belgesine</a> sahip olması ve ilgili kamu hastanesi veya USHAŞ mekanizmasıyla tanımlı protokol çerçevesinde hareket etmesi gerekir.</li>
  <li><strong>Ön değerlendirme ve uluslararası hasta koordinasyonu:</strong> Yurt dışından başvuran <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> için tıbbi epikriz ve görüntüleme kayıtları, hastanenin Uluslararası Sağlık Turizmi Birimi (USTB) üzerinden ilgili klinik uzmanlarına iletilir ve tahmini tedavi planı oluşturulur. Başkentteki kapasite için <a href="/haber/ankara-saglik-turizmi-baskentte-uluslararasi-hasta-potansiyeli">Ankara uluslararası hasta potansiyeli</a> ve hedef <a href="/kategori/pazarlar">ülke rehberleri</a> verileri referans alınabilir.</li>
  <li><strong>Fiyat şeffaflığı ve tarife uyumu:</strong> Kamu hastanelerinde sunulan uluslararası sağlık hizmetlerinde keyfî fiyatlandırma yapılamaz; Bakanlık tarafından yayımlanan <a href="/haber/kamu-saglik-hizmetleri-fiyat-tarifesi-5-ekim-duyurusu">kamu sağlık hizmetleri fiyat tarifesi</a> esas alınır ve hastaya işlem öncesinde şeffaf maliyet dökümü sunulur.</li>
  <li><strong>Klinik kabul ve taburculuk sonrası takip:</strong> Hastanın ülkeye girişinden taburculuğuna kadar tercümanlık, refakat ve transfer süreçleri koordine edilir; taburculuk sonrasında ise <a href="/haber/saglik-turizminde-uzaktan-hasta-takibi-aftercare-rehberi">uzaktan hasta takibi (aftercare)</a> protokolleri işletilir.</li>
  <li><strong>Veri güvenliği ve kayıt:</strong> Uluslararası hastaların sağlık verileri KVKK ve Bakanlık kayıt sistemleri (HealthTürkiye portalı ve merkezi veri tabanları) kurallarına uygun olarak işlenir.</li>
</ul>

<blockquote>
  <strong>Editoryal Not:</strong> Ankara'daki buluşma, şehir hastaneleri ve ağız-diş sağlığı merkezleri gibi yüksek kapasiteli kamu kurumlarının yetkili acentelerle doğrudan iletişim kurması açısından önemli bir adımdır. Ancak toplantının somut hasta akışına etkisi, ilerleyen dönemdeki <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> ve kamu hastaneleri doluluk verileriyle izlenmelidir.
</blockquote>
`
  },
  {
    slug: 'ushas-saglik-turizmi-ortak-akil-calistayi-2026',
    title: 'USHAŞ Sağlık Turizmi Çalıştayında Hangi Başlıklar Öne Çıktı? Kalite, Güven ve Mevzuat',
    spot: 'USHAŞ, 21 Ekim 2026\'da Ankara TOBB\'da kamu, özel sektör ve sivil toplum kuruluşlarının katılımıyla sağlık turizmi ortak akıl çalıştayı düzenledi; kalite, güven, mevzuat ve uluslararası rekabet tartışıldı.',
    category: 'gundem',
    contentType: 'analiz',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:55:00.000Z',
    readingTime: 5,
    isHeadline: false,
    isSecondaryHeadline: true,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Ankara TOBB\'da gerçekleştirilen USHAŞ sağlık turizmi ortak akıl çalıştayı.',
    imageSource: 'USHAŞ Resmî Açıklaması',
    tags: ['USHAŞ', 'Ortak Akıl Çalıştayı', 'Sağlık Turizmi Mevzuatı', 'TÜSKA', 'Kalite ve Güven', 'TOBB'],
    sources: [
      {
        name: 'USHAŞ Resmî Açıklama — Kamu, Özel Sektör ve STK\'lar Buluştu (22.10.2026)',
        url: 'https://www.ushas.gov.tr/kamu-ozel-sektor-ve-stklar-bulustu-turkiyenin-saglik-turizmi-vizyonu-icin-ortak-akil-calistayi/',
        isOfficial: true
      },
      {
        name: 'Sağlık Turizmi Daire Başkanlığı — Sertifikasyon Kriter Seti',
        url: 'https://shgmturizmdb.saglik.gov.tr/TR-118129/saglik-turizmi-sertifikasyon-kriter-seti.html',
        isOfficial: true
      }
    ],
    seoTitle: 'USHAŞ Sağlık Turizmi Ortak Akıl Çalıştayı: Kalite, Güven ve Mevzuat Gündemi',
    seoDescription: 'USHAŞ\'ın 21 Ekim 2026\'da Ankara TOBB\'da düzenlediği ve 22 Ekim\'de duyurduğu sağlık turizmi ortak akıl çalıştayında kalite, güven ve mevzuat başlıkları ele alındı.',
    content: `
<div class="p-4 bg-blue-50 border-l-4 border-[#102A43] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Gerçekleşmiş toplantı (Olay tarihi: 21 Ekim 2026 · Resmî duyuru: 22 Ekim 2026). Çalıştay sonucunda yeni bir yönetmelik, teşvik paketi veya ek zorunluluk ilan edilmedi.
</div>

<p>Uluslararası Sağlık Hizmetleri A.Ş. (USHAŞ), Türkiye'nin sağlık turizmi vizyonunu değerlendirmek üzere 21 Ekim 2026 tarihinde Ankara'da Türkiye Odalar ve Borsalar Birliği (TOBB) ev sahipliğinde <strong>Sağlık Turizmi Ortak Akıl Çalıştayı</strong> gerçekleştirdi. 22 Ekim 2026'da resmen duyurulan çalıştayda kamu kurumları, özel sağlık sektörü temsilcileri ve sivil toplum kuruluşları aynı masada buluştu. Toplantıda Sağlık Bakan Yardımcısı <strong>Şuayıp Birinci</strong> ve ilgili kurum yöneticileri konuşma yaptı.</p>

<h2>Çalıştayda neden kalite, güven ve mevzuat öne çıktı?</h2>
<p>Çalıştay oturumlarında sağlık turizminde salt fiyat rekabeti yerine <strong>klinik kalite</strong>, <strong>hasta güvenliği</strong>, <strong>mevzuat uyumu</strong> ve <strong>uluslararası rekabet gücü</strong> başlıkları merkeze alındı. Tanıtım, yetkilendirme ve sınır ötesi hasta takibi süreçlerinde kamu-özel sektör koordinasyonunun güçlendirilmesi ihtiyacı vurgulandı.</p>

<p>Bu gündem, sektörde yürürlükte olan <a href="/haber/2025-saglik-turizmi-yonetmeligi-degisen-18-madde">2025 sağlık turizmi yönetmeliği</a> ve yaklaşan akreditasyon takvimiyle doğrudan örtüşüyor. Hatırlanacağı üzere Sağlık Turizmi Daire Başkanlığının 11 Haziran 2026 tarihli duyurusuna göre; uluslararası sağlık turizmi <a href="/haber/saglik-turizmi-yetki-belgesi-sartlari-2026-guncel-kontrol-listesi">yetki belgesi</a> sahibi hastane, tıp merkezi, laboratuvar ve diyaliz merkezlerinin <strong>31 Aralık 2026</strong> tarihine kadar TÜSKA akreditasyonu, diğer sağlık tesislerinin ise <a href="/haber/saglik-turizmi-sertifikasyon-kriter-seti-yeni-standartlar">Bakanlık sertifikasyonu</a> yükümlülüğünü tamamlaması gerekiyor.</p>

<h2>Mevcut mevzuat ve 2026 sertifikasyon takvimiyle karşılaştırma</h2>
<p>Çalıştayda tartışılan başlıklar mevcut <a href="/kategori/mevzuat">mevzuat</a> çerçevesiyle karşılaştırıldığında üç temel nokta dikkat çekiyor:</p>
<ul>
  <li><strong>Koordineli tanıtım:</strong> <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">Kamu hastaneleri</a> ve özel sağlık kuruluşlarının yurt dışı tanıtımlarında HealthTürkiye çatı markası altında standart iletişim dilinin korunması.</li>
  <li><strong>Kalite ve denetim standartları:</strong> <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">Uluslararası hasta</a> kabul eden merkezlerde komplikasyon yönetimi, şeffaf bilgilendirme ve kayıt dışı aracılığın önlenmesi.</li>
  <li><strong>İstatistik ve veri takibi:</strong> Sektörel performansın <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> ve hedef <a href="/kategori/pazarlar">ülke rehberleri</a> verileriyle uyumlu biçimde izlenmesi.</li>
</ul>

<blockquote>
  <strong>Editoryal Doğrulama Notu:</strong> 21 Ekim'deki ortak akıl çalıştayı bir istişare ve koordinasyon toplantısıdır. Çalıştayın somut sonucu olarak yeni bir yönetmelik değişikliği, yeni bir mali teşvik kararı veya ek bir yasal zorunluluk ilan edilmemiştir; toplantıya açıklanmamış resmî kararlar atfedilmemelidir.
</blockquote>
`
  },
  {
    slug: 'endonezya-saglik-ozel-ekonomik-bolgeleri-2026',
    title: 'Endonezya\'nın Sağlık Turizmi Hamlesi: 150 Trilyon Rupilik Döviz Tasarrufu Hedefi',
    spot: 'Endonezya Ekonomi Koordinasyon Bakanı Airlangga Hartarto, 21 Ekim 2026\'da Sanur, Banten ve Batam\'daki sağlık özel ekonomik bölgeleriyle yurt dışına giden hasta harcamalarını ülke içinde tutmayı hedeflediklerini açıkladı.',
    category: 'dunya',
    contentType: 'haber',
    country: 'Endonezya',
    region: 'Asya',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:50:00.000Z',
    readingTime: 5,
    isHeadline: false,
    isSecondaryHeadline: true,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Güneydoğu Asya\'da sağlık odaklı özel ekonomik bölgeler ve hastane yatırımları.',
    imageSource: 'ANTARA News',
    tags: ['Endonezya', 'Özel Ekonomik Bölge', 'Sanur', 'Batam', 'Banten', 'Kaynak Ülke Analizi'],
    sources: [
      {
        name: 'ANTARA — Minister targets Rp150 T in foreign exchange savings via health SEZs (21.10.2026)',
        url: 'https://en.antaranews.com/amp/news/436933/minister-targets-rp150-t-in-foreign-exchange-savings-via-health-sezs',
        isOfficial: false
      }
    ],
    seoTitle: 'Endonezya Sağlık Özel Ekonomik Bölgeleri: 150 Trilyon Rupi Döviz Tasarrufu Hedefi',
    seoDescription: 'Endonezya, Sanur, Banten ve Batam sağlık özel ekonomik bölgeleri üzerinden yurt dışına giden hasta harcamalarını tutmayı planlıyor. 150 trilyon rupi hesabının varsayımları.',
    content: `
<div class="p-4 bg-amber-50 border-l-4 border-amber-600 text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Kamu politikası hedefi (Açıklama tarihi: 21 Ekim 2026). 150 trilyon rupilik tutar gerçekleşmiş bir tasarruf değil, varsayıma dayalı potansiyel hesaptır.
</div>

<p>Endonezya Ekonomi Koordinasyon Bakanı <strong>Airlangga Hartarto</strong>, 21 Ekim 2026 tarihinde yaptığı açıklamada, ülkede kurulan sağlık odaklı Özel Ekonomik Bölgeler (SEZ) aracılığıyla yurt dışında tedavi gören Endonezya vatandaşlarının sağlık harcamalarını ülke içinde tutmayı hedeflediklerini duyurdu. Stratejinin merkezinde <strong>Sanur (Bali)</strong>, <strong>Banten</strong> ve <strong>Batam</strong> bölgelerindeki sağlık yatırımları yer alıyor.</p>

<h2>150 trilyon rupilik hesap hangi varsayımlara dayanıyor?</h2>
<p>Bakan Hartarto tarafından dile getirilen <strong>150 trilyon Endonezya rupisi</strong> tutarındaki döviz tasarrufu hedefi, gerçekleşmiş bir finansal sonuç değildir. Açıklanan rakam; her yıl yaklaşık <strong>2 milyon Endonezyalı hastanın</strong> tedavi amacıyla yurt dışına çıktığı ve kişi başına ortalama <strong>75 milyon rupi</strong> harcadığı varsayımına dayalı teorik bir potansiyel hesabıdır.</p>

<p>Bu tür büyük ölçekli hedeflerin değerlendirilmesinde <a href="/haber/saglik-turizmi-hasta-basina-tahmini-harcama">hasta başına tahmini harcama</a> metodolojisi ile fiilî hastane kapasitesinin birbirinden ayrılması gerekiyor. Özel ekonomik bölgelerde yabancı hastane zincirleri ve uluslararası hekim iş birliklerine <a href="/kategori/mevzuat">mevzuat</a> ve çalışma izni kolaylığı sağlansa da yüksek karmaşıklıktaki tedavilerde kurumsal <a href="/haber/saglik-turizmi-yetki-belgesi-nedir-kimler-almak-zorunda">yetki belgesi</a>, akreditasyon ve hasta güveninin inşası zaman almaktadır.</p>

<h2>Kaynak ülke kaybı ve bölgesel rekabet sinyali</h2>
<p>Endonezya'nın "tersine sağlık turizmi" (outbound hasta çıkışını ikame etme) politikası, küresel <a href="/haber/dunyada-saglik-turizmi-istatistikleri-pazar-hasta-ve-gelir-verileri">sağlık turizmi istatistikleri</a> ve <a href="/kategori/pazarlar">ülke rehberleri</a> açısından kritik bir eğilime işaret ediyor: Ülkeler artık yalnızca yabancı <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> çekmek için değil, kendi vatandaşlarının dışarıya döviz çıkarmasını önlemek için de <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve özel sağlık bölgeleri kuruyor.</p>

<p>Geçtiğimiz hafta yayımlanan <a href="/haber/saglik-turizminde-tek-ulkeye-bagimlilik-riski-sarawakin-yuzde-70-endonezya-dersi">Sarawak'ın %70 Endonezya bağımlılığı</a> ve <a href="/haber/penang-285-bin-saglik-turisti-2026">Penang sağlık turizmi verileri</a> dikkate alındığında, Endonezya'nın içeride kapasite artışı sağlaması özellikle Malezya ve Singapur'daki özel hastaneler için uzun vadeli bir rekabet sinyali niteliği taşıyor.</p>

<blockquote>
  <strong>Editoryal Not:</strong> Endonezya'nın Sanur, Banten ve Batam sağlık özel ekonomik bölgeleri bir kamu politikası hedefidir; açıklanan 150 trilyon rupilik döviz tasarrufu şimdiden gerçekleşmiş bir ekonomik veri olarak sunulmamalıdır.
</blockquote>
`
  },
  {
    slug: 'turkiye-misir-ushas-saglik-is-birligi-2026',
    title: 'Türkiye ve Mısır Sağlık Alanında İş Birliği Olanaklarını Görüştü',
    spot: 'Mısır sağlık heyeti 23 Ekim 2026\'da USHAŞ\'ı ziyaret etti; görüşmede uluslararası hasta hizmetleri, tıbbi cihaz ve ilaç tedariki başlıklarındaki iş birliği potansiyeli ele alındı.',
    category: 'pazarlar',
    contentType: 'haber',
    country: 'Mısır',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:45:00.000Z',
    readingTime: 4,
    isHeadline: false,
    isSecondaryHeadline: true,
    isEditorPick: false,
    featuredImage: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'USHAŞ merkezinde gerçekleştirilen Türkiye–Mısır resmî sağlık heyeti görüşmesi.',
    imageSource: 'USHAŞ Resmî Açıklaması',
    tags: ['USHAŞ', 'Mısır', 'HealthTürkiye', 'Tıbbi Cihaz', 'İlaç Tedariki', 'Sağlık Diplomasisi'],
    sources: [
      {
        name: 'USHAŞ Resmî Açıklama — Mısır Sağlık Heyetinden Türkiye\'ye Resmî Ziyaret (23.10.2026)',
        url: 'https://www.ushas.gov.tr/misir-saglik-heyetinden-turkiyeye-resmi-ziyaret/',
        isOfficial: true
      }
    ],
    seoTitle: 'Türkiye–Mısır Sağlık Görüşmesi: USHAŞ Ziyaretinde Öne Çıkan Üç Başlık',
    seoDescription: 'Mısır sağlık heyeti 23 Ekim 2026\'da USHAŞ\'ı ziyaret etti. HealthTürkiye uluslararası hasta yaklaşımı, ilaç ve tıbbi cihaz tedariki potansiyeli görüşüldü.',
    content: `
<div class="p-4 bg-teal-50 border-l-4 border-[#00A6A6] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Gerçekleşmiş resmî temas (Tarih: 23 Ekim 2026). Duyuruda imzalanmış ticari protokol, yatırım tutarı veya kesinleşmiş hasta sevk anlaşması yer almadı.
</div>

<p>Mısır'dan gelen resmî sağlık heyeti, 23 Ekim 2026 tarihinde Uluslararası Sağlık Hizmetleri A.Ş.'yi (USHAŞ) ziyaret ederek kurum yöneticileriyle bir araya geldi. USHAŞ tarafından yayımlanan resmî açıklamaya göre görüşmede Türkiye'nin sağlık altyapısı, USHAŞ'ın kurumsal faaliyetleri ve <strong>HealthTürkiye</strong> çatı markasının uluslararası sağlık hizmetleri yaklaşımı ele alındı.</p>

<h2>Görüşülen potansiyel alanlar: Uluslararası hasta, tıbbi cihaz ve ilaç tedariki</h2>
<p>Türkiye–Mısır sağlık temaslarında öne çıkan üç ana başlık, her biri <strong>görüşülen iş birliği potansiyeli</strong> çerçevesinde değerlendirildi:</p>
<ul>
  <li><strong>Uluslararası hasta hizmetleri potansiyeli:</strong> Türkiye'deki <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve <a href="/haber/saglik-turizmi-yetki-belgesi-listeleri-5-ekim-2026">yetki belgesi</a> sahibi sağlık tesislerinde ileri cerrahi ve kompleks tedaviler için <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> koordinasyon mekanizmalarının tanıtılması.</li>
  <li><strong>Tıbbi cihaz tedariki potansiyeli:</strong> Türkiye'nin medikal sanayi ve tıbbi cihaz üretim kapasitesinin Mısır sağlık kurumlarının tedarik süreçleriyle buluşturulması olasılığı.</li>
  <li><strong>İlaç ve sağlık ürünleri tedariki potansiyeli:</strong> İki ülke arasında ilaç, biyoteknoloji ve sağlık ekipmanları ticaretinde ilgili <a href="/kategori/mevzuat">mevzuat</a> çerçevesinde kurumsal iletişim kanallarının geliştirilmesi.</li>
</ul>

<p>Kuzey Afrika ve Orta Doğu bölgesine yönelik <a href="/kategori/pazarlar">ülke rehberleri</a> ve <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> incelendiğinde, kamu kurumları arasındaki doğrudan temasların yalnızca hasta hareketliliğine değil, sağlık endüstrisi ihracatına da zemin hazırlama amacı taşıdığı görülüyor.</p>

<blockquote>
  <strong>Editoryal Doğrulama Notu:</strong> 23 Ekim tarihli USHAŞ açıklaması resmî bir ziyaret ve istişare bilgisidir. Açıklamada imzalanmış bağlayıcı bir protokol, yatırım tutarı veya gerçekleşmiş hasta sevk anlaşması bildirilmemektedir; görüşülen başlıklar kesinleşmiş ticari anlaşma gibi sunulmamalıdır.
</blockquote>
`
  },
  {
    slug: 'yatakli-tedavi-kurumlari-yonetmeligi-saglik-kurulu-degisikligi-2026',
    title: 'Hastanelerde Sağlık Kurulu Kuralları Değişti: Kaldırılan 8 Madde Ne Anlama Geliyor?',
    spot: '24 Ekim 2026 tarihli ve 33410 sayılı Resmî Gazete\'de yayımlanan 11928 sayılı Cumhurbaşkanı Kararı ile Yataklı Tedavi Kurumları İşletme Yönetmeliği\'nin 22–29. maddeleri yürürlükten kaldırıldı.',
    category: 'mevzuat',
    contentType: 'mevzuat',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:40:00.000Z',
    readingTime: 5,
    isHeadline: false,
    isSecondaryHeadline: true,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&auto=format&fit=crop&q=80',
    imageCaption: '24 Ekim 2026 tarihli Resmî Gazete\'de yayımlanan Yataklı Tedavi Kurumları İşletme Yönetmeliği değişikliği.',
    imageSource: 'T.C. Resmî Gazete',
    tags: ['Resmî Gazete', 'Yataklı Tedavi Kurumları', 'Sağlık Kurulu', 'Sağlık Mevzuatı', 'Mevzuat'],
    sources: [
      {
        name: 'Resmî Gazete — 24 Ekim 2026 (Sayı: 33410)',
        url: 'https://resmigazete.gov.tr/24.10.2026',
        isOfficial: true
      },
      {
        name: 'Cumhurbaşkanı Kararı (Karar Sayısı: 11928) PDF Metni',
        url: 'https://www.resmigazete.gov.tr/eskiler/2026/10/20261024-9.pdf',
        isOfficial: true
      }
    ],
    seoTitle: 'Yataklı Tedavi Kurumları Yönetmeliğinde 8 Madde Kaldırıldı: Sağlık Kurulu Değişikliği',
    seoDescription: '24 Ekim 2026 tarihli Resmî Gazete\'de yayımlanan 11928 sayılı kararla Yataklı Tedavi Kurumları İşletme Yönetmeliği\'nin 22-29. maddeleri kaldırıldı. Düzenlemenin kapsamı.',
    content: `
<div class="p-4 bg-blue-50 border-l-4 border-[#102A43] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Yürürlükte olan genel sağlık mevzuatı değişikliği (Tarih: 24 Ekim 2026 · Resmî Gazete: 33410 · Karar: 11928). Doğrudan bir sağlık turizmi yetki belgesi düzenlemesi değildir.
</div>

<p>24 Ekim 2026 tarihli ve 33410 sayılı Resmî Gazete'de yayımlanan <strong>11928 sayılı Karar</strong> ile <em>Yataklı Tedavi Kurumları İşletme Yönetmeliği</em>nin sağlık kurullarına ilişkin <strong>22 ila 29. maddeleri</strong> (toplam sekiz madde) yürürlükten kaldırıldı.</p>

<h2>Kaldırılan 8 madde ne anlama geliyor? Sağlık kurulu raporları kalktı mı?</h2>
<p>Yataklı Tedavi Kurumları İşletme Yönetmeliği içerisindeki eski sağlık kurulu maddelerinin yürürlükten kaldırılması, hastanelerde sağlık kurulu raporlarının tamamen sona erdiği anlamına <strong>gelmemektedir</strong>. Sağlık kurumlarında sağlık kurulu teşkili, rapor düzenleme usulleri, itiraz süreçleri ve elektronik rapor standartları ayrıca yürürlükte bulunan <strong>Sağlık Raporları Yönetmeliği</strong> ve ilgili Bakanlık yönergeleri kapsamında yürütülmektedir.</p>

<p>Bu değişiklik, eski tarihli işletme yönetmeliği hükümleri ile güncel sağlık raporları mevzuatı arasındaki mükerrerliği ortadan kaldırarak <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve yataklı tedavi kurumlarının hangi <a href="/kategori/mevzuat">mevzuat</a> setini uygulayacağını sadeleştirmektedir.</p>

<h2>Sağlık turizmi mevzuatı ile karıştırılmamalı</h2>
<p>Sektör paydaşları açısından en kritik editoryal ayrım şudur: 24 Ekim 2026 tarihli bu karar genel bir sağlık kurumu işletme düzenlemesidir; <a href="/haber/uluslararasi-saglik-turizmi-ve-turistin-sagligi-hakkinda-yonetmelik-madde-madde-aciklama">uluslararası sağlık turizmi mevzuatı</a>, <a href="/haber/saglik-turizmi-yetki-belgesi-nedir-kimler-almak-zorunda">yetki belgesi</a> alma şartları veya <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> kabul kriterlerini doğrudan değiştiren bir hüküm içermemektedir.</p>

<p>Uluslararası sağlık turizmi yetki belgesine sahip tesislerin yükümlülükleri için 26 Nisan 2025 tarihli yönetmelik ve <a href="/haber/2026-saglik-turizmi-yetki-belgesi-takip-tablosu">2026 yetki belgesi takip tablosu</a> ile <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> ve <a href="/kategori/pazarlar">ülke rehberleri</a> izlenmeye devam edilmelidir.</p>

<blockquote>
  <strong>Mevzuat Doğrulama Notu:</strong> 24 Ekim 2026 tarihli ve 11928 sayılı karar yürürlüktedir. Haber ve bilgi notlarında bu düzenleme "sağlık turizmi yönetmeliği değişti" şeklinde etiketlenmemeli, genel sağlık mevzuatı kapsamında değerlendirilmelidir.
</blockquote>
`
  },
  {
    slug: 'saglik-turizmi-banka-acenta-ortakligi-banglades',
    title: 'Sağlık Turizminde Banka–Acenta Ortaklığı: Bangladeş\'ten Yeni Hasta Kazanım Modeli',
    spot: 'Bangladeş\'te Midland Bank ile medikal turizm aracı kuruluşu Plan Medi Trip, banka müşterileri ve çalışanlarına Hindistan, Tayland ve Çin\'de tedavi ve seyahat kolaylıkları sunmak üzere mutabakat imzaladı.',
    category: 'pazarlama',
    contentType: 'haber',
    country: 'Bangladeş',
    region: 'Asya',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:35:00.000Z',
    readingTime: 5,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Bankacılık müşteri kanalları ile medikal seyahat organizasyonunun entegrasyonu.',
    imageSource: 'The Business Standard / Midland Bank',
    tags: ['Bangladeş', 'Midland Bank', 'Plan Medi Trip', 'Banka Ortaklığı', 'Hasta Kazanımı', 'Asya Pazarı'],
    sources: [
      {
        name: 'The Business Standard — Midland Bank, Plan Medi Trip partner to offer international healthcare benefits (20.10.2026)',
        url: 'https://www.tbsnews.net/economy/corporates/midland-bank-plan-medi-trip-partner-offer-international-healthcare-benefits',
        isOfficial: false
      },
      {
        name: 'Midland Bank Resmî Duyurusu (18.10.2026 güncellemesi)',
        url: 'https://www.midlandbankbd.net/midland-bank-plc-signs-mou-with-plan-medi-trip-ltd-to-offer-exclusive-healthcare-benefits/',
        isOfficial: true
      }
    ],
    seoTitle: 'Sağlık Turizminde Banka–Acenta Ortaklığı: Bangladeş Midland Bank ve Plan Medi Trip Modeli',
    seoDescription: 'Bangladeş\'te Midland Bank ile Plan Medi Trip, Hindistan, Tayland ve Çin\'de sağlık turizmi hizmetleri için mutabakat imzaladı. Bankaların hasta kazanım kanalına dönüşümü.',
    content: `
<div class="p-4 bg-teal-50 border-l-4 border-[#00A6A6] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> İmzalanmış mutabakat zaptı / MoU (Banka duyurusu güncellemesi: 18 Ekim 2026 · Haber tarihi: 20 Ekim 2026). Sunulan indirim ve avantajlar sözleşme koşullarına bağlıdır.
</div>

<p>Bangladeş merkezli <strong>Midland Bank PLC</strong> ile medikal turizm aracı kuruluşu <strong>Plan Medi Trip Ltd</strong>, bankanın belirli müşteri gruplarına (kart sahipleri ve seçili segmentler) ve banka çalışanlarına yurt dışı sağlık hizmetlerinde kolaylık sağlamak amacıyla bir mutabakat zaptı (MoU) imzaladı. Bankanın kurumsal sayfasında 18 Ekim 2026'da güncellenen duyuru, 20 Ekim 2026'da ülke basınında haberleştirildi.</p>

<h2>Paket kapsamında hangi destinasyonlar ve hizmetler var?</h2>
<p>İmzalanan mutabakata göre Plan Medi Trip, Midland Bank müşterilerine başta <strong>Hindistan</strong>, <strong>Tayland</strong> ve <strong>Çin</strong> olmak üzere anlaşmalı sağlık destinasyonlarında şu operasyonel destekleri sunmayı taahhüt ediyor:</p>
<ul>
  <li>Tıbbi vize (medical visa) başvuru ve evrak desteği,</li>
  <li>Havalimanı karşılama ve transfer organizasyonu,</li>
  <li>Yurt dışındaki hastanelerde uzman hekim randevusu ve tedavi planlama koordinasyonu,</li>
  <li>Sözleşme koşullarına bağlı hizmet ve koordinasyon avantajları.</li>
</ul>

<h2>Bankalar ödeme aracından hasta dağıtım kanalına dönüşüyor</h2>
<p>Asya pazarında daha önce incelediğimiz <a href="/haber/malezya-saglik-turizmi-bankalar-maybank-mhtc">Malezya Maybank–MHTC iş birliği</a> ve Filipinler'deki <a href="/haber/bankalar-saglik-hizmetinin-dagitim-kanalina-donusuyor-concierge-modeli">banka–hastane concierge modeli</a> sonrasında Bangladeş'ten gelen bu haber, finans kuruluşlarının doğrudan aracı kuruluşlarla çalışarak sınır ötesi <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> yönlendirme kanalına dönüştüğünü gösteriyor.</p>

<p>Türkiye'deki <a href="/haber/saglik-turizmi-yetki-belgesi-nedir-kimler-almak-zorunda">yetki belgesi</a> sahibi aracı kuruluşlar ve <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ile özel sağlık grupları açısından bu model önemli bir referans niteliğinde. Ancak Türkiye'de yürürlükteki <a href="/kategori/mevzuat">mevzuat</a> uyarınca tanıtım ve hasta yönlendirme süreçlerinde indirim veya kampanya ifadelerinin yasal sınırları dikkatle gözetilmeli; hedef <a href="/kategori/pazarlar">ülke rehberleri</a> ve <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> üzerinden kurumsal finans ortaklıkları kurgulanmalıdır.</p>

<blockquote>
  <strong>Editoryal Not:</strong> Midland Bank ve Plan Medi Trip arasındaki mutabakat imzalanmış bir kurumsal iş birliğidir; ancak duyuruda kaç hastanın yönlendirildiği veya anlaşmanın mali hacmi açıklanmamıştır.
</blockquote>
`
  },
  {
    slug: 'batam-penang-direkt-ucus-medikal-turizm',
    title: 'Penang\'a Yeni Direkt Uçuş: Ulaşım Sağlık Turizmi Rekabetini Nasıl Etkiliyor?',
    spot: 'Batik Air\'in Endonezya\'nın Batam kenti ile Malezya\'nın medikal turizm merkezi Penang arasındaki direkt uçuşları 18 Ekim 2026\'da başladı; hat haftada üç sefer olarak planlandı.',
    category: 'dunya',
    contentType: 'haber',
    country: 'Malezya',
    region: 'Asya',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:30:00.000Z',
    readingTime: 4,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: false,
    featuredImage: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Bölgesel doğrudan hava bağlantılarının medikal seyahat erişimine etkisi.',
    imageSource: 'TTR Weekly / The Rakyat Post',
    tags: ['Penang', 'Batam', 'Malezya', 'Endonezya', 'Batik Air', 'Hava Ulaşımı', 'Medikal Turizm'],
    sources: [
      {
        name: 'TTR Weekly — Batik Air introduces Batam-Penang flights (21.10.2026)',
        url: 'https://www.ttrweekly.com/site/2026/10/batik-air-introduces-batam-penang-flights/',
        isOfficial: false
      },
      {
        name: 'The Rakyat Post — Batik Air marks inaugural Batam-Penang flight (20.10.2026)',
        url: 'https://www.therakyatpost.com/living/2026/10/20/batik-air-marks-inaugural-batam-penang-flight-advancing-northern-malaysias-tourism-and-medical-travel-potential/',
        isOfficial: false
      }
    ],
    seoTitle: 'Batam–Penang Direkt Uçuşu Başladı: Medikal Turizmde Ulaşım Rekabeti',
    seoDescription: 'Batik Air, 18 Ekim 2026\'da Endonezya Batam ile Malezya Penang arasında haftada üç seferlik direkt uçuş başlattı. Sağlık turizminde doğrudan ulaşımın ekonomisi.',
    content: `
<div class="p-4 bg-teal-50 border-l-4 border-[#00A6A6] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Başlamış sefer (İlk uçuş: 18 Ekim 2026 · Haber tarihi: 20–21 Ekim 2026). Hat açılışı gerçekleşti; ancak bu gelişme şimdiden sağlık turisti sayısında artış yaşandığının kanıtı değildir.
</div>

<p>Havayolu şirketi <strong>Batik Air</strong>, Endonezya'nın Riau Takımadaları eyaletindeki sanayi ve liman kenti <strong>Batam</strong> ile Kuzey Malezya'nın önde gelen sağlık turizmi destinasyonu <strong>Penang</strong> arasındaki direkt uçuş hattını 18 Ekim 2026 tarihinde başlattı. 20 ve 21 Ekim tarihli sektör haberlerinde, güzergâhta <strong>haftada üç sefer</strong> düzenleneceği bildirildi.</p>

<h2>Hasta ve refakatçi seyahat maliyetinde doğrudan uçuşun rolü</h2>
<p>Havayolu ve Penang turizm yetkilileri, yeni hattın iş ve tatil seyahatlerinin yanı sıra <strong>medikal seyahat (medical travel)</strong> için de erişimi kolaylaştıracağını vurguladı. Daha önce aktarmalı uçuşlarla veya feribot+uçak kombinasyonuyla Penang'a ulaşan Batam ve çevre ada sakinleri için doğrudan uçuş; seyahat süresini, aktarma yorgunluğunu ve refakatçi konaklama maliyetini azaltma potansiyeli taşıyor.</p>

<p>Penang'ın <a href="/haber/penang-285-bin-saglik-turisti-2026">altı ayda 285 bin sağlık turisti</a> çektiği <a href="/haber/dunyada-saglik-turizmi-istatistikleri-pazar-hasta-ve-gelir-verileri">sağlık turizmi istatistikleri</a> göz önüne alındığında, Endonezya kaynaklı <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> akışında ikincil şehirlerden açılan direkt uçuşların stratejik bir rekabet aracı olarak kullanıldığı görülüyor. Öte yandan Endonezya hükümetinin Batam'ı da kapsayan <a href="/haber/endonezya-saglik-ozel-ekonomik-bolgeleri-2026">sağlık özel ekonomik bölgeleri</a> hamlesi, Batam–Penang hattındaki hasta akışının yönünü çift taraflı bir rekabete dönüştürebilir.</p>

<h2>Türkiye destinasyonları için çıkarım</h2>
<p>Türkiye'de İstanbul ve Antalya dışındaki <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve <a href="/haber/saglik-turizmi-yetki-belgesi-listeleri-5-ekim-2026">yetki belgesi</a> sahibi özel merkezlerin ilgili <a href="/kategori/mevzuat">mevzuat</a> ve hedef <a href="/kategori/pazarlar">ülke rehberleri</a> stratejilerinde yalnızca dijital reklam değil, kaynak şehirlerden doğrudan uçuş frekansları da belirleyici rol oynamaktadır.</p>

<blockquote>
  <strong>Editoryal Doğrulama Notu:</strong> Batam–Penang uçuş hattı fiilen başlamıştır; ancak bir uçuş hattının açılmış olması, sağlık turisti sayısında şimdiden ölçülebilir bir artış gerçekleştiğini kanıtlamaz. Gerçek hasta etkisi ilerleyen çeyrek verileriyle teyit edilmelidir.
</blockquote>
`
  },
  {
    slug: 'estetik-ve-kozmetik-uygulamalari-sertifikali-egitim-yetki-belgesi-farki-2026',
    title: 'Estetik Uygulamalarda Sertifika ile Sağlık Turizmi Yetki Belgesi Aynı Şey mi?',
    spot: 'USHAŞ, Sağlık Hizmetleri Genel Müdürlüğü tarafından yürütülen Estetik ve Kozmetik Uygulamaları Sertifikalı Eğitim Programı 2026 yılı 5. dönem başvurularının 22 Ekim–1 Kasım 2026 tarihleri arasında alınacağını duyurdu.',
    category: 'mevzuat',
    contentType: 'mevzuat',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:25:00.000Z',
    readingTime: 6,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: false,
    featuredImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Sağlık personelinin mesleki sertifikalı eğitim süreçleri ile kurumsal sağlık turizmi yetkilendirme ayrımı.',
    imageSource: 'USHAŞ / SHGM',
    tags: ['Estetik ve Kozmetik Sertifikası', 'SHGM', 'USHAŞ', 'Sağlık Turizmi Yetki Belgesi', 'TÜSKA', 'Mevzuat Rehberi'],
    sources: [
      {
        name: 'USHAŞ — Estetik ve Kozmetik Uygulamaları Sertifikalı Eğitim Programı Hakkında Duyuru (22.10.2026)',
        url: 'https://www.ushas.gov.tr/estetik-ve-kozmetik-uygulamalari-sertifikali-egitim-programi-hakkinda-duyuru/',
        isOfficial: true
      },
      {
        name: 'Sağlık Turizmi Daire Başkanlığı — Sağlık Turizmi Sertifikasyon Kriter Seti',
        url: 'https://shgmturizmdb.saglik.gov.tr/TR-118129/saglik-turizmi-sertifikasyon-kriter-seti.html',
        isOfficial: true
      }
    ],
    seoTitle: 'Estetik Sertifikalı Eğitim Başvuruları (22 Ekim–1 Kasım 2026) ve Yetki Belgesi Farkı',
    seoDescription: 'SHGM Estetik ve Kozmetik Uygulamaları Sertifikalı Eğitim Programı 2026 5. dönem başvuruları 22 Ekim–1 Kasım\'da. Mesleki sertifika, sağlık turizmi yetki belgesi ve TÜSKA akreditasyonu farkları.',
    content: `
<div class="p-4 bg-blue-50 border-l-4 border-[#102A43] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Resmî eğitim duyurusu (Duyuru tarihi: 22 Ekim 2026 · Başvuru dönemi: 22 Ekim–1 Kasım 2026). Bu mesleki sertifika, uluslararası sağlık turizmi yetki belgesi yerine geçmez.
</div>

<p>Uluslararası Sağlık Hizmetleri A.Ş. (USHAŞ), T.C. Sağlık Bakanlığı Sağlık Hizmetleri Genel Müdürlüğü (SHGM) tarafından yürütülen <strong>Estetik ve Kozmetik Uygulamaları Sertifikalı Eğitim Programı 2026 Yılı 5. Dönem</strong> başvuru duyurusunu 22 Ekim 2026 tarihinde paylaştı. Duyuruya göre başvurular <strong>22 Ekim – 1 Kasım 2026</strong> tarihleri arasında gerçekleştirilecek.</p>

<h2>Kritik ayrım: Mesleki sertifika, sağlık turizmi yetki belgesi ve akreditasyon farkları</h2>
<p>Sektörde sıkça birbirine karıştırılan üç farklı kavramın hukuki ve operasyonel sınırları <a href="/kategori/mevzuat">mevzuat</a> açısından tamamen ayrıdır:</p>

<div class="overflow-x-auto my-6">
  <table class="w-full text-left border-collapse border border-slate-200 text-sm">
    <thead>
      <tr class="bg-slate-100 text-slate-800">
        <th class="p-3 border border-slate-200">Belge / Süreç Türü</th>
        <th class="p-3 border border-slate-200">Kimi Kapsar?</th>
        <th class="p-3 border border-slate-200">Dayanak ve Takvim</th>
        <th class="p-3 border border-slate-200">Yabancı Hasta Kabul Yetkisi Verir mi?</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-3 border border-slate-200 font-semibold">1. Estetik ve Kozmetik Sertifikalı Eğitim</td>
        <td class="p-3 border border-slate-200">İlgili branş hekimleri / sağlık personeli (bireysel mesleki yetkinlik)</td>
        <td class="p-3 border border-slate-200">SHGM Sertifikalı Eğitim Mevzuatı (5. Dönem: 22 Ekim–1 Kasım 2026)</td>
        <td class="p-3 border border-slate-200"><strong>Hayır.</strong> Tek başına sağlık turizmi yetki belgesi yerine geçmez.</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-semibold">2. Uluslararası Sağlık Turizmi Yetki Belgesi</td>
        <td class="p-3 border border-slate-200">Sağlık tesisleri (hastane, tıp merkezi, muayenehane) ve aracı kuruluşlar</td>
        <td class="p-3 border border-slate-200">26 Nisan 2025 tarihli Yönetmelik (<a href="/haber/saglik-turizmi-yetki-belgesi-listeleri-5-ekim-2026">5 Ekim 2026 güncel listeleri</a>)</td>
        <td class="p-3 border border-slate-200"><strong>Evet.</strong> Uluslararası sağlık turizmi faaliyeti için zorunlu kurumsal belgedir.</td>
      </tr>
      <tr>
        <td class="p-3 border border-slate-200 font-semibold">3. TÜSKA Akreditasyonu / Bakanlık Sertifikasyonu</td>
        <td class="p-3 border border-slate-200">Yetki belgeli sağlık tesisleri (türüne göre akreditasyon veya sertifikasyon)</td>
        <td class="p-3 border border-slate-200">11 Haziran 2026 duyurusu uyarınca son tarih: <strong>31 Aralık 2026</strong></td>
        <td class="p-3 border border-slate-200">Mevcut kurumsal yetki belgesinin sürdürülmesi için tamamlayıcı kalite şartıdır.</td>
      </tr>
    </tbody>
  </table>
</div>

<h2>Uygulayıcılar ve sağlık kurumları neyi kontrol etmeli?</h2>
<p>Bir hekimin SHGM onaylı mesleki eğitim sertifikasına sahip olması, görev yaptığı muayenehane veya kliniğin <a href="/haber/saglik-turizmi-yetki-belgesi-nedir-kimler-almak-zorunda">uluslararası sağlık turizmi yetki belgesi</a> olmadan yurt dışından <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> kabul edebileceği veya uluslararası tanıtım yapabileceği anlamına gelmez. Benzer şekilde <a href="/haber/bursa-saglik-turizmi-egitimi-kurslar-sertifika-ve-basvuru">sağlık turizmi eğitim ve sertifika programları</a> incelenirken eğitimin resmî SHGM programı olup olmadığı teyit edilmelidir.</p>

<p>Ayrıca <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve özel tesislerin <a href="/haber/saglik-turizmi-sertifikasyon-kriter-seti-yeni-standartlar">sertifikasyon kriter seti</a> takvimini, <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> ve <a href="/kategori/pazarlar">ülke rehberleri</a> gereklilikleriyle birlikte takip etmesi gerekmektedir.</p>

<blockquote>
  <strong>Editoryal Uyarı:</strong> Estetik ve Kozmetik Uygulamaları Sertifikalı Eğitim Programı'na başvuru ve uygulama yetkisi koşulları yalnızca SHGM ve USHAŞ'ın resmî ilan metninden kontrol edilmelidir.
</blockquote>
`
  },
  {
    slug: 'turkiye-sac-ekimi-yabanci-basin-akreditasyon',
    title: 'Saç Ekimi İçin Yabancı Basında Yeni Vurgu: Akreditasyon ve Hasta Güvenliği',
    spot: 'BioSpace\'in basın bülteni bölümünde 23 Ekim 2026\'da Türkiye saç ekimi sektörünü akreditasyon ve hasta güvenliği üzerinden ele alan bir yayın yer aldı; kurumsal bültenler ile bağımsız haberler ayrı değerlendirilmeli.',
    category: 'analiz',
    contentType: 'analiz',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:20:00.000Z',
    readingTime: 6,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Uluslararası medyada sağlık turizmi görünürlüğü: organik haber, sendikasyon ve basın bülteni ayrımı.',
    imageSource: 'Sağlık Turizmi Radarı Medya Analiz Masası',
    tags: ['Saç Ekimi', 'Yabancı Basın', 'Akreditasyon', 'Hasta Güvenliği', 'Medya Ölçümü', 'Veri Doğrulama'],
    sources: [
      {
        name: 'BioSpace — Press Releases: Inside Turkey\'s Hair Restoration Boom (23.10.2026)',
        url: 'https://www.biospace.com/press-releases/inside-turkeys-hair-restoration-boom-why-accreditation-and-patient-safety-governance-now-define-a-2-billion-sector',
        isOfficial: false
      },
      {
        name: 'Avrupa Gazete — Kamu Hastaneleri ile Sağlık Turizmi Aracı Kuruluşları Buluştu (23.10.2026)',
        url: 'https://www.avrupagazete.co.uk/kamu-hastaneleri-ile-saglik-turizmi-araci-kuruluslarin-temsilcileri-bulustu',
        isOfficial: false
      },
      {
        name: 'Sağlık Aktüel — 2026 İlk Yarı Sağlık Turizmi Verileri Haberi (18-19.10.2026)',
        url: 'https://www.saglikaktuel.com/haber/haber/haber/yazi/yazi/yazi/haber/saglik-turizminde-hasta-sayisi-duserken-gelir-artti-kisi-basi-harcama-2-bin-600-108695.htm',
        isOfficial: false
      }
    ],
    seoTitle: 'Yabancı Basında Türkiye Saç Ekimi İmajı: Akreditasyon, Hasta Güvenliği ve Medya Ölçümü',
    seoDescription: '23 Ekim 2026\'da BioSpace basın bülteni bölümünde Türkiye saç ekimi pazarında akreditasyon ve hasta güvenliği öne çıkarıldı. Basın bülteni, sendikasyon ve istatistik doğrulama rehberi.',
    content: `
<div class="p-4 bg-amber-50 border-l-4 border-amber-600 text-xs text-slate-700 mb-6 rounded-r">
  <strong>Kaynak Türü Uyarısı:</strong> BioSpace'te 23 Ekim 2026'da yayımlanan içerik <em>Press Releases (Basın Bülteni / Promosyonel İçerik)</em> kategorisindedir; bağımsız araştırmacı gazetecilik ürünü değildir.
</div>

<p>Türkiye'nin uluslararası sağlık turizmi iletişiminde kullanılan argümanlar değişiyor. 23 Ekim 2026 tarihinde yaşam bilimleri ve sağlık platformu <strong>BioSpace</strong>'in <em>Press Releases</em> (Basın Bültenleri) bölümünde yayımlanan bir metinde, Türkiye'deki saç restorasyonu ve saç ekimi sektörü; <strong>akreditasyon</strong>, <strong>hekim sorumluluğu</strong> ve <strong>hasta güvenliği yönetişimi</strong> kavramları üzerinden ele alındı.</p>

<h2>Fiyat rekabetinden klinik yönetişim anlatısına geçiş</h2>
<p>Söz konusu bültende, yabancı hastaların karar süreçlerinde artık yalnızca uygun fiyatlı paketlerin değil; klinik denetim, hekim katılımı ve kurumsal akreditasyon standartlarının belirleyici olduğu vurgulanıyor. Bu iletişim dili, Türkiye'nin <a href="/haber/2025-saglik-turizmi-yonetmeligi-degisen-18-madde">2025 sağlık turizmi yönetmeliği</a>, ilgili <a href="/kategori/mevzuat">mevzuat</a> hükümleri ve <a href="/haber/saglik-turizmi-yetki-belgesi-sartlari-2026-guncel-kontrol-listesi">yetki belgesi</a> denetimleriyle uyumlu bir mesaj taşısa da yayının niteliği doğru sınıflandırılmalıdır:</p>
<ul>
  <li><strong>Bağımsız gazetecilik değil, basın bülteni:</strong> Yayın, BioSpace'in editoryal haber merkezinin bağımsız araştırması değil, haber ajansı dağıtımlı kurumsal bir basın bültenidir.</li>
  <li><strong>Pazar büyüklüğü tahminlerine dikkat:</strong> Bültende özel araştırma şirketlerine dayandırılan "2 milyar dolarlık sektör" gibi 2025 pazar büyüklüğü tahminleri, TÜİK veya USHAŞ'ın resmî <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> ile aynı veri tanımını kullanmayabilir ve doğrudan resmî gelirlerle eşitlenmemelidir.</li>
  <li><strong>Ajans sendikasyonu ayrımı:</strong> Aynı gün (23 Ekim 2026) İngiltere merkezli Türkçe yayın yapan <em>Avrupa Gazete</em>'de yer alan <a href="/haber/ankara-kamu-hastaneleri-saglik-turizmi-araci-kuruluslar">Ankara kamu hastaneleri–aracı kuruluş buluşması</a> haberi ise DHA kaynaklı bir ajans aktarımıdır; <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> alanındaki bu içerik, uluslararası yabancı dildeki bağımsız editoryal ilgiyle eş tutulmamalıdır.</li>
</ul>

<h2>Yabancı basında sağlık turizmi görünürlüğü için medya ölçüm modeli</h2>
<p>Sağlık kurumları ve politika yapıcılar Türkiye'nin hedef <a href="/kategori/pazarlar">ülke rehberleri</a> (örneğin <a href="/haber/ingiltere-turkiye-saglik-turizmi-talep-raporu-2026">İngiltere talep raporu</a>) kapsamındaki medya yansımalarını ölçerken yayınları şu altı ayrı kategoride sınıflandırmalıdır:</p>
<ol>
  <li><strong>Organik bağımsız haber:</strong> Yabancı basın kuruluşunun kendi muhabiri veya editörü tarafından hazırlanan editoryal içerik.</li>
  <li><strong>Ajans sendikasyonu:</strong> Yerel veya ulusal ajans (AA, DHA vb.) bültenlerinin yurt dışı Türkçe veya yerel sitelerde yeniden yayımlanması.</li>
  <li><strong>Basın bülteni (Press Release):</strong> PR tel servisleri üzerinden dağıtılan kurumsal duyurular.</li>
  <li><strong>Sponsorlu içerik / Advertorial:</strong> Reklam bütçesiyle yayımlanan tanıtım yazıları.</li>
  <li><strong>Akademik araştırma ve resmî rehberler:</strong> Üniversite yayınları veya yabancı kamu otoritelerinin <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> bilgilendirme kılavuzları.</li>
  <li><strong>Klinik blogu ve şirket yayını:</strong> Sağlık kuruluşlarının kendi web sitelerinde ürettiği içerikler.</li>
</ol>

<h2>Veri doğrulama uyarısı: 2026 ilk yarı hasta ve gelir verilerindeki aritmetik fark</h2>
<p>18 Ekim'de haberleştirilip 19 Ekim'de sektörel mecralarda yeniden paylaşılan 2026 ilk yarı sağlık turizmi verilerinde <strong>563.327 hasta</strong> ve <strong>1,58 milyar dolar gelir</strong> rakamlarıyla birlikte <em>"hasta başına harcama 2.600 dolar"</em> ifadesi aynı metinde aktarılmaktadır. Oysa basit aritmetik bölme (1.580.000.000 / 563.327) yaklaşık <strong>2.805 dolar</strong> sonucunu vermektedir. İki rakam arasındaki fark, <a href="/haber/saglik-turizmi-hasta-basina-tahmini-harcama">hasta başına harcama hesabı</a> yapılırken farklı alt dönemlerin veya farklı kapsamların (turistin sağlığı dahil/hariç) kullanılmasından kaynaklanabilir. Metodoloji resmî kaynaklardan doğrulanmadan bu rakamlardan yeni türev istatistik üretilmemelidir.</p>
`
  },
  {
    slug: 'ilac-imalathaneleri-ve-turkiye-kanser-enstitusu-yonetmelik-degisiklikleri-21-ekim-2026',
    title: '21 Ekim Sağlık Mevzuatı Özeti: İlaç İmalathaneleri ve Türkiye Kanser Enstitüsü Yönetmeliklerinde Neler Değişti?',
    spot: '21 Ekim 2026 tarihli ve 33407 sayılı Resmî Gazete\'de Beşeri Tıbbi Ürünler İmalathaneleri Yönetmeliği ile Türkiye Kanser Enstitüsü Yönetmeliği\'nde değişiklik yapan düzenlemeler yayımlandı.',
    category: 'mevzuat',
    contentType: 'mevzuat',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:15:00.000Z',
    readingTime: 5,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: false,
    featuredImage: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Tıbbi ürün üretim standartları ve onkoloji araştırmaları kurumsal yapılanma düzenlemeleri.',
    imageSource: 'Resmî Gazete / TEB',
    tags: ['Resmî Gazete', 'İlaç İmalathaneleri Yönetmeliği', 'Türkiye Kanser Enstitüsü', 'TÜSEB', 'Mevzuat'],
    sources: [
      {
        name: 'Resmî Gazete — 21 Ekim 2026 (Sayı: 33407)',
        url: 'https://resmigazete.gov.tr/21.10.2026',
        isOfficial: true
      },
      {
        name: 'Türk Eczacıları Birliği — Beşeri Tıbbi Ürünler İmalathaneleri Yönetmeliğinde Yapılan Değişiklik Hakkında',
        url: 'https://www.teb.org.tr/news/1aba30df-6955-4639-b3f2-dd96fe3ccca6/beseri-tibbi-urunler-imalathaneleri-yonetmeliginde-yapilan-degisiklik-hakkinda',
        isOfficial: false
      },
      {
        name: 'Mevfit — Türkiye Kanser Enstitüsü Yönetmeliğinde Değişiklik (21.10.2026)',
        url: 'https://mevfit.com/resmi-gazete/2026-10-21/229679',
        isOfficial: false
      }
    ],
    seoTitle: '21 Ekim 2026 Resmî Gazete: İlaç İmalathaneleri ve Türkiye Kanser Enstitüsü Yönetmeliği Değişikliği',
    seoDescription: '21 Ekim 2026 tarihli 33407 sayılı Resmî Gazete\'de Beşeri Tıbbi Ürünler İmalathaneleri Yönetmeliği ve Türkiye Kanser Enstitüsü Yönetmeliği değişti. Kapsam ve editoryal ayrım.',
    content: `
<div class="p-4 bg-blue-50 border-l-4 border-[#102A43] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Yürürlükte olan sağlık endüstrisi ve sağlık araştırmaları düzenlemeleri (Tarih: 21 Ekim 2026 · Resmî Gazete: 33407). Hastane veya sağlık turizmi aracı kuruluşu yetkilendirmesi değildir.
</div>

<p>21 Ekim 2026 tarihli ve 33407 sayılı Resmî Gazete'de sağlık endüstrisi üretimi ve bilimsel araştırma yapılanmasını ilgilendiren iki ayrı yönetmelik değişikliği yayımlandı. Her iki düzenleme de sağlık sektörü açısından önem taşırken, doğrudan <a href="/haber/saglik-turizmi-yetki-belgesi-nedir-kimler-almak-zorunda">sağlık turizmi yetki belgesi</a> rejimi değişikliği niteliğinde değildir.</p>

<h2>1. Beşeri Tıbbi Ürünler İmalathaneleri Yönetmeliği'nde hangi ürün grupları güncellendi?</h2>
<p>Yönetmelik değişikliğiyle ilaç ve sağlık ürünleri imalathanelerinin faaliyet kapsamı ile üretim yerlerine ilişkin tanım ve hükümler güncellendi. Düzenlemede özellikle şu ürün gruplarına ilişkin çerçeve netleştirildi:</p>
<ul>
  <li>Geleneksel bitkisel tıbbi ürünler,</li>
  <li>Aromaterapötik ürünler,</li>
  <li>Özel tıbbi amaçlı gıdalar,</li>
  <li>Tıbbi bitki çayları ve ilgili tamamlayıcı ürün grupları.</li>
</ul>
<p>Bu değişiklik, sağlık endüstrisi üreticilerinin üretim standartları ve ruhsat uyumu açısından bağlayıcıdır; ancak kliniklerin veya sağlık turizmi acentelerinin <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> kabul süreçlerini düzenleyen bir metin değildir.</p>

<h2>2. Türkiye Kanser Enstitüsü Yönetmeliği'nde kurumsal yapılanma</h2>
<p>Aynı tarihli Resmî Gazete'de yayımlanan diğer düzenleme ile <strong>Türkiye Kanser Enstitüsü Yönetmeliği</strong>'nde enstitü yapılanması ve bilim kurullarına ilişkin değişiklikler gerçekleştirildi. Düzenleme, onkoloji alanındaki bilimsel araştırmaların ve kurumsal koordinasyonun işleyişini güncelliyor.</p>

<p>Editoryal açıdan dikkat edilmesi gereken husus; bu yönetmelik değişikliğinin <strong>yeni bir onkoloji hastanesi açılışı veya kanser tedavisinde yeni bir klinik hizmet sunumu</strong> olarak lanse edilmemesidir. Onkoloji tedavisi için Türkiye'deki <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve özel merkezlere yönelik veriler <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a>, <a href="/kategori/mevzuat">mevzuat</a> ve <a href="/kategori/pazarlar">ülke rehberleri</a> üzerinden ayrıca izlenmektedir.</p>

<blockquote>
  <strong>Mevzuat Ayrımı:</strong> 21 Ekim 2026 tarihli her iki yönetmelik değişikliği de genel sağlık endüstrisi ve araştırma kurumu düzenlemesidir; sağlık tesislerinin uluslararası sağlık turizmi yetki belgesi şartlarını değiştirmemektedir.
</blockquote>
`
  },
  {
    slug: 'nijerya-400-yatakli-egitim-hastanesi-saglik-turizmi-akisi-2026',
    title: 'Nijerya\'da Sağlık Turizmini Azaltma Stratejisi: Yeni Hastaneler Hasta Akışını Değiştirir mi?',
    spot: 'Nijerya\'nın Borno eyaletindeki Maiduguri kentinde 13 uzmanlık alanına sahip 400 yataklı Kashim Ibrahim University Teaching Hospital 23 Ekim 2026\'da açıldı; hedef dışarıya hasta gidişini azaltmak.',
    category: 'dunya',
    contentType: 'haber',
    country: 'Nijerya',
    region: 'Afrika',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:10:00.000Z',
    readingTime: 4,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: false,
    featuredImage: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Gelişmekte olan kaynak ülkelerde yeni eğitim ve araştırma hastanesi yatırımları.',
    imageSource: 'IN Reporters',
    tags: ['Nijerya', 'Borno', 'Eğitim Hastanesi', 'Afrika Pazarı', 'Kaynak Ülke Analizi'],
    sources: [
      {
        name: 'IN Reporters — Shettima inaugurates 400-bed teaching hospital, schools in Borno (23.10.2026)',
        url: 'https://inreporters.ng/2026/10/23/shettima-inaugurates-400-bed-teaching-hospital-schools-in-borno/',
        isOfficial: false
      }
    ],
    seoTitle: 'Nijerya\'da 400 Yataklı Eğitim Hastanesi Açıldı: Kaynak Ülke Hasta Akışı Analizi',
    seoDescription: 'Nijerya Borno eyaletinde 23 Ekim 2026\'da 400 yataklı Kashim Ibrahim University Teaching Hospital açıldı. Kaynak ülkelerin yurt dışına hasta çıkışını azaltma yatırımları.',
    content: `
<div class="p-4 bg-teal-50 border-l-4 border-[#00A6A6] text-xs text-slate-700 mb-6 rounded-r">
  <strong>Durum Özeti:</strong> Açılış gerçekleşti (Tarih: 23 Ekim 2026). Tesis doğrudan yabancı hasta kabul merkezi olarak değil, bölgesel tedavi kapasitesini güçlendirme yatırımı olarak açıldı.
</div>

<p>Nijerya'nın Borno eyaletinin merkezi Maiduguri'de inşa edilen 400 yataklı <strong>Kashim Ibrahim University Teaching Hospital</strong>, 23 Ekim 2026 tarihinde düzenlenen törenle hizmete açıldı. 13 farklı uzmanlık alanı, ileri görüntüleme üniteleri ve tıp eğitimi altyapısıyla donatılan hastanenin, bölgedeki hastaların tanı ve tedavi amacıyla başka eyaletlere veya yurt dışına gitme ihtiyacını azaltması hedefleniyor.</p>

<h2>Sağlık turizmi rekabetinin diğer yüzü: Kaynak ülkelerin kapasite yatırımları</h2>
<p>Küresel <a href="/haber/dunyada-saglik-turizmi-istatistikleri-pazar-hasta-ve-gelir-verileri">sağlık turizmi istatistikleri</a> incelendiğinde Nijerya, Sahra Altı Afrika'dan Hindistan, Türkiye, Mısır ve Birleşik Krallık gibi destinasyonlara en fazla <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> gönderen ülkeler arasında yer alıyor. Aynı hafta içinde <a href="/haber/endonezya-saglik-ozel-ekonomik-bolgeleri-2026">Endonezya'nın sağlık özel ekonomik bölgeleri</a> ile döviz kaybını önleme hedefini açıklaması ve Nijerya'da yeni eğitim hastanelerinin devreye alınması, kaynak ülkelerde "hasta tutma" stratejilerinin güçlendiğini gösteriyor.</p>

<p>Bununla birlikte yeni bir kamu/üniversite hastanesinin açılması, yüksek teknoloji ve deneyimli multidisipliner ekip gerektiren üçüncü basamak tedavilerde (organ nakli, ileri onkolojik cerrahi, kompleks kardiyovasküler girişimler) yurt dışı talebinin anında kesileceği anlamına gelmez. Türkiye'deki <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve <a href="/haber/saglik-turizmi-yetki-belgesi-listeleri-5-ekim-2026">yetki belgesi</a> sahibi sağlık kuruluşlarının Afrika'ya yönelik <a href="/kategori/pazarlar">ülke rehberleri</a> ve <a href="/kategori/mevzuat">mevzuat</a> uyumlu iş birliklerinde birincil basamak yerine ileri uzmanlık gerektiren branşlara ve hekim eğitim ortaklıklarına odaklanması önem taşıyor.</p>

<blockquote>
  <strong>Editoryal Not:</strong> Maiduguri'deki 400 yataklı eğitim hastanesi açılışı fiilen gerçekleşmiştir; ancak tesis uluslararası sağlık turisti çekmek üzere değil, iç talebi karşılamak üzere konumlandırılmıştır.
</blockquote>
`
  },
  {
    slug: 'saglik-turizmi-radari-19-26-ekim-2026',
    title: 'Sağlık Turizmi Radarı — 19–26 Ekim 2026',
    spot: 'Tarama kesiti: 26 Ekim 2026 sabahı. USHAŞ ortak akıl çalıştayı, Ankara kamu hastaneleri–aracı kuruluş buluşması, Mısır sağlık heyeti ziyareti, Resmî Gazete düzenlemeleri ve dünyadan doğrulanmış gelişmeler.',
    category: 'analiz',
    contentType: 'analiz',
    country: 'Türkiye',
    region: 'Orta Doğu',
    authorId: 'editorial',
    publishedAt: '2026-10-26T08:05:00.000Z',
    readingTime: 10,
    isHeadline: false,
    isSecondaryHeadline: false,
    isEditorPick: true,
    featuredImage: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&auto=format&fit=crop&q=80',
    imageCaption: 'Sağlık Turizmi Radarı 19–26 Ekim 2026 haftalık editoryal araştırma ve doğrulama raporu.',
    imageSource: 'Sağlık Turizmi Radarı Editörlüğü',
    tags: ['Sağlık Turizmi Radarı', 'Haftalık Radar', '19–26 Ekim 2026', 'USHAŞ', 'Mevzuat', 'Editoryal Analiz'],
    sources: [
      {
        name: 'USHAŞ — Ortak Akıl Çalıştayı (22.10.2026)',
        url: 'https://www.ushas.gov.tr/kamu-ozel-sektor-ve-stklar-bulustu-turkiyenin-saglik-turizmi-vizyonu-icin-ortak-akil-calistayi/',
        isOfficial: true
      },
      {
        name: 'DHA — Ankara Kamu Hastaneleri ve Aracı Kuruluşlar Buluşması (23.10.2026)',
        url: 'https://www.dha.com.tr/saglik-yasam/kamu-hastaneleri-ile-saglik-turizmi-araci-kuruluslarin-temsilcileri-bulustu-2968179',
        isOfficial: false
      },
      {
        name: 'USHAŞ — Mısır Sağlık Heyeti Ziyareti (23.10.2026)',
        url: 'https://www.ushas.gov.tr/misir-saglik-heyetinden-turkiyeye-resmi-ziyaret/',
        isOfficial: true
      },
      {
        name: 'USHAŞ — Estetik ve Kozmetik Uygulamaları Sertifikalı Eğitim Duyurusu (22.10.2026)',
        url: 'https://www.ushas.gov.tr/estetik-ve-kozmetik-uygulamalari-sertifikali-egitim-programi-hakkinda-duyuru/',
        isOfficial: true
      },
      {
        name: 'Resmî Gazete — 24 Ekim 2026 (Karar: 11928)',
        url: 'https://www.resmigazete.gov.tr/eskiler/2026/10/20261024-9.pdf',
        isOfficial: true
      },
      {
        name: 'Resmî Gazete — 21 Ekim 2026 (Sayı: 33407)',
        url: 'https://resmigazete.gov.tr/21.10.2026',
        isOfficial: true
      },
      {
        name: 'ANTARA — Endonezya Sağlık Özel Ekonomik Bölgeleri (21.10.2026)',
        url: 'https://en.antaranews.com/amp/news/436933/minister-targets-rp150-t-in-foreign-exchange-savings-via-health-sezs',
        isOfficial: false
      },
      {
        name: 'The Business Standard — Midland Bank & Plan Medi Trip (20.10.2026)',
        url: 'https://www.tbsnews.net/economy/corporates/midland-bank-plan-medi-trip-partner-offer-international-healthcare-benefits',
        isOfficial: false
      },
      {
        name: 'TTR Weekly — Batik Air Batam–Penang Uçuşları (21.10.2026)',
        url: 'https://www.ttrweekly.com/site/2026/10/batik-air-introduces-batam-penang-flights/',
        isOfficial: false
      },
      {
        name: 'IN Reporters — Nijerya Borno 400 Yataklı Eğitim Hastanesi (23.10.2026)',
        url: 'https://inreporters.ng/2026/10/23/shettima-inaugurates-400-bed-teaching-hospital-schools-in-borno/',
        isOfficial: false
      },
      {
        name: 'BioSpace — Press Releases: Türkiye Saç Ekimi Sektörü Bülteni (23.10.2026)',
        url: 'https://www.biospace.com/press-releases/inside-turkeys-hair-restoration-boom-why-accreditation-and-patient-safety-governance-now-define-a-2-billion-sector',
        isOfficial: false
      }
    ],
    seoTitle: 'Sağlık Turizmi Radarı — 19–26 Ekim 2026 | Haftalık Editoryal Radar',
    seoDescription: '19–26 Ekim 2026 haftalık sağlık turizmi radarı: USHAŞ çalıştayı, Ankara kamu hastaneleri buluşması, Mısır ziyareti, Resmî Gazete kararları ve küresel gelişmeler.',
    content: `
<p><strong>Tarama kesiti:</strong> 26 Ekim 2026 sabahı. Resmî kurum açıklamaları, 19–26 Ekim arasında yayımlanan haberler, Resmî Gazete ve yabancı basın incelendi. Haber tarihi ile olay tarihi farklı olduğunda ayrı belirtildi. Kesinleşmemiş ortaklıklar ve gelecek hedefleri gerçekleşmiş yatırım gibi sunulmadı.</p>

<h2>Haftanın editoryal özeti</h2>
<p>Türkiye'de haftanın merkezinde USHAŞ'ın 21 Ekim'deki <a href="/haber/ushas-saglik-turizmi-ortak-akil-calistayi-2026">sağlık turizmi ortak akıl çalıştayı</a>, 23 Ekim'deki <a href="/haber/ankara-kamu-hastaneleri-saglik-turizmi-araci-kuruluslar">Ankara kamu hastaneleri–yetkili aracı kuruluş buluşması</a> ve <a href="/haber/turkiye-misir-ushas-saglik-is-birligi-2026">Mısır sağlık heyetinin USHAŞ ziyareti</a> yer aldı. Bunlar, <a href="/haber/kamu-hastaneleri-saglik-turizmi-arastirma-2026">kamu hastaneleri</a> ve sağlık turizmi tanıtımının bireysel hastane kampanyalarından daha koordineli, kurumsal iş birliklerine doğru genişlediğine işaret ediyor; ancak açıklanan toplantılar imzalanmış ticari anlaşmalar veya gerçekleşmiş <a href="/haber/uluslararasi-hasta-direktoru-ile-roportaj-yabanci-hasta-yonetimi">uluslararası hasta</a> yönlendirmeleri olarak değerlendirilmemeli.</p>

<p>Düzenleme ve <a href="/kategori/mevzuat">mevzuat</a> tarafında 24 Ekim'de <a href="/haber/yatakli-tedavi-kurumlari-yonetmeligi-saglik-kurulu-degisikligi-2026">Yataklı Tedavi Kurumları İşletme Yönetmeliği'nin sağlık kurullarına ilişkin 22–29. maddeleri</a> yürürlükten kaldırıldı; 21 Ekim'de <a href="/haber/ilac-imalathaneleri-ve-turkiye-kanser-enstitusu-yonetmelik-degisiklikleri-21-ekim-2026">ilaç imalathaneleri ve Türkiye Kanser Enstitüsü yönetmelikleri</a> değişti. Bunlar sağlık sektörü düzenlemeleridir, <strong>doğrudan sağlık turizmi <a href="/haber/saglik-turizmi-yetki-belgesi-listeleri-5-ekim-2026">yetki belgesi</a> rejimi değişiklikleri değildir</strong>.</p>

<p>Dünyada ve hedef <a href="/kategori/pazarlar">ülke rehberleri</a> cephesinde <a href="/haber/endonezya-saglik-ozel-ekonomik-bolgeleri-2026">Endonezya'nın sağlık özel ekonomik bölgeleriyle</a> yurt dışına giden hasta harcamalarını ülke içinde tutma hedefi, Bangladeş'te <a href="/haber/saglik-turizmi-banka-acenta-ortakligi-banglades">banka–medikal turizm aracı kuruluş ortaklığı</a>, Malezya'nın <a href="/haber/batam-penang-direkt-ucus-medikal-turizm">Penang–Batam hava bağlantısı</a> ve <a href="/haber/nijerya-400-yatakli-egitim-hastanesi-saglik-turizmi-akisi-2026">Nijerya'daki yeni 400 yataklı eğitim hastanesi</a> öne çıktı.</p>

<h2>Haftanın öncelikli 9 gelişmesi</h2>
<div class="overflow-x-auto my-6">
  <table class="w-full text-left border-collapse border border-slate-200 text-sm">
    <thead>
      <tr class="bg-slate-100 text-slate-800">
        <th class="p-3 border border-slate-200">Sıra</th>
        <th class="p-3 border border-slate-200">Konu</th>
        <th class="p-3 border border-slate-200">Gerekçe</th>
        <th class="p-3 border border-slate-200">Yayın Durumu</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="p-2 border border-slate-200">1</td><td class="p-2 border border-slate-200"><a href="/haber/ankara-kamu-hastaneleri-saglik-turizmi-araci-kuruluslar">Ankara'da kamu hastaneleri–aracı kuruluş buluşması</a></td><td class="p-2 border border-slate-200">Türkiye'de somut uluslararası hasta dağıtım modeli</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-semibold">Hemen haber</span></td></tr>
      <tr><td class="p-2 border border-slate-200">2</td><td class="p-2 border border-slate-200"><a href="/haber/ushas-saglik-turizmi-ortak-akil-calistayi-2026">USHAŞ ortak akıl çalıştayı</a></td><td class="p-2 border border-slate-200">Kalite, mevzuat ve güven ekseninde sektör koordinasyonu</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-semibold">Hemen haber + analiz</span></td></tr>
      <tr><td class="p-2 border border-slate-200">3</td><td class="p-2 border border-slate-200"><a href="/haber/endonezya-saglik-ozel-ekonomik-bolgeleri-2026">Endonezya'nın sağlık özel ekonomik bölgeleri hedefi</a></td><td class="p-2 border border-slate-200">Ülkeler arası hasta akışını etkileyebilecek strateji</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-semibold">Hemen haber</span></td></tr>
      <tr><td class="p-2 border border-slate-200">4</td><td class="p-2 border border-slate-200"><a href="/haber/turkiye-misir-ushas-saglik-is-birligi-2026">Mısır sağlık heyetinin USHAŞ ziyareti</a></td><td class="p-2 border border-slate-200">Yeni uluslararası kamu ilişkisi</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-teal-100 text-teal-800 text-xs font-semibold">Hemen kısa haber</span></td></tr>
      <tr><td class="p-2 border border-slate-200">5</td><td class="p-2 border border-slate-200"><a href="/haber/yatakli-tedavi-kurumlari-yonetmeligi-saglik-kurulu-degisikligi-2026">24 Ekim yataklı tedavi kurumları değişikliği</a></td><td class="p-2 border border-slate-200">Doğrulanmış sağlık mevzuatı</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-xs font-semibold">Kapsamı doğru etiketleyerek haber</span></td></tr>
      <tr><td class="p-2 border border-slate-200">6</td><td class="p-2 border border-slate-200"><a href="/haber/saglik-turizmi-banka-acenta-ortakligi-banglades">Bangladeş banka–medikal turizm ortaklığı</a></td><td class="p-2 border border-slate-200">Alternatif hasta kazanım kanalı</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-semibold">Hemen haber + yorum</span></td></tr>
      <tr><td class="p-2 border border-slate-200">7</td><td class="p-2 border border-slate-200"><a href="/haber/batam-penang-direkt-ucus-medikal-turizm">Batam–Penang direkt uçuşu</a></td><td class="p-2 border border-slate-200">Medikal seyahat erişim altyapısı</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 text-xs font-semibold">Hemen haber</span></td></tr>
      <tr><td class="p-2 border border-slate-200">8</td><td class="p-2 border border-slate-200"><a href="/haber/estetik-ve-kozmetik-uygulamalari-sertifikali-egitim-yetki-belgesi-farki-2026">Estetik sertifika başvuruları</a></td><td class="p-2 border border-slate-200">Süreli mesleki duyuru</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 text-xs font-semibold">Hemen kısa duyuru</span></td></tr>
      <tr><td class="p-2 border border-slate-200">9</td><td class="p-2 border border-slate-200"><a href="/haber/turkiye-sac-ekimi-yabanci-basin-akreditasyon">Türkiye'nin saç ekimi basın bülteni görünürlüğü</a></td><td class="p-2 border border-slate-200">Yabancı pazarda güvenlik/itibar anlatısı</td><td class="p-2 border border-slate-200"><span class="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-xs font-semibold">Kaynak türünü belirterek analiz</span></td></tr>
    </tbody>
  </table>
</div>

<h2>Resmî kurum ve mevzuat kontrol tablosu</h2>
<div class="overflow-x-auto my-6">
  <table class="w-full text-left border-collapse border border-slate-200 text-sm">
    <thead>
      <tr class="bg-slate-100 text-slate-800">
        <th class="p-3 border border-slate-200">Kaynak</th>
        <th class="p-3 border border-slate-200">19–26 Ekim Sonucu</th>
        <th class="p-3 border border-slate-200">Editoryal Not</th>
      </tr>
    </thead>
    <tbody>
      <tr><td class="p-2 border border-slate-200 font-semibold">Sağlık Bakanlığı / SHGM</td><td class="p-2 border border-slate-200">22 Ekim estetik sertifikalı eğitim ilanı; 21 ve 24 Ekim genel sağlık düzenlemeleri</td><td class="p-2 border border-slate-200">Sağlık turizmi yetki belgesi değişikliğiyle karıştırılmamalı.</td></tr>
      <tr><td class="p-2 border border-slate-200 font-semibold">Sağlık Turizmi Daire Başkanlığı</td><td class="p-2 border border-slate-200">Ana sayfada en güncel tesis listesi duyurusu 5 Ekim 2026</td><td class="p-2 border border-slate-200">Bu hafta yeni liste değişikliği doğrulanmadı.</td></tr>
      <tr><td class="p-2 border border-slate-200 font-semibold">USHAŞ / HealthTürkiye</td><td class="p-2 border border-slate-200">22 Ekim ortak akıl çalıştayı; 23 Ekim Mısır heyeti ziyareti</td><td class="p-2 border border-slate-200">Toplantı ≠ imzalanmış protokol.</td></tr>
      <tr><td class="p-2 border border-slate-200 font-semibold">Resmî Gazete</td><td class="p-2 border border-slate-200">21 Ekim ilaç imalathaneleri ve Kanser Enstitüsü; 24 Ekim yataklı tedavi kurumları</td><td class="p-2 border border-slate-200">Bu hafta sağlık turizmi yetkilendirme rejimini doğrudan değiştiren yeni bir düzenleme doğrulanmadı.</td></tr>
      <tr><td class="p-2 border border-slate-200 font-semibold">Ticaret Bakanlığı / Teşvikler</td><td class="p-2 border border-slate-200">Taramada 19–26 Ekim'e ait yeni sağlık turizmi teşvik düzenlemesi doğrulanmadı</td><td class="p-2 border border-slate-200">Eski teşvikler yeni gelişme olarak sunulmamalı.</td></tr>
      <tr><td class="p-2 border border-slate-200 font-semibold">Özel Hastane / Klinik Satın Alma</td><td class="p-2 border border-slate-200">Türkiye'de bu haftaya tarihlenen teyitli yeni satın alma/finansman kapanışı bulunamadı</td><td class="p-2 border border-slate-200">Söylenti ve eski yatırımlar haber yapılmadı.</td></tr>
    </tbody>
  </table>
</div>

<h2>Yaklaşan yükümlülük ve veri doğrulama uyarıları</h2>
<ul>
  <li><strong>31 Aralık 2026 TÜSKA ve sertifikasyon takvimi (yeni karar değil):</strong> Sağlık Turizmi Daire Başkanlığının 11 Haziran 2026 tarihli açıklamasına göre, yetki belgeli hastane, tıp merkezi, laboratuvar ve diyaliz merkezlerinin 31 Aralık 2026'ya kadar TÜSKA akreditasyonu; diğer sağlık tesislerinin ise <a href="/haber/saglik-turizmi-sertifikasyon-kriter-seti-yeni-standartlar">Bakanlık sertifikasyonu</a> yükümlülüğü bulunuyor.</li>
  <li><strong>2026 ilk yarı verisi metodoloji uyarısı:</strong> 18–19 Ekim'de paylaşılan <a href="/haber/2026-turkiye-saglik-turizmi-istatistikleri">sağlık turizmi istatistikleri</a> haberlerinde 563.327 hasta ve 1,58 milyar dolar gelir ile "hasta başına 2.600 dolar" birlikte aktarılıyor; ancak basit bölme ~2.805 dolar veriyor. Metodoloji ve kapsam farkı doğrulanmadan yeni istatistik türetilmemeli.</li>
</ul>
`
  }
];

let added = 0;
let updated = 0;
for (const art of articlesToInsert) {
  const index = data.articles.findIndex(existing => existing.slug === art.slug);
  if (index >= 0) {
    data.articles[index] = {
      ...data.articles[index],
      ...art,
      id: data.articles[index].id || `art-radar-2026-10-26-${art.slug}`,
      status: 'yayimlandi',
      updatedAt: art.publishedAt,
    };
    updated++;
  } else {
    data.articles.push({
      id: `art-radar-2026-10-26-${art.slug}`,
      status: 'yayimlandi',
      updatedAt: art.publishedAt,
      ...art,
    });
    added++;
  }
}

const newSecondarySlugs = new Set([
  'ushas-saglik-turizmi-ortak-akil-calistayi-2026',
  'endonezya-saglik-ozel-ekonomik-bolgeleri-2026',
  'turkiye-misir-ushas-saglik-is-birligi-2026',
  'yatakli-tedavi-kurumlari-yonetmeligi-saglik-kurulu-degisikligi-2026',
]);

data.articles.forEach(article => {
  if (article.slug === 'ankara-kamu-hastaneleri-saglik-turizmi-araci-kuruluslar') {
    article.isHeadline = true;
    article.isSecondaryHeadline = false;
  } else if (newSecondarySlugs.has(article.slug)) {
    article.isHeadline = false;
    article.isSecondaryHeadline = true;
  } else {
    article.isHeadline = false;
    article.isSecondaryHeadline = false;
  }
});

// Self-validation of word counts and internal links
const allSlugs = new Set(data.articles.map(a => a.slug));
for (const art of articlesToInsert) {
  const wordCount = art.content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  const hrefs = [...art.content.matchAll(/href="([^"]+)"/g)].map(m => m[1]);
  const broken = hrefs.filter(h => h.startsWith('/haber/') && !allSlugs.has(h.replace('/haber/', '')));
  if (wordCount < 150) {
    throw new Error(`Short article (<150 words): ${art.slug} (${wordCount} words)`);
  }
  if (broken.length > 0) {
    throw new Error(`Broken internal links in ${art.slug}: ${broken.join(', ')}`);
  }
}

fs.writeFileSync(storagePath, JSON.stringify(data, null, 2), 'utf8');
console.log(JSON.stringify({ added, updated, total: data.articles.length, validated: articlesToInsert.length }));
