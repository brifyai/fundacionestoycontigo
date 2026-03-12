# Guía de SEO - Fundación Estoy Contigo

## ✅ Implementaciones Completadas

### 1. Meta Tags Optimizados
- **Title Tag**: Optimizado con palabras clave principales
- **Meta Description**: Descripción atractiva de 150-160 caracteres
- **Keywords**: Palabras clave relevantes para el sector
- **Language & Robots**: Configuración correcta para indexación

### 2. Open Graph & Social Media
- **Open Graph**: Meta tags completos para Facebook y LinkedIn
- **Twitter Cards**: Configuración para compartir en Twitter/X
- **Imágenes sociales**: Referencias a og-image.jpg y twitter-image.jpg

### 3. Structured Data (Schema.org)
- **EducationalOrganization**: Schema implementado
- **Información de contacto**: ContactPoint configurado
- **Ofertas educativas**: Estructura de cursos

### 4. Archivos SEO Esenciales
- **robots.txt**: Control de crawlers y bots
- **sitemap.xml**: Mapa del sitio con todas las páginas
- **site.webmanifest**: PWA manifest para móviles
- **.htaccess**: Configuración de servidor (Apache)

### 5. Performance & Accesibilidad
- **Preconnect**: Enlaces a recursos externos
- **Canonical URL**: URL canónica definida
- **Lang attribute**: HTML en español
- **Noscript**: Contenido alternativo sin JavaScript

## 📋 Tareas Pendientes

### Imágenes Requeridas
Necesitas crear y agregar estas imágenes en la carpeta `public/`:

1. **favicon.ico** (16x16, 32x32, 48x48)
2. **favicon-16x16.png**
3. **favicon-32x32.png**
4. **apple-touch-icon.png** (180x180)
5. **android-chrome-192x192.png**
6. **android-chrome-512x512.png**
7. **og-image.jpg** (1200x630) - Para Facebook/LinkedIn
8. **twitter-image.jpg** (1200x675) - Para Twitter
9. **logo.png** - Logo de la fundación

### Recomendaciones de Contenido

#### Títulos y Descripciones por Página
Actualiza cada componente con títulos H1 únicos:

- **Landing**: "Bootcamps de IA que Transforman Carreras"
- **Estudiantes**: "Aprende IA con Proyectos Reales"
- **Empresas**: "Encuentra Talento Tech Capacitado"
- **Partners**: "Colabora con Nosotros"
- **Profesores**: "Enseña el Futuro de la Tecnología"
- **About**: "Nuestra Misión: Democratizar la Educación Tech"
- **Contact**: "Contáctanos - Estamos Aquí para Ayudarte"

### SEO Técnico Adicional

#### 1. Implementar React Helmet o similar
```bash
npm install react-helmet-async
```

Esto permitirá cambiar meta tags dinámicamente por página.

#### 2. Optimización de Imágenes
- Usar formatos modernos (WebP, AVIF)
- Implementar lazy loading
- Añadir atributos alt descriptivos

#### 3. Core Web Vitals
- Medir LCP (Largest Contentful Paint)
- Optimizar CLS (Cumulative Layout Shift)
- Mejorar FID (First Input Delay)

#### 4. Enlaces Internos
- Crear estructura de enlaces entre páginas
- Usar anchor text descriptivo
- Implementar breadcrumbs

#### 5. Contenido
- Añadir blog o sección de noticias
- Crear páginas de recursos
- Testimonios de estudiantes y empresas
- Casos de éxito

### Herramientas de Verificación

1. **Google Search Console**: Registrar el sitio
2. **Google Analytics**: Implementar tracking
3. **Bing Webmaster Tools**: Registrar también en Bing
4. **PageSpeed Insights**: Medir performance
5. **Lighthouse**: Auditoría completa (SEO, Performance, Accessibility)

### Comandos Útiles

```bash
# Verificar el sitemap
curl https://fundacionestoycontigo.org/sitemap.xml

# Verificar robots.txt
curl https://fundacionestoycontigo.org/robots.txt

# Probar structured data
# Usar: https://search.google.com/test/rich-results
```

### Checklist de Lanzamiento

- [ ] Crear todas las imágenes requeridas
- [ ] Actualizar URLs en meta tags con dominio real
- [ ] Registrar en Google Search Console
- [ ] Enviar sitemap a Google
- [ ] Configurar Google Analytics
- [ ] Verificar todos los enlaces internos
- [ ] Probar en dispositivos móviles
- [ ] Verificar structured data con Google Rich Results Test
- [ ] Configurar redirects 301 si hay URLs antiguas
- [ ] Implementar SSL/HTTPS
- [ ] Configurar CDN si es necesario

## 🎯 Palabras Clave Objetivo

### Primarias
- bootcamp IA
- bootcamp inteligencia artificial
- cursos IA España
- formación tecnológica

### Secundarias
- bootcamp programación
- cursos machine learning
- formación profesional tecnología
- prácticas empresas tech
- bootcamp desarrollo software

### Long-tail
- "mejor bootcamp inteligencia artificial España"
- "bootcamp IA con prácticas en empresas"
- "cursos intensivos programación IA"
- "formación profesional inteligencia artificial"

## 📊 KPIs a Monitorear

1. **Posicionamiento**: Ranking en Google para palabras clave
2. **Tráfico orgánico**: Visitas desde buscadores
3. **CTR**: Click-through rate en resultados de búsqueda
4. **Bounce rate**: Tasa de rebote
5. **Tiempo en sitio**: Engagement de usuarios
6. **Conversiones**: Formularios completados, contactos

## 🔗 Enlaces Útiles

- [Google Search Console](https://search.google.com/search-console)
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Schema.org Documentation](https://schema.org/)
- [Open Graph Protocol](https://ogp.me/)
- [Twitter Card Validator](https://cards-dev.twitter.com/validator)
