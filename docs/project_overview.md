TASKFLOW - Proje Tanıtım 

1. Proje Adı
- TASKFLOW — Görev ve Proje Yönetim Sistemi

2. Projenin Amacı
- TASKFLOW, şirketlerin ekip içerisindeki görevleri, projeleri ve çalışanların sorumluluklarını sistem üzerinden takip edebileceği REST API tabanlı bir görev yönetim sistemidir.
- Sistem görevlerin oluşturulmasını, çalışanların atanmasını, durumların takip edilmesini ve önceliklerinin yönetilmesini sağlayarak ekip içerisinde iş takibini kolaylaştırmayı hedeflemektedir.

3. Sistem Senaryosu
- Bir yazılım şirketi, ekip içerisindeki görevleri, projeleri ve çalışanların sorumluluklarını merkezi bir sistem üzerinden takip etmek istemektedir.
- Geliştirilecek sistem, mevcut projeler kapsamında yeni görevlerin oluşturulmasını, listelenmesini, detaylarının görüntülenmesini, güncellenmesini ve silinmesini destekleyecektir.
- Her görev bir projeye bağlı olmak zorundadır. Görevler oluşturulurken bir çalışana atanabileceği gibi, herhangi bir çalışana atanmadan da oluşturulabilecektir. Çalışan ataması daha sonra gerçekleştirilebilecektir.
- Görevlerin durumları ve öncelikleri takip edilebilecek ve güncellenebilecektir. Çalışanlar ve projeler sistemde önceden tanımlanmış olacaktır.
- Sistem REST API mimarisine uygun olarak geliştirilecektir.

4. Projenin Kapsamı
- Görev oluşturma
- Görev listeleme
- Görev detayı
- Görev güncelleme
- Görev silme
- Görev atama
- Görev durum yönetimi
- Görev öncelik yönetimi
- API isteklerinin kayıt altına alınması

5. Fonksiyonel Gereksinimler
- FR-001      Sistem yeni görev oluşturmasına izin vermelidir.
- FR-002      Sistem mevcut tüm görevlerin listelenmesini sağlamalıdır.
- FR-003      Sistem belirli bir görevin detaylarının görüntülenmesini sağlamalıdır.
- FR-004      Sistem mevcut görev bilgilerinin güncellenmesine izin vermelidir.
- FR-005      Sistem görevlerin silinmesine izin vermelidir.
- FR-006      Sistem görevlerin mevcut çalışanlara atanmasını sağlamalıdır.
- FR-007      Sistem görevlerin mevcut projelerle ilişkilendirilmesini sağlamalıdır.
- FR-008      Sistem görev durumlarının görüntülenmesini, belirlenmesini ve güncellenmesini sağlamalıdır.
- FR-009      Sistem görev önceliklerinin görüntülenmesini, belirlenmesini ve güncellenmesini sağlamalıdır.
- FR-010      Sistem gelen tüm API isteklerinin HTTP metodu, endpoint ve zaman damgası bilgilerini kayıt altına almalıdır.

6. Fonksiyonel Olmayan Gereksinimler
- NFR-001     Sistem modüler, okunabilir ve bakımı kolay bir yapıda geliştirilmelidir.
- NFR-002     API, REST prensiplerine uygun çalışmalı ve JSON veri formatını desteklemelidir.
- NFR-003     Başarısız işlemler mevcut verilerin bütünlüğünü bozmamalıdır.
- NFR-004     API, işlem sonuçlarını uygun HTTP durum kodları ve anlaşılır mesajlarla bildirmelidir.
- NFR-005     Sistem yeni özelliklerin ve modüllerin eklenmesine uygun bir yapıda olmalıdır.

7. İş Kuralları
- BR-001      Her görev mevcut bir projeye bağlı olmak zorundadır.
- BR-002      Bir proje birden fazla görev içerebilir.
- BR-003      Görev oluşturulurken çalışan ataması zorunlu değildir.
- BR-004      Bir görev birden fazla çalışana atanabilir.
- BR-005      Bir çalışan birden fazla göreve atanabilir.
- BR-006      Yalnızca sistemde mevcut olan çalışanlara görev atanabilir.
- BR-007      Aynı çalışan aynı göreve birden fazla kez atanamaz.
- BR-008      Göreve sonradan çalışan eklenebilir veya görevden çalışan çıkarılabilir.
- BR-009      Görev başlığı ve açıklaması zorunludur.
- BR-010      Görev durumu PENDING, IN_PROGRESS veya COMPLETED olabilir.
- BR-011      Yeni oluşturulan görevlerin varsayılan durumu PENDING olmalıdır.
- BR-012      Görev önceliği LOW, MEDIUM veya HIGH olabilir.
- BR-013      Öncelik belirtilmediğinde varsayılan değer MEDIUM olmalıdır.
- BR-014      Görevler durumlarından bağımsız olarak silinebilir.
- BR-015      Bir görevin bağlı olduğu proje, sistemde mevcut olan başka bir proje ile değiştirilebilir.

8. Varsayımlar
- Sistem şirket içi kullanım amacıyla geliştirilecektir.
- Çalışanlar ve projeler sistemde önceden tanımlanmış olacaktır.
- Çalışan ve proje yönetimi için ayrı CRUD işlemleri bulunmayacaktır.
- Sistem kullanıcı kaydı, giriş, kimlik doğrulama ve yetkilendirme işlemlerini içermeyecektir.


