TASKFLOW — API Design

1. API Genel Bakış
TASKFLOW, görev yönetimi işlemlerini gerçekleştirmek için REST API mimarisini kullanacaktır. API, HTTP protokolü üzerinden çalışacak ve veri alışverişinde JSON formatını kullanacaktır.

- Architecture            REST
- Protocol                HTTP
- Data Format             JSON
- Base URL                http://localhost:8000/api
- Authentication          NONE

2. Endpoint Listesi
- POST          /api/tasks          Yeni görev oluşturma
- GET           /api/tasks          Tüm görevleri listeleme
- GET           /api/tasks/:id      Görev detayını görüntüleme
- PATCH         /api/tasks/:id      Görev güncelleme
- DELETE        /api/tasks/:id      Görev silme

3. Endpoint Detayları
    3.1 Create Task
     - Endpoint: POST /api/tasks
     - Açıklama: Sistemde yeni bir görev oluşturur.
     - Request Body: {
        "title": "Authentication API",
        "description": "Authentication işlemlerinin geliştirilmesi",
        "projectId": 1,
        "employeeIds": [1, 2],
        "priority": "HIGH"
     }
     Not: employeeIds ve priority alanları opsiyoneldir. Diğer request alanları zorunludur. Yeni görevler PENDING durumunda oluşturulur.
     - Response Body: 
     201 Created
     {
        "id": 1,
        "title": "Authentication API",
        "description": "Authentication işlemlerinin geliştirilmesi",
        "project": {
            "id": 1,
            "name": "E-Commerce System",
            "description": "E-ticaret uygulaması geliştirme projesi."
        },
        "employees": [
            {
                "id": 1,
                "firstName": "Ahmet",
                "lastName": "Yılmaz"
            },
            {
                "id": 2,
                "firstName": "Ayşe",
                "lastName": "Demir"
            }
        ],
        "status": "PENDING",
        "priority": "HIGH",
        "createdAt": "2026-12-01T10:00:00.000Z",
        "updatedAt": "2026-12-01T10:00:00.000Z"
     }

    3.2 Get All Task
     - Endpoint: GET /api/tasks
     - Açıklama: Sistemdeki tüm görevleri listeler.
     - Response Body: 
     200 OK
     [
        {
            "id": 1,
            "title": "Authentication API",
            "description": "Authentication işlemlerinin geliştirilmesi",
            "project": {
                "id": 1,
                "name": "E-Commerce System",
                "description": "E-ticaret uygulaması geliştirme projesi."
            },
            "employees": [
                {
                "id": 1,
                "firstName": "Ahmet",
                "lastName": "Yılmaz"
                },
                {
                "id": 2,
                "firstName": "Ayşe",
                "lastName": "Demir"
                }
            ],
            "status": "PENDING",
            "priority": "HIGH",
            "createdAt": "2026-12-01T10:00:00.000Z",
            "updatedAt": "2026-12-01T10:00:00.000Z"
        }
     ]
    Not: Sistemde hiç görev bulunmuyorsa boş dizi ([]) döndürülür.

    3.3 Get Task By ID
     - Endpoint: GET /api/tasks/:id
     - Açıklama: Belirtilen ID'ye sahip görevin detaylarını görüntüle.
     - Response Body: 
     200 OK
     {
        "id": 1,
        "title": "Authentication API",
        "description": "Authentication işlemlerinin geliştirilmesi",
        "project": {
            "id": 1,
            "name": "E-Commerce System",
            "description": "E-ticaret uygulaması geliştirme projesi."
        },
        "employees": [
            {
                "id": 1,
                "firstName": "Ahmet",
                "lastName": "Yılmaz"
            },
            {
                "id": 2,
                "firstName": "Ayşe",
                "lastName": "Demir"
            }
        ],
        "status": "PENDING",
        "priority": "HIGH",
        "createdAt": "2026-12-01T10:00:00.000Z",
        "updatedAt": "2026-12-01T10:00:00.000Z"
     }
    Not: Belirtilen ID'ye sahip görev bulunamazsa 404 Not Found döndürülür.

    3.4 Update Task
     - Endpoint: PATCH /api/tasks/:id
     - Açıklama: Belirtilen ID'ye sahip görevin bilgilerini günceller.
     - Request Body: {
        "title": "Authentication API v2",
        "description": "Authentication işlemlerinin güncellenmesi",
        "projectId": 2,
        "addEmployeeIds": [3],
        "removeEmployeeIds": [2],
        "status": "IN_PROGRESS",
        "priority": "MEDIUM"
     }
      Notlar:
      - Tüm request alanları opsiyoneldir ancak en az bir alan gönderilmelidir. 
      - Gönderilmeyen alanlar mevcut değerlerini korur.
      - employeeIds gönderildiğinde mevcut çalışan listesi gönderilen listeyle değiştirilir. Boş dizi ([]) gönderildiğinde tüm çalışan atamaları kaldırılır.
      - updatedAt alanı sistem tarafından güncellenir.

     - Response Body: 
     200 OK
     {
        "id": 1,
        "title": "Authentication API v2",
        "description": "Authentication işlemlerinin güncellenmesi",
        "project": {
            "id": 2,
            "name": "CRM System",
            "description": "Müşteri ilişkileri yönetim sistemi."
        },
        "employees": [
            {
                "id": 1,
                "firstName": "Ahmet",
                "lastName": "Yılmaz"
            },
            {
                "id": 3,
                "firstName": "Mehmet",
                "lastName": "Kaya"
            }
        ],
        "status": "IN_PROGRESS",
        "priority": "MEDIUM",
        "createdAt": "2026-12-01T10:00:00.000Z",
        "updatedAt": "2026-12-01T10:00:00.000Z"
     }
     Notlar:
     - addEmployeeIds göreve çalışan eklemek için kullanılır.
     - removeEmployeeIds görevden çalışan çıkarmak için kullanılır.
     - Boş diziler mevcut çalışan atamalarını etkilemez.
     - Aynı çalışan ID'si iki dizide birden bulunamaz.
     - Gönderilen çalışan ID'leri sistemde mevcut olmalıdır.

    3.5 Delete Task
     - Endpoint: DELETE /api/tasks/:id
     - Açıklama: Belirtilen ID'ye sahip görevi sistemden siler.
     - Response
        204 No Content



4. HTTP Status Codes
- 200 OK                    İstek başarıyla gerçekleştirildi.
- 201 Created               Yeni kaynak başarıyla oluşturuldu.
- 204 No Content            İşlem başarılı, response body bulunmuyor.
- 400 Bad Request           Eksik veya geçersiz veri gönderildi.
- 404 Not Found 	        İstenen kaynak bulunamadı.
- 500 Internal Server Error Beklenmeyen sunucu hatası oluştu.

5. Hata Yanıtı Yapısı
- 400 Bad Request
    {
        "message": "Invalid priority value."
    }   

- 404 Not Found
    {
        "message": "Task not found."
    }

- 500 Internal Server Error
    {
        "message": "Internal server error."
    }

6. Middleware Tasarımı
    6.1 Logger Middleware
    Sisteme gelen tüm HTTP isteklerinin aşağıdaki bilgilerini konsola yazdırır:
    - HTTP Methodu
    - İstek yolu (Endpoint)
    - İstek zamanı (Timestamp) 
    Logger Middleware tüm route'lardan önce çalışır.
    Örnek:  [2026-12-01T10:00:00.000Z] POST /api/tasks
            [2026-12-01T10:01:00.000Z] GET /api/tasks

    6.2 Validation Middleware
    API'ye gönderilen request body ve route parametrelerinin geçerliliğini kontrol eder. Geçersiz isteklerin controller katmanına ulaşmasını engeller.

    Fonksiyon                   Kullanıldığı endpoint
    validateCreateTask          POST /api/tasks
    validateUpdateTask          PATCH /api/tasks/:id
    validateTaskId              GET /api/tasks/:id
    validateTaskId              PATCH /api/tasks/:id
    validateTaskId              DELETE /api/tasks/:id
    
    Gerçekleştirilecek kontroller:
     - Zorunlu alanların kontrol edilmesi.
     - Veri tiplerinin kontrol edilmesi.
     - Enum değerlerinin kontrol edilmesi.
     - ID değerlerinin pozitif tam sayı olduğunun kontrol edilmesi.
     - Request alanlarının endpoint'e uygunluğunun kontrol edilmesi.
    
    Validasyon başarısız olduğunda 400 Bad Request döndürülür.
    Verilerin sistemde mevcut olup olmadığına ilişkin kontroller ve iş kuralları Service katmanında gerçekleştirilir.
