TASKFLOW — Veri Modeli Tasarımı

1. Entity Tanımları
- Task          Sistem içerisindeki görevleri ve bu görevlerin durum, öncelik, proje ve çalışan atama bilgilerini temsil eder.
- Employee      Şirket içerisinde görev atanabilecek çalışanları temsil eder.
- Project       Görevlerin bağlı olduğu şirket projelerini temsil eder.

2. Veri Saklama Yöntemi
- Sistem verileri JSON dosyalarında saklanacaktır. Veri okuma ve yazma işlemleri Node.js'in File System (fs) modülü üzerinden gerçekleştirilecektir.
- Çalışan ve proje verileri önceden tanımlanmış olacaktır. Görev verileri ise API üzerinden gerçekleştirilen CRUD işlemleriyle yönetilecektir.
- employees.json: Çalışan bilgileri
- projects.json: Proje bilgileri
- tasks.json: Görev bilgileri

3. Entity Alanları ve Veri Tipleri
    3.1 Employee
    - id (Integer) (Zorunlu) (Benzersiz çalışan kimliği)
    - firstName (String) (Zorunlu) (Çalışanın adı)
    - lastName (String) (Zorunlu) (Çalışanın soyadı)
  
    3.2 Project
    - id (Integer) (Zorunlu) (Benzersiz proje kimliği)
    - name (String) (Zorunlu) (Proje adı)
    - description (String) (Zorunlu) (Proje açıklaması)

    3.3 Task
    - id (Integer) (Zorunlu) (Benzersiz görev kimliği)
    - title (String) (Zorunlu) (Görev başlığı)
    - description (String) (Zorunlu) (Görev açıklaması)
    - projectId (Integer) (Zorunlu) (Görevin bağlı olduğu proje)
    - employeeIds (Integer[]) (Zorunlu) (Göreve atanan çalışanların ID'leri)
    - status (Enum) (Zorunlu) (Görev durumu)
    - priority (Enum) (Zorunlu) (Görev önceliği)
    - createdAt (DateTime) (Zorunlu) (Oluşturulma zamanı)
    - createdAt (DateTime) (Zorunlu) (Son güncelleme zamanı)
  
    Notlar:
    - employeeIds çalışan atanmamışsa boş dizi ([]) olacaktır.
    - status varsayılan olarak PENDING olacaktır.
    - priority varsayılan olarak MEDIUM olacaktır.
    - id, createdAt ve updatedAt sistem tarafından yönetilecektir.
    - Tarih alanları JSON dosyasında ISO 8601 formatında String olarak saklanır.

4. Entity İlişkileri
    4.1 Project -> Task (One-to-Many)
    - Bir proje sıfır veya birden fazla görev içerebilir.
    - Her görev yalnızca bir projeye bağlı olmak zorundadır.
    - İlişki, Task içerisindeki projectId alanı üzerinden sağlanır.
  
    4.2 Employee <-> Task (Many-to-Many)
    - Bir çalışan sıfır veya birden fazla göreve atanabilir.
    - Bir görev sıfır veya birden fazla çalışana atanabilir.
    - İlişki, Task içerisindeki employeeIds dizisi üzerinden sağlanır.

5. Enum Tanımları
    5.1 TaskStatus
    - PENDING       	Henüz başlanmamış görev
    - IN_PROGRESS       Üzerinde çalışılan görev
    - COMPLETED         Tamamlanmış görev
    Default: PENDING

    5.2 TaskPriority
    - LOW               Düşük öncelik
    - MEDIUM            Orta öncelik
    - HIGH              Yüksek öncelik
    Default: MEDIUM

Not: JavaScript'te yerleşik bir Enum veri tipi bulunmadığından bu değerler sabitler olarak tanımlanacak ve JSON dosyasında String olarak saklanacaktır. Geçersiz değerlerin kaydedilmesi uygulama katmanında engellenecektir.

6. Veri Kısıtlamaları
    6.1 Genel Kısıtlamalar
     - Her entity'nin id alanı kendi içerisinde benzersiz olmalıdır.
     - ID değerleri pozitif tam sayı olmalıdır.
     - Zorunlu String alanları boş olamaz.

    6.2 Employee
     - firstName ve lastName boş olamaz. 

    6.3 Project
     - name ve description boş olamaz.
  
    6.4 Task
     - title ve description boş olamaz. 
     - projectId mevcut bir projeye ait olmalıdır.
     - employeeIds içerisindeki tüm ID'ler mevcut çalışanlara ait olmalıdır.
     - employeeIds tekrarlanan ID değerleri içeremez.
     - employeeIds boş dizi olabilir.
     - status yalnızca TaskStatus değerlerinden birini alabilir.
     - priority yalnızca TaskPriority değerlerinden birini alabilir.
     - updatedAt, createdAt değerinden önce olamaz.

JSON dosyalarında yerleşik veri kısıtlamaları bulunmadığından bu kurallar uygulama katmanında kontrol edilecektir.