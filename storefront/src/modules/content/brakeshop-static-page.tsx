import { PIPGARDEN_COMPANY as company } from "@lib/constants/company"
import { T } from "@lib/i18n/client"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
export type BrakeshopPageKey =
  | "about"
  | "contact"
  | "shipping-delivery"
  | "delivery-return-terms"
  | "returns-exchanges"
  | "faq"
  | "privacy-policy"
  | "cookies-policy"
  | "terms-conditions"
  | "pre-information-form"
  | "distance-sales-agreement"
  | "withdrawal-form"
  | "ssl-certificate"
  | "accessibility"
  | "care-guide"

type PageContent = {
  eyebrow: string
  title: string
  description: string
  sections: { title: string; body: string[] }[]
}
export const brakeshopPages: Record<BrakeshopPageKey, PageContent> = {
  about: {
    eyebrow: "Pip Garden",
    title: "Hakkımızda",
    description: "Bahçede, terasta ve balkonda yaşama yer açın.",
    sections: [
      {
        title: "Açık havada size ait bir alan",
        body: [
          "Bir sabah kahvesi, uzun bir akşam yemeği ya da günün sonunda kısa bir mola. Pip Garden, evin dışındaki alanları da günlük yaşamın bir parçası olarak görür.",
          "Bahçe, teras ve balkonlar için oturma grupları, masa takımları, salıncaklar ve tamamlayıcı mobilyaları bir araya getiriyoruz. Amacımız, alanınızın ölçülerine ve kullanım alışkanlıklarınıza uygun parçaları bulmanızı kolaylaştırmak.",
        ],
      },
      {
        title: "Alanınıza uygun seçimler",
        body: [
          "İroko ahşap, alüminyum ve örgü dokulu seçenekleri; ürünün ölçüleri, malzemesi ve takım içeriğiyle birlikte inceleyebilirsiniz. Renk ve minder seçenekleri bulunan ürünlerde, sunulan alternatifler ürün sayfasında yer alır.",
          "Seçim yaparken yalnızca görünümü değil; kaç kişilik bir alan istediğinizi, yerleşim ölçülerini ve bakım ihtiyaçlarını da düşünmenizi öneriyoruz. Ürüne özgü kullanım ve bakım talimatlarını esas alın.",
        ],
      },
      {
        title: "Sipariş öncesi iletişim",
        body: [
          "Ürün ölçüleri, seçenekler ve siparişinizle ilgili sorularınız için bize ulaşabilirsiniz. Teslimat kapsamını ve ürün bilgilerini sipariş vermeden önce birlikte netleştirebiliriz.",
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
        ],
      },
      {
        title: "Şirket bilgilerimiz",
        body: [
          `Pip Garden’ın satış işlemleri ${company.legalName} tarafından yürütülür.`,
          `Adres: ${company.address}`,
          `Vergi dairesi: ${company.taxOffice} · Vergi numarası: ${company.taxNumber}`,
        ],
      },
    ],
  },
  "contact": {
    "eyebrow": "Pip Garden",
    "title": "İletişim",
    "description": "Pip Garden şirket ve yazılı başvuru bilgileri.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      }
    ]
  },
  "shipping-delivery": {
    "eyebrow": "Pip Garden",
    "title": "Kargo ve Teslimat",
    "description": "Bahçe, teras ve balkon mobilyaları için teslimat bilgileri.",
    "sections": [
      {
        "title": "Teslimatın kapsamı",
        "body": [
          "Teslimat bölgesi, taşıma bedeli ve varsa ek hizmetler sipariş tamamlanmadan önce gösterilen koşullara göre belirlenir. Sayfada bir ülkenin görünmesi tek başına o adrese teslimat taahhüdü değildir.",
          "Bahçe mobilyalarında ürünün paketli ölçülerini bina girişi, merdiven ve asansör ölçüleriyle karşılaştırın. Kata taşıma, vinç, kurulum ve ambalaj toplama yalnızca siparişte açıkça belirtilmişse teslimata dahildir.",
          "Teslimat süresi ürün ve sipariş onayında belirtilir. Standart ürünlerde teslimat süresi 30 günü aşamaz; kişiye özel üretim için daha uzun süre ayrıca kararlaştırılabilir."
        ]
      },
      {
        "title": "Teslim alırken",
        "body": [
          "Paket ve ürün adedini kontrol edin. Görünür hasarı fotoğrafla belgelemek ve taşıyıcıya bildirmek incelemeyi kolaylaştırır; tutanak bulunmaması tüketicinin kanuni haklarını ortadan kaldırmaz.",
          "Eksik, yanlış veya hasarlı teslimatı sipariş numarası ve ürün bilgileriyle satıcıya bildirin."
        ]
      }
    ]
  },
  "delivery-return-terms": {
    "eyebrow": "Pip Garden",
    "title": "Teslimat ve İade Şartları",
    "description": "Siparişinizin teslimi, cayma ve iade sürecine ilişkin koşullar.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Teslimatın kapsamı",
        "body": [
          "Teslimat bölgesi, taşıma bedeli ve varsa ek hizmetler sipariş tamamlanmadan önce gösterilen koşullara göre belirlenir. Sayfada bir ülkenin görünmesi tek başına o adrese teslimat taahhüdü değildir.",
          "Bahçe mobilyalarında ürünün paketli ölçülerini bina girişi, merdiven ve asansör ölçüleriyle karşılaştırın. Kata taşıma, vinç, kurulum ve ambalaj toplama yalnızca siparişte açıkça belirtilmişse teslimata dahildir.",
          "Teslimat süresi ürün ve sipariş onayında belirtilir. Standart ürünlerde teslimat süresi 30 günü aşamaz; kişiye özel üretim için daha uzun süre ayrıca kararlaştırılabilir."
        ]
      },
      {
        "title": "Cayma ve iade",
        "body": [
          "Yasal istisnalar dışında tüketici, teslimden itibaren 14 gün içinde gerekçe göstermeden cayabilir. Bildirim şirketin yukarıdaki adresine yazılı olarak iletilebilir; Cayma Formu kullanılabilir.",
          "İade gönderimi için satıcıdan taşıyıcı ve adres yönlendirmesi alınır. Bu sayfada belirli bir iade taşıyıcısı bildirilmediğinden tüketiciden iade taşıma bedeli istenmez. Tüketici, cayma bildiriminden itibaren 14 gün içinde ürünü geri gönderir. Teslimat bedeli dahil iadeye konu ödemeler, ürünün iade taşıyıcısına verilmesinden itibaren 14 gün içinde kullanılan ödeme aracına uygun ve masrafsız olarak iade edilir. Farklı taşıyıcı seçilirse süre ürünün satıcıya ulaşmasıyla; teslim edilmemiş siparişte bildirimle başlar. Ayıplı mala ilişkin haklar saklıdır."
        ]
      },
      {
        "title": "Özel üretim ve ürün incelemesi",
        "body": [
          "Tüketiciye özel ölçü veya kişisel ihtiyaç doğrultusunda üretilen ürünlerde yasal cayma istisnası uygulanabilir. Sadece standart bir renk veya katalog seçeneğinin seçilmesi, her ürünü kendiliğinden bu istisnaya sokmaz.",
          "Mobilyanın ölçülerini, malzemesini, takım içeriğini ve kullanım alanını siparişten önce kontrol edin. Ambalajın açılması tek başına cayma hakkını kaldırmaz; gerekli incelemeyi aşan kullanımın yol açtığı değer kaybı ayrıca değerlendirilir."
        ]
      }
    ]
  },
  "returns-exchanges": {
    "eyebrow": "Pip Garden",
    "title": "İade ve Değişim",
    "description": "İade talebinde sipariş numaranızı ve ürün bilgilerinizi belirtin.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Cayma ve iade",
        "body": [
          "Yasal istisnalar dışında tüketici, teslimden itibaren 14 gün içinde gerekçe göstermeden cayabilir. Bildirim şirketin yukarıdaki adresine yazılı olarak iletilebilir; Cayma Formu kullanılabilir.",
          "İade gönderimi için satıcıdan taşıyıcı ve adres yönlendirmesi alınır. Bu sayfada belirli bir iade taşıyıcısı bildirilmediğinden tüketiciden iade taşıma bedeli istenmez. Tüketici, cayma bildiriminden itibaren 14 gün içinde ürünü geri gönderir. Teslimat bedeli dahil iadeye konu ödemeler, ürünün iade taşıyıcısına verilmesinden itibaren 14 gün içinde kullanılan ödeme aracına uygun ve masrafsız olarak iade edilir. Farklı taşıyıcı seçilirse süre ürünün satıcıya ulaşmasıyla; teslim edilmemiş siparişte bildirimle başlar. Ayıplı mala ilişkin haklar saklıdır."
        ]
      },
      {
        "title": "Özel üretim ve ürün incelemesi",
        "body": [
          "Tüketiciye özel ölçü veya kişisel ihtiyaç doğrultusunda üretilen ürünlerde yasal cayma istisnası uygulanabilir. Sadece standart bir renk veya katalog seçeneğinin seçilmesi, her ürünü kendiliğinden bu istisnaya sokmaz.",
          "Mobilyanın ölçülerini, malzemesini, takım içeriğini ve kullanım alanını siparişten önce kontrol edin. Ambalajın açılması tek başına cayma hakkını kaldırmaz; gerekli incelemeyi aşan kullanımın yol açtığı değer kaybı ayrıca değerlendirilir."
        ]
      },
      {
        "title": "Yanlış, eksik veya ayıplı ürün",
        "body": [
          "Üründeki sorunu ve talebinizi satıcıya iletin. Tüketicinin onarım, değiştirme, bedel indirimi veya sözleşmeden dönme gibi kanuni seçimlik hakları saklıdır."
        ]
      }
    ]
  },
  faq: {
    eyebrow: "Pip Garden",
    title: "Sık Sorulan Sorular",
    description: "Koleksiyonu keşfederken merak ettikleriniz.",
    sections: [
      {
        title: "Ölçüleri nerede görebilirim?",
        body: [
          "Her ürünün detay sayfasındaki ölçüler ve ürün özellikleri bölümünü inceleyebilirsiniz.",
        ],
      },
      {
        title: "Renk seçimi yapabilir miyim?",
        body: [
          "Renk seçeneği olan ürünlerde gövde ve minder seçenekleri ürün sayfasında ayrı ayrı gösterilir.",
        ],
      },
    ],
  },
  "privacy-policy": {
    "eyebrow": "Pip Garden",
    "title": "Gizlilik Politikası",
    "description": "Pip Garden alışveriş ve iletişim süreçlerinde kişisel verilerin korunması.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Veriler ve amaçlar",
        "body": [
          "Sipariş ve iletişim sırasında ilettiğiniz ad, iletişim, teslimat/fatura ve sipariş bilgileri; talebinizi karşılamak, satış ve teslimatı yürütmek, faturalandırmak ve yasal yükümlülükleri yerine getirmek için kullanılır.",
          "Hesap ve işlem güvenliği için gerekli teknik kayıtlar tutulabilir. Ödeme işlemlerindeki veri işleme koşulları, seçilen ödeme hizmetinin kendi bilgilendirmeleriyle birlikte değerlendirilmelidir."
        ]
      },
      {
        "title": "Hizmet sağlayıcılar ve saklama",
        "body": [
          "Siparişin gerektirdiği bilgiler, ilgili taşıma, ödeme, barındırma ve muhasebe hizmetlerini sağlayan taraflarla amaçla sınırlı olarak paylaşılabilir; yetkili mercilere kanuni talepler kapsamında aktarılabilir.",
          "Veriler, ilgili hizmetin ve mevzuatın gerektirdiği sürelerle sınırlı tutulur. Yurt dışı aktarım gerektiren işlemler için uygulanabilir veri koruma koşullarının sağlanması gerekir."
        ]
      },
      {
        "title": "Başvuru",
        "body": [
          "Kişisel verilerinize ilişkin bilgi, düzeltme ve diğer kanuni taleplerinizi kimliğinizi doğrulamaya elverişli bilgilerle yukarıdaki şirket adresine iletebilirsiniz. Pazarlama izni, siparişin gerçekleştirilmesi için gereken işlemlerden ayrı değerlendirilir."
        ]
      }
    ]
  },
  "cookies-policy": {
    "eyebrow": "Pip Garden",
    "title": "Çerez Politikası",
    "description": "Oturum ve alışveriş işlevleri için kullanılan tarayıcı kayıtları.",
    "sections": [
      {
        "title": "Gerekli kayıtlar",
        "body": [
          "Sepet, oturum ve dil/ülke tercihleri gibi mağaza işlevleri tarayıcı çerezleri veya benzer depolama yöntemleri kullanabilir. Tarayıcınızdan bu kayıtları silebilir ya da engelleyebilirsiniz; bazı alışveriş işlevleri bundan etkilenebilir."
        ]
      },
      {
        "title": "Tercihler",
        "body": [
          "Zorunlu olmayan analiz ve reklam teknolojileri etkinleştirilirse, uygulanabilir mevzuata uygun tercih ve bilgilendirme mekanizması sağlanmalıdır. Bu metin tek başına bu teknolojilere izin verdiğiniz anlamına gelmez."
        ]
      }
    ]
  },
  "terms-conditions": {
    "eyebrow": "Pip Garden",
    "title": "Kullanım Koşulları",
    "description": "Pipgarden.com ürün ve site kullanım bilgileri.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Ürün bilgileri",
        "body": [
          "Görsellerdeki aksesuarlar, yalnızca ürünün paket içeriğinde belirtilmişse satışa dahildir. Ekran ayarları ve doğal ahşap dokusu nedeniyle görsel ile ürün arasında görünüm farkları olabilir; bu açıklama ayıplı mal haklarını sınırlamaz.",
          "Ürünleri üreticinin kullanım ve bakım talimatlarına göre kullanın. Ölçü, malzeme ve dış mekâna uygunluk bilgilerini siparişten önce inceleyin."
        ]
      },
      {
        "title": "Sipariş koşulları",
        "body": [
          "Teslimat ve İade Şartları, Ön Bilgilendirme Formu, Mesafeli Satış Sözleşmesi ve siparişe özgü kayıtlar satış sürecinde birlikte değerlendirilir. Bu kullanım metni tüketicinin kanuni haklarını ortadan kaldırmaz."
        ]
      }
    ]
  },
  "pre-information-form": {
    "eyebrow": "Pip Garden",
    "title": "Ön Bilgilendirme Formu",
    "description": "Pipgarden.com üzerinden sipariş vermeden önce okunacak bilgiler.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Ürün ve toplam bedel",
        "body": [
          "Ürün adı, malzeme, ölçü, renk, minder ve takım içeriği ürün sayfasında; adet, para birimi, vergiler, teslimat bedeli ve toplam tutar sipariş özetinde gösterilir.",
          "Özel üretim, teslim süresi ve varsa ek hizmet koşulları siparişe özgü bilgilerle birlikte değerlendirilir. Sipariş onayından önce bu bilgileri kontrol edin."
        ]
      },
      {
        "title": "Teslimatın kapsamı",
        "body": [
          "Teslimat bölgesi, taşıma bedeli ve varsa ek hizmetler sipariş tamamlanmadan önce gösterilen koşullara göre belirlenir. Sayfada bir ülkenin görünmesi tek başına o adrese teslimat taahhüdü değildir.",
          "Bahçe mobilyalarında ürünün paketli ölçülerini bina girişi, merdiven ve asansör ölçüleriyle karşılaştırın. Kata taşıma, vinç, kurulum ve ambalaj toplama yalnızca siparişte açıkça belirtilmişse teslimata dahildir.",
          "Teslimat süresi ürün ve sipariş onayında belirtilir. Standart ürünlerde teslimat süresi 30 günü aşamaz; kişiye özel üretim için daha uzun süre ayrıca kararlaştırılabilir."
        ]
      },
      {
        "title": "Cayma ve iade",
        "body": [
          "Yasal istisnalar dışında tüketici, teslimden itibaren 14 gün içinde gerekçe göstermeden cayabilir. Bildirim şirketin yukarıdaki adresine yazılı olarak iletilebilir; Cayma Formu kullanılabilir.",
          "İade gönderimi için satıcıdan taşıyıcı ve adres yönlendirmesi alınır. Bu sayfada belirli bir iade taşıyıcısı bildirilmediğinden tüketiciden iade taşıma bedeli istenmez. Tüketici, cayma bildiriminden itibaren 14 gün içinde ürünü geri gönderir. Teslimat bedeli dahil iadeye konu ödemeler, ürünün iade taşıyıcısına verilmesinden itibaren 14 gün içinde kullanılan ödeme aracına uygun ve masrafsız olarak iade edilir. Farklı taşıyıcı seçilirse süre ürünün satıcıya ulaşmasıyla; teslim edilmemiş siparişte bildirimle başlar. Ayıplı mala ilişkin haklar saklıdır."
        ]
      },
      {
        "title": "Özel üretim ve ürün incelemesi",
        "body": [
          "Tüketiciye özel ölçü veya kişisel ihtiyaç doğrultusunda üretilen ürünlerde yasal cayma istisnası uygulanabilir. Sadece standart bir renk veya katalog seçeneğinin seçilmesi, her ürünü kendiliğinden bu istisnaya sokmaz.",
          "Mobilyanın ölçülerini, malzemesini, takım içeriğini ve kullanım alanını siparişten önce kontrol edin. Ambalajın açılması tek başına cayma hakkını kaldırmaz; gerekli incelemeyi aşan kullanımın yol açtığı değer kaybı ayrıca değerlendirilir."
        ]
      },
      {
        "title": "Ödeme ve uyuşmazlık",
        "body": [
          "Sipariş, ödeme yükümlülüğü doğuran onay adımıyla tamamlanır. Bu genel sayfa siparişe özgü ürün, fiyat ve teslimat kaydının yerine geçmez.",
          "Talep ve şikâyetler satıcıya yazılı iletilebilir. Türkiye’de tüketici başvurularında yürürlükteki yetki ve parasal sınırlar uyarınca Tüketici Hakem Heyetleri ve Tüketici Mahkemeleri görev yapar."
        ]
      }
    ]
  },
  "distance-sales-agreement": {
    "eyebrow": "Pip Garden",
    "title": "Mesafeli Satış Sözleşmesi",
    "description": "Pip Garden mobilya siparişlerine ilişkin genel satış koşulları.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Alıcı, konu ve sipariş belgeleri",
        "body": [
          "Alıcı, sipariş sırasında kimlik ve teslimat bilgilerini bildiren kişidir. Sözleşmenin konusu pipgarden.com üzerinden seçilen bahçe, teras ve balkon mobilyaları ile tamamlayıcı ürünlerin satışı ve teslimidir.",
          "Ürün özellikleri, adet, toplam bedel, ödeme ve teslimat bilgileri sipariş özeti ve onay kaydında yer alır. Ön Bilgilendirme Formu ve siparişe özgü kayıtlar birlikte değerlendirilir."
        ]
      },
      {
        "title": "Teslimatın kapsamı",
        "body": [
          "Teslimat bölgesi, taşıma bedeli ve varsa ek hizmetler sipariş tamamlanmadan önce gösterilen koşullara göre belirlenir. Sayfada bir ülkenin görünmesi tek başına o adrese teslimat taahhüdü değildir.",
          "Bahçe mobilyalarında ürünün paketli ölçülerini bina girişi, merdiven ve asansör ölçüleriyle karşılaştırın. Kata taşıma, vinç, kurulum ve ambalaj toplama yalnızca siparişte açıkça belirtilmişse teslimata dahildir.",
          "Teslimat süresi ürün ve sipariş onayında belirtilir. Standart ürünlerde teslimat süresi 30 günü aşamaz; kişiye özel üretim için daha uzun süre ayrıca kararlaştırılabilir."
        ]
      },
      {
        "title": "Cayma ve iade",
        "body": [
          "Yasal istisnalar dışında tüketici, teslimden itibaren 14 gün içinde gerekçe göstermeden cayabilir. Bildirim şirketin yukarıdaki adresine yazılı olarak iletilebilir; Cayma Formu kullanılabilir.",
          "İade gönderimi için satıcıdan taşıyıcı ve adres yönlendirmesi alınır. Bu sayfada belirli bir iade taşıyıcısı bildirilmediğinden tüketiciden iade taşıma bedeli istenmez. Tüketici, cayma bildiriminden itibaren 14 gün içinde ürünü geri gönderir. Teslimat bedeli dahil iadeye konu ödemeler, ürünün iade taşıyıcısına verilmesinden itibaren 14 gün içinde kullanılan ödeme aracına uygun ve masrafsız olarak iade edilir. Farklı taşıyıcı seçilirse süre ürünün satıcıya ulaşmasıyla; teslim edilmemiş siparişte bildirimle başlar. Ayıplı mala ilişkin haklar saklıdır."
        ]
      },
      {
        "title": "Özel üretim ve ürün incelemesi",
        "body": [
          "Tüketiciye özel ölçü veya kişisel ihtiyaç doğrultusunda üretilen ürünlerde yasal cayma istisnası uygulanabilir. Sadece standart bir renk veya katalog seçeneğinin seçilmesi, her ürünü kendiliğinden bu istisnaya sokmaz.",
          "Mobilyanın ölçülerini, malzemesini, takım içeriğini ve kullanım alanını siparişten önce kontrol edin. Ambalajın açılması tek başına cayma hakkını kaldırmaz; gerekli incelemeyi aşan kullanımın yol açtığı değer kaybı ayrıca değerlendirilir."
        ]
      },
      {
        "title": "Uygulanacak hükümler",
        "body": [
          "Türkiye’de tüketici işlemlerinde 6502 sayılı Kanun ve ilgili mesafeli satış hükümleri uygulanır. Diğer ülkelere yapılan satışlarda tüketicinin uygulanabilir emredici hakları bu metinle sınırlandırılmaz.",
          "Uyuşmazlıklarda kanunen yetkili başvuru mercilerine başvurulabilir. Bu metin, tüketicinin zorunlu yasal haklarından feragat ettiği anlamına gelmez."
        ]
      }
    ]
  },
  "withdrawal-form": {
    "eyebrow": "Pip Garden",
    "title": "Cayma Formu",
    "description": "Cayma hakkınızı kullanmak için aşağıdaki bilgileri doldurup satıcıya iletebilirsiniz.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Örnek cayma bildirimi",
        "body": [
          `Muhatap: ${company.legalName} — ${company.address}`,
          "Pipgarden.com üzerinden satın aldığım aşağıdaki ürünlere ilişkin satış sözleşmesinden cayma hakkımı kullandığımı bildiririm.",
          "Sipariş numarası: ................................",
          "Sipariş tarihi / teslim tarihi: ................................",
          "Ürün adı, seçeneği ve adedi: ................................",
          "Tüketicinin adı ve soyadı: ................................",
          "Tüketicinin adresi: ................................",
          "İletişim bilgileri: ................................",
          "Bildirim tarihi: ................................",
          "İmza (yalnızca kâğıt üzerinde gönderiliyorsa): ................................"
        ]
      },
      {
        "title": "Formun kullanımı",
        "body": [
          "Bu formun kullanılması zorunlu değildir; cayma iradesini açıkça bildiren bir yazılı beyan da kullanılabilir. Gönderim kaydınızı saklayın. Özel üretim gibi yasal istisnalar siparişin niteliğine göre değerlendirilir."
        ]
      }
    ]
  },
  "ssl-certificate": {
    "eyebrow": "Pip Garden",
    "title": "Güvenli Alışveriş",
    "description": "Sipariş ve hesap güvenliğine ilişkin temel bilgiler.",
    "sections": [
      {
        "title": "Bağlantı ve hesap güvenliği",
        "body": [
          "Alışveriş sırasında adres çubuğundaki alan adının pipgarden.com olduğunu ve HTTPS bağlantısının etkinliğini kontrol edin. Tarayıcı sertifika uyarılarını dikkate alın.",
          "Hesap şifrenizi ve ödeme doğrulama kodlarınızı paylaşmayın. Şüpheli bir işlemde bankanız ve satıcıyla kendi doğruladığınız iletişim kanallarından bağlantı kurun."
        ]
      }
    ]
  },
  "accessibility": {
    "eyebrow": "Pip Garden",
    "title": "Erişilebilirlik",
    "description": "Pip Garden sitesini kullanırken karşılaştığınız engelleri bize bildirebilirsiniz.",
    "sections": [
      {
        "title": "Satıcı bilgileri",
        "body": [
          `Pip Garden / ${company.legalName}`,
          `İş yeri ve yazılı başvuru adresi: ${company.address}`,
          `E-posta: ${company.email}`,
          `Telefon: ${company.telephoneDisplay}`,
          `Vergi dairesi: ${company.taxOffice}`,
          `Vergi numarası: ${company.taxNumber}`
        ]
      },
      {
        "title": "Bildirim",
        "body": [
          "Sorun yaşadığınız sayfayı, cihazınızı ve yapmaya çalıştığınız işlemi belirterek yazılı bildirimde bulunabilirsiniz. Bildirimler site kullanımını iyileştirmek amacıyla değerlendirilir."
        ]
      }
    ]
  },
  "care-guide": {
    eyebrow: "Pip Garden",
    title: "Bakım Rehberi",
    description: "Her malzeme, kendine uygun bir bakım ister.",
    sections: [
      {
        title: "Ürününüzün bakımını planlayın",
        body: [
          "Ürünle birlikte verilen üretici bakım talimatlarını esas alın. Ahşap, alüminyum, örgü yüzey ve minder kumaşını kendi malzemesine uygun yöntemlerle temizleyin.",
          "Temizlik ürünü kullanmadan önce görünmeyen küçük bir alanda deneyin. Ürünü uzun süre kullanmayacağınız dönemlerde kuru ve korunaklı bir alanda saklayın.",
        ],
      },
    ],
  },
}
export default function BrakeshopStaticPage({
  pageKey,
}: {
  pageKey: BrakeshopPageKey
}) {
  const p = brakeshopPages[pageKey]
  return (
    <main className="mx-auto max-w-[1000px] px-5 py-14 small:py-20">
      <LocalizedClientLink href="/" className="text-xs text-gray-500">
        <T>Ana sayfa / </T>
        <T>{p.title}</T>
      </LocalizedClientLink>
      <p className="mt-10 text-xs uppercase tracking-widest text-[#c42026]">
        <T>{p.eyebrow}</T>
      </p>
      <h1 className="mt-3 text-4xl font-semibold">
        <T>{p.title}</T>
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-500">
        <T>{p.description}</T>
      </p>
      {p.sections.map((s, i) => (
        <section key={i} className="mt-10 border-t border-gray-200 pt-7">
          <h2 className="text-xl font-semibold">
            <T>{s.title}</T>
          </h2>
          {s.body.map((b, j) => (
            <p key={j} className="mt-4 text-sm leading-7 text-gray-600">
              <T>{b}</T>
            </p>
          ))}
        </section>
      ))}
    </main>
  )
}

export const getBrakeshopPageMetadata = (key: BrakeshopPageKey) => ({
  title: `${brakeshopPages[key].title} | Pip Garden`,
  description: brakeshopPages[key].description,
})
