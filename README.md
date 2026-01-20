# Evaluación Técnica – Mobile Engineer (React Native / Expo)

## Objetivo

El objetivo de esta evaluación fue completar y extender una aplicación base de mensajería desarrollada con Expo y React Native, implementando nuevas funcionalidades, resolviendo problemas existentes y mejorando la arquitectura general del proyecto.

La solución presentada prioriza una implementación funcional, clara y alineada con buenas prácticas de desarrollo.

---

## Contexto del proyecto

Se partió de una aplicación base que ya incluía:

- Store global configurado con Redux
- Arquitectura de acceso a API
- Pantalla de Login parcialmente implementada
- Pantalla de Chat base
- Ejemplo funcional de recepción de mensajes por Socket
- Un problema de performance introducido intencionalmente

Sobre esta base se completaron y extendieron las funcionalidades solicitadas.

---

# Funcionalidades implementadas

A continuación se detalla lo realizado para cumplir con cada punto del desafío.

---

## 1. Autenticación y Splash Screen

Se completó la implementación del flujo de autenticación con los siguientes puntos:

- Integración del Login utilizando React Query para las peticiones a la API
- Persistencia del token JWT en el dispositivo mediante AsyncStorage
- Validación automática del token al iniciar la aplicación
- Redirección automática al chat si el usuario ya está autenticado
- Visualización de Splash Screen mientras se verifica el estado de sesión

Resultado:  
El usuario puede iniciar sesión correctamente, mantener la sesión activa entre reinicios y cerrar sesión cuando lo desee.

---

## 2. Navegación

Se implementó el ruteo entre pantallas:

- Pantalla de Login
- Pantalla de Chat

Características:

- Navegación condicional según existencia del token
- Botón de Logout funcional en el header del chat
- Al cerrar sesión se elimina el token y se vuelve a la pantalla de Login

Se utilizó la navegación ya presente en el proyecto mediante Expo Router, integrándola con el estado de autenticación.

---

## 3. Mensajería

### Envío de mensajes

Se implementaron correctamente:

- Envío de mensajes de texto
- Envío de mensajes con imagen utilizando expo-camera
- Integración de Action Sheet con las opciones solicitadas:
  - Cámara (habilitada)
  - Fototeca (visible pero deshabilitada)
  - Archivo (visible pero deshabilitada)
  - Audio (visible pero deshabilitada)

El flujo implementado permite:

- Abrir la cámara desde el botón de adjuntar
- Capturar una foto
- Enviarla al backend con multipart/form-data
- Visualizarla correctamente dentro del chat

### Recepción de mensajes

- Se integró completamente la recepción de mensajes vía Socket.IO
- Los mensajes recibidos en tiempo real se agregan automáticamente al listado
- Tanto mensajes de texto como respuestas automáticas del sistema se muestran sin necesidad de refrescar

---

## 4. Listado de mensajes

Se implementó un listado de mensajes eficiente y escalable:

- Virtualización utilizando FlatList
- Paginación incremental de mensajes
- Carga progresiva al hacer scroll
- Optimización de renderizado mediante:
  - keyExtractor estable
  - memoización de componentes
  - control de re-renders innecesarios
  - parámetros de rendimiento de FlatList

Esto permite manejar correctamente grandes volúmenes de mensajes sin degradar la experiencia de usuario.

---

## 5. Performance

### Problema detectado

Se identificó el problema de performance intencional introducido en el proyecto:

- La carga de mensajes se ejecutaba dentro de un useLayoutEffect sin dependencias adecuadas
- Esto provocaba múltiples ejecuciones innecesarias de peticiones
- Se generaban re-renders excesivos en el componente Chat

### Solución aplicada

Se refactorizó la lógica de obtención de mensajes:

- Separación correcta entre carga inicial y paginación
- Eliminación de efectos mal utilizados
- Uso adecuado de useCallback y useMemo
- Optimización del estado almacenado en Redux

Resultado:  
El problema de performance fue eliminado y el chat funciona de manera fluida incluso con grandes cantidades de mensajes.

---

# Decisiones técnicas relevantes

Durante el desarrollo se tomaron las siguientes decisiones:

- Uso de Redux para centralizar el estado del chat
- Almacenamiento de mensajes como diccionario indexado por ID para evitar duplicados
- Implementación de una capa de servicios y repositorios para aislar la comunicación con la API
- Interceptor de Axios para inyectar automáticamente el token JWT
- Uso de React Query para manejar mutaciones y estados de carga
- SocketProvider centralizado para manejar eventos en tiempo real

Estas decisiones permitieron:

- Mejor organización del código
- Mayor mantenibilidad
- Escalabilidad futura
- Separación clara de responsabilidades

---

# Problemas detectados

Además del performance leak mencionado, se detectaron y resolvieron:

- Token no inyectado correctamente en las peticiones HTTP
- Problemas al mostrar imágenes en entorno web por restricciones CORS
- Mapeo incompleto de íconos en el componente Icon
- Inconsistencias en la estructura del estado de mensajes

Todos estos puntos fueron corregidos o documentados según correspondía.

---

# Posibles mejoras con más tiempo disponible

Si se continuara trabajando en el proyecto, se proponen las siguientes mejoras:

- Implementación de refresh token
- Tests unitarios e integración
- Selección de imágenes desde galería
- Preview antes de enviar imágenes

---

# Instrucciones de ejecución

## Frontend

npm install  
npx expo start

## Backend

cd messaging-api-for-eval  
npm install  
npm start

---

# Conclusión

La aplicación resultante cumple con todos los requisitos solicitados:

- Autenticación completa
- Navegación funcional
- Envío y recepción de mensajes
- Soporte para imágenes
- Integración con WebSockets
- Paginación y virtualización
- Resolución del problema de performance

Se priorizó una solución clara, funcional y alineada con buenas prácticas de React Native y TypeScript.

---

Fin de la evaluación técnica
