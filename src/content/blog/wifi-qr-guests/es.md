---
slug: codigo-qr-wifi-para-invitados
title: "¿Cansado de dictar la clave del WiFi a cada visita? Haz un código QR para tus invitados"
description: "Convierte el nombre, la contraseña y el tipo de seguridad de tu WiFi en un código QR y tus invitados se conectan escaneándolo. Pasos, caracteres especiales y consejos."
date: 2026-12-19
cover: ./images/cover.jpg
coverAlt: "Esquema: nombre de la red, contraseña y tipo de seguridad se convierten en la cadena 'WIFI:T:WPA;S:Home;P:...;;' y esta en un código QR"
tags: [código QR, WiFi, invitados, Navidad]
---

Si conviertes el nombre, la contraseña y el tipo de seguridad de tu WiFi en un código QR que contenga **una línea como `WIFI:T:WPA;S:nombre;P:contraseña;;`**, tus invitados pueden intentar conectarse con solo apuntar la cámara. En Navidad o Nochevieja, con la casa llena, te ahorras dictar la clave letra por letra. Aquí verás cómo crearlo y qué revisar si no conecta.

> 💡 **Hazlo ahora** En el [generador de códigos QR](/es/generador-de-codigos-qr/) elige «WiFi», escribe el nombre y la contraseña y guarda un PNG o SVG. Todo se procesa en tu navegador.

## 1. Lo que necesitas

Comprueba estos tres datos en la configuración del router o en la etiqueta del aparato.

| Dato | Qué revisar |
|---|---|
| Nombre de la red (SSID) | Mayúsculas, minúsculas y espacios exactos |
| Contraseña | Caracteres parecidos: `0`/`O`, `l`/`1` |
| Tipo de seguridad | El mismo que en el router (familia WPA, WEP o sin contraseña) |

Un solo carácter distinto y no conecta; **copia y pega** en lugar de escribir a mano.

## 2. Pasos

1. En la herramienta elige el tipo **WiFi**.
2. Escribe nombre, contraseña y seguridad. Marca la casilla si la red es oculta.
3. **Escanea primero el resultado con tu móvil** y comprueba que conecta.
4. Después guarda el PNG para imprimirlo o enseña la pantalla a tu invitado.

## 3. Qué hay dentro del código

Un código QR guarda **una línea de texto**, no una imagen. El formato para WiFi es:

```
WIFI:T:WPA;S:mynetwork;P:mypass;;
```

| Campo | Significado |
|---|---|
| `T` | Seguridad: `WPA`, `WEP` o `nopass` si no hay contraseña |
| `S` | Nombre de la red (obligatorio) |
| `P` | Contraseña (se puede omitir con `nopass`) |
| `H` | `true` si la red está oculta |

### Los caracteres especiales llevan barra invertida

Si el nombre o la contraseña contienen `\` `;` `,` `"` o `:`, cada uno necesita una barra invertida delante. Para una red `Cafe;Lee` con contraseña `abc123`:

```
WIFI:T:WPA;S:Cafe\;Lee;P:abc123;;
```

La herramienta lo hace sola; solo importa si construyes la cadena a mano.

## 4. Antes de pegarlo en la pared

> ⚠️ **Ojo** Quien vea el código impreso puede obtener la contraseña. Colócalo solo donde lo vean personas a las que darías la clave.

- **Usa una red de invitados** si tu router la ofrece, para que el código no abra tu red principal. Cambia esa clave después de la visita.
- **Vuelve a generar el código si cambias la contraseña.** El antiguo no conectará con la nueva.
- **Imprímelo limpio.** Un código borroso o arrugado se lee mal; pruébalo con el móvil.
- **Anota el nombre y la clave al lado**, en letra pequeña, para dispositivos que no lean el código.

## 5. Si al escanear no conecta

1. Usa la app de cámara y comprueba que el escaneo de QR está activado.
2. Compara nombre, contraseña y seguridad con el router.
3. Revisa que los caracteres especiales se hayan escrito bien.
4. Si sigue fallando, **escribe a mano** el nombre y la clave que anotaste.

## Preguntas frecuentes

### ¿Todos los móviles se conectan al WiFi con un QR?

Depende del dispositivo y de la app. Muchos piden confirmación antes de unirse, y si uno no lo lee puedes teclear la contraseña. Este artículo no ha comprobado la documentación oficial de los fabricantes.

### ¿Se guarda mi contraseña en un servidor?

La herramienta crea el código en tu navegador, así que lo que escribes no se envía a ningún servidor.

### ¿Puedo crear un código para una red abierta?

Sí, elige «Sin contraseña». Recuerda que cualquiera puede entrar en una red abierta.

*Comprobado el 19 de diciembre de 2026. Fuente: [wiki de ZXing – Barcode Contents (Wi-Fi Network config)](https://github.com/zxing/zxing/wiki/Barcode-Contents). No se pudieron consultar las páginas oficiales de soporte de los fabricantes; los menús y la compatibilidad varían según dispositivo y versión.*
