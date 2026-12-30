# Takosware Web

Tarık Çetintürk'ün portföyü ve Takosware ürün sayfaları. Portföy, .NET backend deneyiminin yanında Makasio, Roomora, Repair Town, Ejderha Kebapçısı, Gezzenti ve BuiltWhys çalışmalarını gösterir. Site Türkçe ve İngilizce.

[Portföy](https://takosware.com/tarikcetinturk) · [Repair Town](https://takosware.com/repairtown/)

## Sitenin yapısı

```mermaid
flowchart LR
    React["React portföyü"] --> Build["Vite build"]
    Static["Statik ürün sayfaları ve görseller"] --> Build
    Build --> Nginx["Nginx konteyneri"]
    Browser["Tarayıcı"] --> Caddy["Caddy reverse proxy"]
    Caddy --> Nginx
```

[`src/main.jsx`](src/main.jsx) portföyü, [`public/repairtown/`](public/repairtown/) oyunun tanıtım, destek ve gizlilik sayfalarını içerir. Nginx ayrıca mobil uygulamanın sürüm kontrolü için [`/roomora-version.json`](public/roomora-version.json) dosyasını önbelleğe alınmadan sunar.

| Parça | Kullanılanlar |
| --- | --- |
| Arayüz | React 19, Vite 7, lucide-react |
| İçerik | [`src/content/tr.js`](src/content/tr.js) ve [`src/content/en.js`](src/content/en.js) |
| Test | Playwright, masaüstü ve mobil görünüm |
| Yayın | Docker, Nginx, Caddy |

## Yerel geliştirme

```bash
npm ci
npm run dev
```

Playwright kontrolleri masaüstü ve mobil görünümde portföyü, görselleri, mobil menüyü ve Repair Town sayfalarını açar.

```bash
npx playwright install chromium
npm run build
npm test
```

## Yayın

[`Dockerfile`](Dockerfile) Vite çıktısını oluşturup Nginx imajına kopyalar. [`docker-compose.production.yml`](docker-compose.production.yml) ve [Caddy yapılandırması](deploy/Caddyfile.takosware) aynı Docker ağı üzerinden konteyneri yayına alır.

```bash
docker compose -f docker-compose.production.yml up -d --build
```
