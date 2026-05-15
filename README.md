Front-end Challenge — Capacítate para el Empleo
Reto técnico que consiste en consumir una API REST y mostrar la información de cursos de un usuario, replicando los estilos del sitio capacitateparaelempleo.org.

Tecnologías utilizadas

React 19 — biblioteca principal para construcción de UI
TypeScript — tipado estático para mayor robustez y mantenibilidad
Vite — bundler y entorno de desarrollo
Tailwind CSS — estilos utilitarios para replicar el diseño del sitio

Requisitos previos

Node.js >= 18
npm >= 9

Pasos de ejecución
bash# 1. Clonar el repositorio
git clone https://github.com/edith-codes/front-end-challenge.git
cd front-end-challenge

# 2. Instalar dependencias

npm install

# 3. Iniciar el servidor de desarrollo

npm run dev
La aplicación estará disponible en http://localhost:3000 o puerto que se encuentre desocupado en tu equipo

Estructura del proyecto
src/
├── assets/ # Imágenes y recursos estáticos
├── components/ # Componentes reutilizables (Navbar, Footer, CardUser, CardCourse)
├── hooks/ # Custom hooks (useCoursesData)
├── pages/ # Página principal (PrincipalPage)
├── services/ # Consumo de API (ApiService)
└── types/ # Interfaces TypeScript (TypeApi)

Decisiones técnicas
Custom Hook useCoursesData
Se centralizó la lógica de fetching en un custom hook reutilizable que expone data, loading y error. Esto permite que cualquier componente consuma los datos sin duplicar lógica ni mezclar responsabilidades.
Tipado con interfaces TypeScript
Se modeló la respuesta completa de la API con interfaces anidadas (ApiResponse, Inscriptions, Course, Sector, People), lo que garantiza autocompletado y detección de errores en tiempo de compilación.
Separación de componentes
Se separó la información del usuario (CardUser) de la lista de cursos (CardCourse) para mantener componentes con una sola responsabilidad y facilitar futuras extensiones.
Tailwind CSS con valores personalizados
Se utilizaron colores del sitio original mediante valores arbitrarios de Tailwind (bg-[#19AAA3], text-[#1a7a7a]) para mantener fidelidad visual sin necesidad de configuración adicional.

Áreas de mejora

Manejo de errores en UI — mostrar mensajes de error más descriptivos al usuario cuando falla la API.
Paginación o scroll infinito — el usuario puede tener muchos cursos; convendría paginar la lista.
Skeleton loaders — reemplazar el texto "Cargando..." por skeletons que imiten el layout real.
Responsive - coloque media queries pero podria mejorar esa parte.

Notas Adicionales

Detecte un bug en la parte de Vistos recientemente, se agrupan los cursos.

![alt text](image.png)
