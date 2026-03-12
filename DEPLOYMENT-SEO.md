# 🚀 Guía de Deployment con SEO

## Pre-Deployment Checklist

### ✅ Antes de Subir a Producción

#### 1. Imágenes (CRÍTICO)
- [ ] Todas las imágenes creadas y en `/public/`
- [ ] favicon.ico, favicon-16x16.png, favicon-32x32.png
- [ ] apple-touch-icon.png (180x180)
- [ ] android-chrome-192x192.png, android-chrome-512x512.png
- [ ] og-image.jpg (1200x630), twitter-image.jpg (1200x675)
- [ ] logo.png

#### 2. URLs Actualizadas
- [ ] Reemplazar `https://fundacionestoycontigo.org/` con dominio real en:
  - [ ] index.html (múltiples lugares)
  - [ ] public/sitemap.xml
  - [ ] public/robots.txt
  - [ ] metadata.json
  - [ ] README.md

#### 3. Componente SEO Implementado
- [ ] LandingPage.tsx
- [ ] StudentsPage.tsx
- [ ] HostCompaniesPage.tsx
- [ ] PartnersPage.tsx
- [ ] TeachersPage.tsx
- [ ] AboutPage.tsx
- [ ] ContactPage.tsx

#### 4. Variables de Entorno
- [ ] GEMINI_API_KEY configurada
- [ ] Variables de producción verificadas

#### 5. Build de Producción
```bash
npm run build
```
- [ ] Build exitoso sin errores
- [ ] Tamaño de bundle aceptable (<500KB)
- [ ] No hay warnings críticos

## 🌐 Deployment Options

### Opción 1: Vercel (Recomendado)

**Ventajas**: Fácil, rápido, SSL automático, CDN global

```bash
# 1. Instalar Vercel CLI
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Deploy a producción
vercel --prod
```

**Configuración Vercel** (`vercel.json`):
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "SAMEORIGIN"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

### Opción 2: Netlify

**Ventajas**: Similar a Vercel, buena integración con Git

```bash
# 1. Instalar Netlify CLI
npm i -g netlify-cli

# 2. Login
netlify login

# 3. Deploy
netlify deploy

# 4. Deploy a producción
netlify deploy --prod
```

**Configuración Netlify** (`netlify.toml`):
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "SAMEORIGIN"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
```

### Opción 3: GitHub Pages

**Ventajas**: Gratis, integrado con GitHub

1. Crear archivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
        env:
          GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. Configurar en GitHub:
   - Settings > Pages > Source: gh-pages branch
   - Settings > Secrets > Add GEMINI_API_KEY

### Opción 4: Servidor Propio (VPS)

**Ventajas**: Control total, personalización

```bash
# 1. Build local
npm run build

# 2. Subir dist/ al servidor
scp -r dist/* user@server:/var/www/html/

# 3. Configurar Nginx
```

**Configuración Nginx** (`/etc/nginx/sites-available/fundacion`):
```nginx
server {
    listen 80;
    server_name fundacionestoycontigo.org www.fundacionestoycontigo.org;
    
    # Redirect to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name fundacionestoycontigo.org www.fundacionestoycontigo.org;
    
    # SSL Configuration
    ssl_certificate /etc/letsencrypt/live/fundacionestoycontigo.org/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/fundacionestoycontigo.org/privkey.pem;
    
    root /var/www/html;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml;
    
    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # SPA routing
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

## 📊 Post-Deployment Tasks

### Inmediatamente Después del Deploy

#### 1. Verificar Sitio
- [ ] Sitio accesible en dominio
- [ ] HTTPS funcionando
- [ ] Favicon visible
- [ ] Todas las páginas cargan correctamente

#### 2. Probar SEO
```bash
# Verificar robots.txt
curl https://tudominio.org/robots.txt

# Verificar sitemap.xml
curl https://tudominio.org/sitemap.xml

# Verificar meta tags
curl -s https://tudominio.org | grep -i "meta"
```

#### 3. Herramientas de Validación

**Google Rich Results Test**
- URL: https://search.google.com/test/rich-results
- Pegar tu URL
- Verificar structured data

**Facebook Sharing Debugger**
- URL: https://developers.facebook.com/tools/debug/
- Pegar tu URL
- Verificar og:image y meta tags

**Twitter Card Validator**
- URL: https://cards-dev.twitter.com/validator
- Verificar preview

**Lighthouse**
```bash
npx lighthouse https://tudominio.org --view
```
Objetivo: >90 en todas las categorías

### Primera Semana

#### 1. Google Search Console
1. Ir a https://search.google.com/search-console
2. Agregar propiedad (dominio)
3. Verificar propiedad (DNS o HTML)
4. Enviar sitemap: `https://tudominio.org/sitemap.xml`
5. Solicitar indexación de páginas principales

#### 2. Google Analytics 4
1. Crear cuenta en https://analytics.google.com
2. Crear propiedad
3. Obtener Measurement ID (G-XXXXXXXXXX)
4. Agregar a index.html:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

#### 3. Bing Webmaster Tools
1. Ir a https://www.bing.com/webmasters
2. Agregar sitio
3. Verificar propiedad
4. Enviar sitemap

#### 4. Monitoreo
- [ ] Configurar alertas de downtime (UptimeRobot, Pingdom)
- [ ] Configurar alertas de errores (Sentry)
- [ ] Verificar Core Web Vitals

### Primer Mes

#### 1. Contenido
- [ ] Crear blog o sección de noticias
- [ ] Publicar 4-8 artículos de calidad
- [ ] Añadir testimonios de estudiantes
- [ ] Casos de éxito

#### 2. Link Building
- [ ] Registrar en directorios relevantes
- [ ] Contactar blogs del sector para guest posting
- [ ] Crear perfiles en redes sociales
- [ ] Compartir contenido regularmente

#### 3. Optimización Continua
- [ ] Revisar Google Search Console semanalmente
- [ ] Analizar palabras clave que generan tráfico
- [ ] Optimizar páginas con bajo rendimiento
- [ ] Mejorar contenido basado en datos

## 🔧 Troubleshooting

### Problema: Sitio no aparece en Google

**Soluciones:**
1. Verificar robots.txt no bloquea crawlers
2. Enviar sitemap en Search Console
3. Solicitar indexación manual
4. Esperar 1-2 semanas (indexación toma tiempo)

### Problema: Imágenes sociales no aparecen

**Soluciones:**
1. Verificar URLs absolutas (no relativas)
2. Verificar tamaños correctos (1200x630 para OG)
3. Usar Facebook Debugger para limpiar caché
4. Verificar que imágenes sean accesibles públicamente

### Problema: Performance bajo

**Soluciones:**
1. Optimizar imágenes (WebP, compresión)
2. Habilitar CDN
3. Verificar GZIP habilitado
4. Lazy loading de imágenes
5. Code splitting adicional

### Problema: Core Web Vitals malos

**Soluciones:**
1. Optimizar LCP: Preload imágenes críticas
2. Optimizar CLS: Definir width/height en imágenes
3. Optimizar FID: Reducir JavaScript bloqueante

## 📈 Métricas de Éxito

### Semana 1
- ✅ Sitio indexado en Google
- ✅ 0 errores en Search Console
- ✅ Lighthouse score >90

### Mes 1
- 📊 50-100 visitas orgánicas
- 📊 5-10 keywords posicionadas
- 📊 CTR >2%

### Mes 3
- 📈 200-500 visitas orgánicas
- 📈 20-30 keywords posicionadas
- 📈 CTR >3%

### Mes 6
- 🚀 500-1000+ visitas orgánicas
- 🚀 Top 10 en keywords principales
- 🚀 Conversiones desde orgánico

## 🎯 Checklist Final

- [ ] Build de producción exitoso
- [ ] Todas las imágenes creadas
- [ ] URLs actualizadas
- [ ] Componente SEO implementado
- [ ] Variables de entorno configuradas
- [ ] Deploy exitoso
- [ ] HTTPS funcionando
- [ ] Sitio accesible
- [ ] Google Search Console configurado
- [ ] Google Analytics instalado
- [ ] Sitemap enviado
- [ ] Lighthouse score >90
- [ ] Validaciones SEO pasadas
- [ ] Monitoreo configurado

---

**¡Listo para lanzar! 🚀**

Recuerda: SEO es un proceso continuo. Monitorea, optimiza y mejora constantemente.
