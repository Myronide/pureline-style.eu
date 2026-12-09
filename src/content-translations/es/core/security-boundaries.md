# Límites de seguridad

[Guía de estilo de código](../README.md) · [Especificación original 1.8](../../../PURELINE_SPECIFICATION_1.8.md)

## Límites de seguridad {#security-boundaries}

Pureline trata la higiene de seguridad como parte de la intención explícita: las entradas no confiables se acotan en el borde y los datos sensibles nunca se filtran sin cuidado al control de versiones, los logs ni la salida de errores.

### PL-SEC-001 — Validar las entradas no confiables en los límites {#pl-sec-001--validate-untrusted-input-at-boundaries}

Trata las cargas HTTP, los argumentos de CLI, las variables de entorno, los archivos y los mensajes externos como no confiables hasta que se validen. Analízalos y valídalos una sola vez en el límite del sistema para convertirlos en valores acotados y tipados del dominio, de modo que la lógica interna no repita comprobaciones defensivas ni opere con cadenas sin procesar.

```ts
function parsePort(raw: unknown): number {
    if (typeof raw !== "number" || !Number.isInteger(raw) || raw < 1 || raw > 65535) {
        throw new InvalidPortError();
    }

    return raw;
}
```

Usa consultas parametrizadas, escape seguro en plantillas y ejecución estructurada de comandos (arrays de argumentos en lugar de concatenación de shell) siempre que los valores externos pasen a bases de datos, marcado o comandos del sistema operativo.

### PL-SEC-002 — Mantener los secretos fuera del código, los logs y los errores {#pl-sec-002--keep-secrets-out-of-code-logs-and-errors}

- Nunca escribas directamente claves de API, contraseñas, claves privadas ni tokens de sesión en archivos de código fuente, tests ni plantillas de configuración.
- Carga los secretos desde variables de entorno o desde un gestor de secretos dedicado al arrancar.
- Censura u omite credenciales, tokens y datos personales sensibles de los logs, las métricas y los mensajes de error visibles para el usuario.
