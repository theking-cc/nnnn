# 🔨 PUJAZO - Plataforma de Subastas Online

Una plataforma completamente funcional de subastas en línea con integración a Shopify, pagos con Stripe y sistema de pujas en tiempo real.

## 🚀 Características

✅ **Sistema de Autenticación Seguro** - JWT con bcrypt
✅ **Pujas en Tiempo Real** - WebSocket ready
✅ **Integración Shopify** - Sincroniza productos
✅ **Pagos Seguros** - Stripe integrado
✅ **Panel de Usuario** - Historial de pujas y compras
✅ **Sistema de Calificaciones** - Reputación de vendedores
✅ **Búsqueda y Filtros** - Por categoría, precio, tiempo
✅ **Notificaciones** - Email y en-app
✅ **Responsive Design** - Funciona en móvil y desktop

## 📋 Requisitos Previos

- Node.js (v14+)
- MongoDB (local o Atlas)
- npm o yarn
- Cuenta Shopify (opcional)
- Cuenta Stripe (para pagos)

## ⚙️ Instalación

### 1. Clonar/Descargar el Proyecto
```bash
cd PUJAZO
npm install
```

### 2. Configurar Variables de Entorno
```bash
cp .env.example .env
```

Edita `.env` con tus credenciales:
```
MONGODB_URI=mongodb://localhost:27017/pujazo
JWT_SECRET=tu_clave_secreta_aqui
PORT=3000
NODE_ENV=development
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLISHABLE_KEY=pk_test_xxxxx
SHOPIFY_API_KEY=xxxxx
SHOPIFY_API_SECRET=xxxxx
```

### 3. Base de Datos
```bash
# Asegúrate que MongoDB esté corriendo
mongod
```

### 4. Iniciar el Servidor
```bash
npm start
# O en modo desarrollo
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

## 🏗️ Estructura del Proyecto

```
PUJAZO/
├── models/              # Esquemas MongoDB
│   ├── User.js
│   ├── Auction.js
│   ├── Bid.js
│   └── Payment.js
├── routes/              # Endpoints API
│   ├── auth.js
│   ├── auctions.js
│   ├── bids.js
│   ├── payments.js
│   ├── users.js
│   └── shopify.js
├── middleware/          # Autenticación y validaciones
│   └── auth.js
├── public/              # Frontend
│   ├── index.html       # Página principal
│   ├── css/styles.css   # Estilos
│   └── js/app.js        # Lógica del cliente
├── server.js            # Servidor Express
├── package.json         # Dependencias
└── .env                 # Variables de entorno
```

## 🔌 Endpoints API

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `GET /api/auth/verify` - Verificar token

### Subastas
- `GET /api/auctions` - Listar subastas
- `GET /api/auctions/:id` - Detalles de subasta
- `POST /api/auctions` - Crear subasta (requiere auth)
- `PUT /api/auctions/:id` - Actualizar subasta

### Pujas
- `POST /api/bids` - Realizar puja
- `GET /api/bids/auction/:auctionId` - Historial de pujas

### Pagos
- `POST /api/payments/create` - Crear pago
- `GET /api/payments/history` - Historial de pagos

### Usuarios
- `GET /api/users/:userId` - Perfil público
- `GET /api/users/:userId/profile` - Perfil privado (auth)

### Shopify
- `POST /api/shopify/webhook` - Webhook de Shopify
- `GET /api/shopify/products` - Productos Shopify

## 🛒 Integración Shopify

### Configurar Webhook
1. Ve a tu admin de Shopify
2. Configuración → Webhooks
3. Agrega webhook a: `https://tudominio.com/api/shopify/webhook`
4. Selecciona eventos: `orders/create`, `products/update`

### Variables Necesarias
```
SHOPIFY_API_KEY=tu_api_key
SHOPIFY_API_SECRET=tu_api_secret
SHOPIFY_ACCESS_TOKEN=tu_token_acceso
SHOPIFY_STORE_URL=tu-tienda.myshopify.com
```

## 💳 Integración Stripe

### Obtener Credenciales
1. Crea cuenta en [Stripe](https://stripe.com)
2. Ve a Developers → API Keys
3. Copia `Secret Key` y `Publishable Key`
4. Agrega a `.env`

### Flujo de Pago
1. Usuario gana subasta
2. Se crea `PaymentIntent` en Stripe
3. Usuario completa pago
4. Se confirma transacción
5. Dinero va a cuenta del vendedor

## 🔐 Seguridad

- ✅ Contraseñas hasheadas con bcrypt
- ✅ Tokens JWT seguros
- ✅ CORS configurado
- ✅ Validación de entrada
- ✅ Rate limiting (recomendado en producción)

## 📱 Uso de la Plataforma

### Para Compradores
1. Crea una cuenta
2. Explora subastas
3. Realiza pujas
4. Completa pago cuando ganes
5. Recibe el producto

### Para Vendedores
1. Registrate
2. Crea una subasta
3. Sube fotos y descripción
4. Establece precio inicial
5. Recibe pagos en tu cuenta Stripe

## 🚀 Deploy en Producción

### Heroku
```bash
git init
git add .
git commit -m "Initial commit"
heroku create pujazo-app
git push heroku main
```

### AWS / DigitalOcean
1. Sube los archivos
2. Instala dependencias: `npm install`
3. Configura variables de entorno
4. Inicia: `npm start`

## 📊 Base de Datos

### Collections
- **users** - Datos de usuarios
- **auctions** - Subastas activas
- **bids** - Historial de pujas
- **payments** - Transacciones

### Índices
Automáticamente creados para:
- Búsquedas por estado y fecha
- Búsquedas por vendedor
- Búsquedas por categoría

## 🐛 Solución de Problemas

### Error: "Cannot find module"
```bash
npm install
```

### MongoDB no conecta
```bash
# Verifica que MongoDB esté corriendo
mongod

# O usa MongoDB Atlas (nube)
# Actualiza MONGODB_URI en .env
```

### Stripe rechaza pagos
- Verifica credenciales de prueba
- Usa tarjetas de prueba: `4242 4242 4242 4242`

## 📞 Soporte

- Email: soporte@pujazo.com
- Teléfono: +1-800-PUJAZO
- Chat: En vivo en la plataforma

## 📄 Licencia

MIT License - Puedes usar libremente con atribución

---

**Hecho con ❤️ por el equipo de PUJAZO**
