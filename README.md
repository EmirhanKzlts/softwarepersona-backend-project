# TASKFLOW – Görev ve Proje Yönetim Sistemi API

## Proje Hakkında

TASKFLOW, bir yazılım şirketinin ekip içerisindeki görevleri ve çalışanların sorumluluklarını yönetebilmesi amacıyla geliştirilen REST API projesidir.

Proje kapsamında görevlerin oluşturulması, listelenmesi, detaylarının görüntülenmesi, güncellenmesi ve silinmesi işlemleri gerçekleştirilmektedir.

Projenin temel amacı Node.js ve Express.js kullanarak REST API geliştirme, routing, CRUD operasyonları ve middleware kullanımını uygulamalı olarak öğrenmek ve göstermektir.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- REST API
- Middleware
- Postman
- dotenv
- Nodemon

## Özellikler

- Yeni görev oluşturma
- Tüm görevleri listeleme
- ID üzerinden görev detayını görüntüleme
- Mevcut görevleri güncelleme
- Görev silme
- Logger Middleware ile API isteklerini kayıt altına alma
- Validation Middleware ile gelen verileri doğrulama

## Proje Kurulumu

### 1. Projeyi klonlama

```bash
git clone https://github.com/EmirhanKzlts/softwarepersona-backend-project
```

### 2. Proje klasörüne girme

```bash
cd softwarepersona-backend-project
```

### 3. Bağımlılıkları yükleme

```bash
npm install
```

### 4. Ortam değişkenlerini ayarlama

Proje ortam değişkenleri kullanıyorsa .env dosyasını oluşturun ve gerekli değişkenleri tanımlayın.

### 5. Sunucuyu başlatma

Normal başlatma:

```bash
npm start
```

Geliştirme modu:

```bash
npm run dev
```
Geliştirme modunda Nodemon kullanılarak dosya değişikliklerinde sunucu otomatik yeniden başlatılır. data/ klasörü Nodemon izleme kapsamı dışında tutulmuştur.

### 6. API'ye erişim

Sunucu başlatıldıktan sonra API, proje içerisinde tanımlanan port üzerinden çalışır.

Base URL: `http://localhost:PORT`

> PORT değerini kendi sunucu yapılandırmanıza göre değiştirin.

## API Endpointleri

Görev yönetimi için temel CRUD endpointleri:

| HTTP Method | Endpoint | Açıklama |
|---|---|---|
| GET | /api/tasks | Tüm görevleri listeler |
| GET | /api/tasks/:id | Belirli bir görevin detayını getirir |
| POST | /api/tasks | Yeni görev oluşturur |
| PUT | /api/tasks/:id | Görevi günceller |
| DELETE | /api/tasks/:id | Görevi siler |

## Middleware Yapısı

### Logger Middleware

API'ye gelen isteklerin HTTP method, endpoint ve zaman damgası bilgilerini kayıt altına alır.

### Validation Middleware

Görev oluşturma ve güncelleme işlemlerinde gelen verilerin doğrulanmasını sağlar. Geçersiz veya eksik veriler için uygun hata yanıtı döndürür.

## Testler

API endpointleri Postman kullanılarak test edilmiştir.

Test edilen temel işlemler:

- Görev oluşturma (POST)
- Görev listeleme (GET)
- Görev detayını görüntüleme (GET)
- Görev güncelleme (PUT)
- Görev silme (DELETE)

## Proje Yapısı

Proje klasör yapısı aşağıda gösterilmiştir:

```text
softwarepersona-backend-project/
├── data
├── docs
├── screenshots
├── src
    ├── constants
    ├── controllers
    ├── middlwares
    ├── repositories
    ├── routes
    ├── services
    ├── utils
    ├── app.js
    └── server.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```
