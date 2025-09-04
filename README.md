# 🏔️ Carrusel de Imágenes con Fondo Dinámico

Una galería interactiva de paisajes montañosos construida con React, que combina diseño moderno con funcionalidad avanzada.

## ✨ Características

- **🎨 Fondo Dinámico**: Se sincroniza automáticamente con la imagen activa del carrusel
- **🎭 Efectos 3D**: Transiciones suaves con perspectiva y rotación
- **📱 Completamente Responsivo**: Optimizado para todos los dispositivos
- **♿ Accesible**: Navegación por teclado y soporte para lectores de pantalla
- **⚡ Alto Rendimiento**: Lazy loading y optimizaciones de React
- **🎯 Navegación Intuitiva**: Botones de navegación con efectos hover

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **CSS3** - Efectos 3D y animaciones
- **Hooks Personalizados** - Lógica de navegación reutilizable
- **Diseño Responsivo** - Media queries para todos los dispositivos
- **Optimizaciones de Rendimiento** - useCallback y lazy loading

## 🚀 Instalación y Uso

1. **Clonar el repositorio**
   ```bash
   git clone [URL-DE-TU-REPOSITORIO]
   cd carrusel-react
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   npm start
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📁 Estructura del Proyecto

```
src/
├── components/
│   └── Slider/
│       ├── Slider.js      # Componente principal del carrusel
│       └── Slider.css     # Estilos con efectos 3D y responsive
├── App.js                 # Componente principal con manejo de fondo dinámico
├── index.js              # Punto de entrada de la aplicación
└── index.css             # Estilos globales y responsive
```

## 🎯 Funcionalidades Principales

### Carrusel Interactivo
- Navegación con botones anterior/siguiente
- Efectos de perspectiva 3D
- Transiciones suaves entre imágenes
- Indicadores visuales de posición

### Fondo Dinámico
- Cambio automático según imagen activa
- Transiciones suaves entre fondos
- Overlay oscuro para mejor legibilidad
- Optimización para dispositivos móviles

### Diseño Responsivo
- Breakpoints para tablets y móviles
- Optimización para orientación landscape
- Botones táctiles optimizados
- Soporte para pantallas de alta resolución

## 🔧 Personalización

### Añadir Nuevas Imágenes
Edita el array `SLIDES_DATA` en `src/components/Slider/Slider.js`:

```javascript
const SLIDES_DATA = [
  {
    id: 1,
    title: "Tu Título",
    subtitle: "Tu Subtítulo", 
    description: "Tu descripción",
    img: "URL-de-tu-imagen",
    alt: "Descripción para accesibilidad"
  },
  // ... más imágenes
];
```

### Modificar Estilos
Los estilos principales están en `src/components/Slider/Slider.css`:
- Colores y efectos 3D
- Tamaños y espaciados
- Animaciones y transiciones
- Media queries responsivas

## 📱 Compatibilidad

- ✅ Chrome, Firefox, Safari, Edge
- ✅ iOS Safari, Chrome Mobile
- ✅ Tablets y dispositivos táctiles
- ✅ Pantallas de alta resolución (Retina, 4K)

## 🤝 Contribuciones

Las contribuciones son bienvenidas! Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

Desarrollado con ❤️ usando React y CSS3

---

⭐ ¡No olvides darle una estrella al repositorio si te gusta el proyecto!