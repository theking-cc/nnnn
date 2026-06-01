# 🛍️ PUJAZO - Guía de Integración Shopify

## Conexión Automática de Productos

PUJAZO se integra perfectamente con tu tienda Shopify para sincronizar productos.

### 🔧 Configuración Inicial

#### 1. Crear una App Privada en Shopify

1. Accede a tu admin de Shopify
2. **Configuración** → **Apps y canales**
3. Haz clic en **Desarrollar una app**
4. Nombre de app: `PUJAZO`
5. Click en **Crear app**

#### 2. Configurar Credenciales

**En la pestaña Admin API:**

1. Haz clic en **Mostrar contraseña de acceso**
2. Copia el **Access Token** a `.env`:
   ```
   SHOPIFY_ACCESS_TOKEN=shpat_xxxxxxxxxxxxx
   ```

**En la sección Admin API scopes:**

Activa estos permisos:
- ✅ read_products
- ✅ write_products
- ✅ read_orders
- ✅ read_customers

#### 3. Obtener API Key y Secret

En **Configuración** de tu app:
- **API Key** → Copia a `SHOPIFY_API_KEY`
- **API Secret** → Copia a `SHOPIFY_API_SECRET`

Tu `.env` debe verse así:
```
SHOPIFY_API_KEY=1234567890abcdef
SHOPIFY_API_SECRET=9876543210fedcba
SHOPIFY_ACCESS_TOKEN=shpat_xxxxxxxxxxxxx
SHOPIFY_STORE_URL=tu-tienda.myshopify.com
```

---

## 🔌 Webhooks

Los webhooks permiten que Shopify notifique a PUJAZO de cambios en tiempo real.

### Configurar Webhooks

**En tu admin Shopify:**

1. **Configuración** → **Apps y canales**
2. Selecciona tu app PUJAZO
3. **Configuración** → **Webhooks**
4. Haz clic en **Añadir webhook**

**Webhook 1: Nueva Orden**
- **Tema:** Orders → Create
- **URL:** `https://tudominio.com/api/shopify/webhook`
- **Versión:** Latest

**Webhook 2: Producto Actualizado**
- **Tema:** Products → Update
- **URL:** `https://tudominio.com/api/shopify/webhook`

**Webhook 3: Orden Cancelada**
- **Tema:** Orders → Cancelled
- **URL:** `https://tudominio.com/api/shopify/webhook`

---

## 📦 Sincronización de Productos

### Importar Productos a Subastas

```javascript
// En PUJAZO, los productos Shopify aparecen como:
GET /api/shopify/products

// Respuesta:
{
  "products": [
    {
      "id": "gid://shopify/Product/123",
      "title": "iPhone 14",
      "description": "...",
      "images": [...],
      "price": 999.99,
      "vendor": "Apple"
    }
  ]
}
```

### Crear Subasta desde Producto Shopify

1. Vendedor selecciona un producto de Shopify
2. PUJAZO crea la subasta automáticamente
3. El producto se marca como "En Subasta"
4. Cuando termina la subasta:
   - Se genera una orden de compra
   - Se sincroniza con Shopify
   - El cliente recibe tracking

---

## 💳 Flujo de Pago Integrado

```
┌─────────────────────────────────────────────────┐
│ Cliente gana subasta en PUJAZO                  │
└──────────────────┬──────────────────────────────┘
                   │
                   ▼
        ┌──────────────────────┐
        │ Paga con Stripe      │
        │ (Vinculado a PUJAZO) │
        └──────────┬───────────┘
                   │
                   ▼
      ┌────────────────────────────┐
      │ PUJAZO confirma pago       │
      └──────────────┬─────────────┘
                     │
        ┌────────────▼──────────────┐
        │ Se sincroniza con Shopify │
        │ - Se crea orden de compra │
        │ - Se genera factura       │
        │ - Se envía confirmación   │
        └────────────┬──────────────┘
                     │
                     ▼
        ┌─────────────────────────────┐
        │ Vendedor recibe pago en     │
        │ su cuenta Stripe (96% neto) │
        └─────────────────────────────┘
```

---

## 🔄 Sincronización Automática

### Órdenes Shopify → PUJAZO

Cuando un cliente compra en Shopify:

1. Webhook `orders/create` notifica a PUJAZO
2. Se crea registro de orden
3. Se vincula a vendedor de Shopify
4. Se actualiza inventario automáticamente

### Productos Shopify → PUJAZO

Cuando se actualiza un producto en Shopify:

1. Webhook `products/update` activa sincronización
2. Se actualizan subastas relacionadas
3. Se recalculan precios si es necesario

---

## 🎯 Casos de Uso

### Caso 1: Vender Inventario Excedente

**Tu situación:** Tienes stock viejo en Shopify

**Solución PUJAZO:**
```
1. Exporta productos a PUJAZO
2. Crea subasta con precio mínimo bajo
3. Genera demanda con subastas
4. Dinero extra en tu cuenta
```

### Caso 2: Lanzar Productos Limitados

**Tu situación:** Producto nuevo, quieres buzz

**Solución PUJAZO:**
```
1. Crea subasta exclusiva en PUJAZO
2. Los clientes compiten por comprarlo
3. Ganas más dinero que en tienda regular
4. Generas marketing viral
```

### Caso 3: Dropshipping + Subastas

**Tu situación:** Vendes productos de múltiples proveedores

**Solución PUJAZO:**
```
1. Productos se cargan automáticamente
2. Cada subasta genera su propia orden
3. Se sincronizan gastos de envío
4. Dashboard unificado de ventas
```

---

## 📊 Dashboard Analíticas

Accede a métricas en tiempo real:

```
GET /api/shopify/analytics

Respuesta:
{
  "totalProductsSynced": 342,
  "activeAuctions": 45,
  "revenueThisMonth": 12500.50,
  "averageSoldPrice": 385.20,
  "conversionRate": 0.68,
  "topSellingCategories": ["Electronics", "Fashion"]
}
```

---

## ⚠️ Solución de Problemas

### "Webhook no se ejecuta"

**Solución:**
1. Verifica que tu URL es pública (no localhost)
2. Usa HTTPS (no HTTP)
3. Revisa logs en admin Shopify → Webhooks
4. Prueba endpoint: `curl https://tudominio.com/api/shopify/webhook`

### "Token expirado"

**Solución:**
1. Regresa a admin de Shopify
2. Regenera Access Token
3. Actualiza `.env`
4. Reinicia servidor

### "Productos no sincronizan"

**Solución:**
1. Verifica permisos (Admin API scopes)
2. Comprueba conexión MongoDB
3. Revisa logs del servidor
4. Prueba endpoint: `GET /api/shopify/products`

---

## 🔒 Seguridad

- ✅ Valida webhooks con HMAC-SHA256
- ✅ Access Tokens encriptados en `.env`
- ✅ Nunca compartas credenciales
- ✅ Usa API scopes mínimos necesarios

---

## 📞 Soporte

Para problemas de integración:
- Email: integrations@pujazo.com
- Docs: pujazo.com/shopify-docs
- Chat: En vivo en dashboard

**¡Listo! Tu tienda Shopify ahora está conectada a PUJAZO** 🎉
