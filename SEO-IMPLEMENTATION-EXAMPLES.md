# Ejemplos de Implementación SEO

## Cómo usar el componente SEO en cada página

### 1. Landing Page
```tsx
import SEO from './SEO';

function LandingPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Fundación Estoy Contigo - Bootcamps de IA y Tecnología | Inicio"
        description="Transforma tu carrera con nuestros bootcamps intensivos de IA. Formación práctica, proyectos reales y conexión directa con empresas líderes."
        keywords="bootcamp IA, inteligencia artificial, formación tecnológica, cursos IA, bootcamp España"
        canonical="https://fundacionestoycontigo.org/"
      />
      {/* Resto del componente */}
    </>
  );
}
```

### 2. Students Page
```tsx
import SEO from './SEO';

function StudentsPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Para Estudiantes - Bootcamp IA | Fundación Estoy Contigo"
        description="Aprende Inteligencia Artificial con proyectos reales. Bootcamp intensivo con prácticas en empresas y oportunidades laborales garantizadas."
        keywords="bootcamp estudiantes, aprender IA, curso inteligencia artificial, formación práctica IA"
        canonical="https://fundacionestoycontigo.org/estudiantes"
      />
      {/* Resto del componente */}
    </>
  );
}
```

### 3. Host Companies Page
```tsx
import SEO from './SEO';

function HostCompaniesPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Para Empresas - Encuentra Talento Tech | Fundación Estoy Contigo"
        description="Conecta con talento tech capacitado en IA. Ofrece prácticas profesionales y encuentra a tu próximo empleado estrella."
        keywords="talento tech, prácticas empresas, contratar desarrolladores IA, talento inteligencia artificial"
        canonical="https://fundacionestoycontigo.org/empresas"
      />
      {/* Resto del componente */}
    </>
  );
}
```

### 4. Partners Page
```tsx
import SEO from './SEO';

function PartnersPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Partners y Colaboradores | Fundación Estoy Contigo"
        description="Únete a nuestra red de partners. Colabora en la formación del talento tech del futuro y expande tu impacto en el sector."
        keywords="partners tecnología, colaboración educativa, alianzas estratégicas tech"
        canonical="https://fundacionestoycontigo.org/partners"
      />
      {/* Resto del componente */}
    </>
  );
}
```

### 5. Teachers Page
```tsx
import SEO from './SEO';

function TeachersPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Para Profesores - Enseña IA | Fundación Estoy Contigo"
        description="Comparte tu conocimiento en IA y tecnología. Únete a nuestro equipo de instructores y forma a la próxima generación de profesionales tech."
        keywords="profesor IA, instructor bootcamp, enseñar inteligencia artificial, docente tecnología"
        canonical="https://fundacionestoycontigo.org/profesores"
      />
      {/* Resto del componente */}
    </>
  );
}
```

### 6. About Page
```tsx
import SEO from './SEO';

function AboutPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Acerca de Nosotros | Fundación Estoy Contigo"
        description="Conoce nuestra misión de democratizar la educación tecnológica. Historia, valores y compromiso con la formación de calidad en IA."
        keywords="fundación educativa, misión educación tech, valores fundación, acerca de"
        canonical="https://fundacionestoycontigo.org/acerca-de"
      />
      {/* Resto del componente */}
    </>
  );
}
```

### 7. Contact Page
```tsx
import SEO from './SEO';

function ContactPage({ onNavigate }: Props) {
  return (
    <>
      <SEO
        title="Contacto - Hablemos | Fundación Estoy Contigo"
        description="¿Tienes preguntas sobre nuestros bootcamps? Contáctanos y te ayudaremos a encontrar el programa perfecto para ti."
        keywords="contacto bootcamp, información cursos IA, consultas formación"
        canonical="https://fundacionestoycontigo.org/contacto"
      />
      {/* Resto del componente */}
    </>
  );
}
```

## Mejoras Adicionales de SEO por Componente

### Estructura de Headings (H1-H6)
Cada página debe tener:
- **Un solo H1** con el título principal
- **H2** para secciones principales
- **H3-H6** para subsecciones

Ejemplo:
```tsx
<h1 className="text-4xl font-bold">Bootcamps de IA que Transforman Carreras</h1>
<h2 className="text-3xl font-semibold">¿Por qué elegirnos?</h2>
<h3 className="text-2xl">Formación Práctica</h3>
```

### Atributos Alt en Imágenes
```tsx
<img 
  src="/logo.png" 
  alt="Logo Fundación Estoy Contigo - Bootcamps de IA"
  loading="lazy"
  width="200"
  height="50"
/>
```

### Enlaces Internos con Anchor Text Descriptivo
```tsx
<a 
  href="/estudiantes" 
  onClick={(e) => {
    e.preventDefault();
    onNavigate(ViewState.STUDENTS);
  }}
  aria-label="Información para estudiantes sobre bootcamps de IA"
>
  Descubre nuestros programas para estudiantes
</a>
```

### Botones Accesibles
```tsx
<button
  onClick={() => onNavigate(ViewState.CONTACT)}
  aria-label="Ir a la página de contacto"
  className="..."
>
  Contáctanos
</button>
```

### Listas Semánticas
```tsx
<ul role="list" aria-label="Beneficios del bootcamp">
  <li>Formación intensiva de 12 semanas</li>
  <li>Proyectos con empresas reales</li>
  <li>Certificación oficial</li>
</ul>
```

## Implementación de Breadcrumbs

```tsx
// components/Breadcrumbs.tsx
interface BreadcrumbsProps {
  items: { label: string; href: string }[];
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex space-x-2 text-sm">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && <span className="mx-2">/</span>}
            <a href={item.href} className="hover:underline">
              {item.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
};

// Uso:
<Breadcrumbs 
  items={[
    { label: 'Inicio', href: '/' },
    { label: 'Estudiantes', href: '/estudiantes' }
  ]} 
/>
```

## Schema.org por Tipo de Página

### Página de Curso (Students)
```tsx
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Bootcamp de Inteligencia Artificial",
  "description": "Bootcamp intensivo de 12 semanas en IA",
  "provider": {
    "@type": "Organization",
    "name": "Fundación Estoy Contigo"
  },
  "hasCourseInstance": {
    "@type": "CourseInstance",
    "courseMode": "onsite",
    "duration": "P12W"
  }
}
</script>
```

### Página de Contacto
```tsx
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contacto",
  "description": "Contacta con Fundación Estoy Contigo"
}
</script>
```

## Performance Tips

### Lazy Loading de Componentes
```tsx
import { lazy, Suspense } from 'react';

const StudentsPage = lazy(() => import('./components/StudentsPage'));

function App() {
  return (
    <Suspense fallback={<div>Cargando...</div>}>
      <StudentsPage />
    </Suspense>
  );
}
```

### Optimización de Imágenes
```tsx
<picture>
  <source srcSet="/hero.webp" type="image/webp" />
  <source srcSet="/hero.jpg" type="image/jpeg" />
  <img 
    src="/hero.jpg" 
    alt="Estudiantes en bootcamp de IA"
    loading="lazy"
    width="1200"
    height="600"
  />
</picture>
```
