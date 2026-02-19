# Kullanıcıdan Gelen Ek Bilgileri Toplama (Object + Rest)

### Açıklama
Bu örnek, bir **kullanıcı objesinden belirli alanları ayırırken**, geri kalan bilgileri **ayrı bir obje** olarak toplamanın yöntemini gösterir.

#### Özellikler
- `destructuring` kullanılarak `isim` ve `yas` ayrı değişkenlere atanır.
- `...restUser` ile geri kalan tüm alanlar **yeni bir obje** olarak toplanır.
- Böylece kullanıcıya ait **ek bilgiler** kolayca yönetilebilir ve saklanabilir.
