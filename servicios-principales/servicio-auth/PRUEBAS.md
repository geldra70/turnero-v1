# API de Autenticación - Guía de Pruebas

## 🚀 Servidor ejecutándose en: http://localhost:3001

## 📋 Endpoints disponibles:

### 1. Health Check (Verificar estado del servidor)
```
GET http://localhost:3001/health
```

### 2. Registro de usuario
```
POST http://localhost:3001/api/auth/registro
Content-Type: application/json

{
  "email": "nuevo@usuario.com",
  "password": "123456",
  "nombre": "Nuevo",
  "apellido": "Usuario",
  "rol": "usuario"
}
```

### 3. Login
```
POST http://localhost:3001/api/auth/login
Content-Type: application/json

{
  "email": "admin@test.com",
  "password": "123456"
}
```

### 4. Verificar token (requiere token de login)
```
GET http://localhost:3001/api/auth/verificar
Authorization: Bearer TU_TOKEN_AQUI
```

### 5. Obtener perfil (requiere token)
```
GET http://localhost:3001/api/auth/perfil
Authorization: Bearer TU_TOKEN_AQUI
```

### 6. Logout (requiere token)
```
POST http://localhost:3001/api/auth/logout
Authorization: Bearer TU_TOKEN_AQUI
```

### 7. Renovar token
```
POST http://localhost:3001/api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "TU_REFRESH_TOKEN_AQUI"
}
```

### 8. Listar usuarios (solo admin)
```
GET http://localhost:3001/api/auth/usuarios
Authorization: Bearer TOKEN_DE_ADMIN
```

### 9. Activar/Desactivar usuario (solo admin)
```
PUT http://localhost:3001/api/auth/usuario/2/estado
Authorization: Bearer TOKEN_DE_ADMIN
Content-Type: application/json

{
  "activo": false
}
```

## 👥 Usuarios de prueba predefinidos:

1. **Administrador**
   - Email: admin@test.com
   - Password: 123456
   - Rol: admin

2. **Empleado**
   - Email: empleado@test.com
   - Password: 123456
   - Rol: empleado

3. **Usuario**
   - Email: usuario@test.com
   - Password: 123456
   - Rol: usuario

## 🔧 Cómo probar:

### Opción 1: Usando PowerShell
```powershell
# Health check
Invoke-RestMethod -Uri "http://localhost:3001/health" -Method GET

# Login
$loginData = @{
    email = "admin@test.com"
    password = "123456"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri "http://localhost:3001/api/auth/login" -Method POST -Body $loginData -ContentType "application/json"
$token = $response.token

# Verificar token
$headers = @{ Authorization = "Bearer $token" }
Invoke-RestMethod -Uri "http://localhost:3001/api/auth/verificar" -Method GET -Headers $headers
```

### Opción 2: Usando herramientas externas
- **Postman**: Importa las URLs y métodos de arriba
- **Insomnia**: Crea requests con los endpoints mencionados
- **curl**: Si tienes curl instalado
- **Thunder Client** (extensión de VS Code)

## 🛡️ Seguridad implementada:
- Rate limiting (100 requests por 15 minutos generales, 5 login attempts por 15 minutos)
- Validación de datos con express-validator
- Hashing de contraseñas con bcryptjs
- JWT tokens con expiración
- CORS configurado
- Helmet para headers de seguridad

## 🔍 Códigos de respuesta:
- 200: Éxito
- 201: Creado (registro exitoso)
- 400: Error de validación
- 401: No autorizado (token inválido/expirado)
- 403: Prohibido (sin permisos)
- 404: No encontrado
- 429: Demasiadas peticiones (rate limit)
- 500: Error interno del servidor