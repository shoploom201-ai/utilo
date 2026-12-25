---
slug: cuantos-caracteres-contrasena-segura
title: "¿Cuántos caracteres debe tener una contraseña? La longitud importa más que los símbolos"
description: "La guía actual del NIST fija 15 caracteres como mínimo si la contraseña es el único factor. Compara cómo cambian la longitud y los tipos de carácter, con cálculos verificables."
date: 2026-12-25
cover: ./images/cover.jpg
coverAlt: "Gráfico de barras que compara la fuerza de contraseñas, de 8 minúsculas con 37,6 bits a 16 caracteres con símbolos con 103,1 bits"
tags: [contraseñas, seguridad, cuentas, limpieza de fin de año]
---

Si la contraseña se genera al azar, **añadir caracteres aumenta la fortaleza mucho más que añadir símbolos.** La guía vigente del NIST de EE. UU. (SP 800-63B-4) exige al menos 15 caracteres cuando la contraseña es el único factor de acceso, y admite 8 solo si se combina con autenticación multifactor. Aquí calculamos cuánto aporta cada cosa.

> 💡 **Pruébalo** El [generador de contraseñas](/es/generador-de-contrasenas/) crea una contraseña aleatoria en tu navegador según la longitud y los tipos de carácter que elijas. No guarda nada.

## 1. Qué dice el NIST

1. Si la contraseña es el **único factor**, mínimo 15 caracteres.
2. Si solo forma parte de un acceso multifactor, mínimo 8.
3. Los servicios deberían aceptar al menos 64 caracteres.
4. No deben imponer reglas de composición, como exigir mezclar tipos de carácter.
5. No deben obligar a cambiarla periódicamente; solo si hay indicios de que se ha comprometido.
6. Deben compararla con listas de contraseñas comunes o filtradas.

Son reglas para quienes operan los servicios, pero sirven como referencia al elegir la tuya.

## 2. Longitud frente a tipos de carácter

Para una contraseña elegida al azar, la fortaleza se estima como **longitud × log₂(caracteres posibles)** bits.

| Contraseña | Caracteres posibles | Fortaleza (bits) |
|---|---|---|
| 8 minúsculas | 26 | 37,6 |
| 15 minúsculas | 26 | 70,5 |
| 12 letras (may./min.) y dígitos | 62 | 71,5 |
| 16 letras (may./min.) y dígitos | 62 | 95,3 |
| Lo anterior más 25 símbolos, 16 caracteres | 87 | 103,1 |

Quince minúsculas equivalen casi a doce caracteres mezclados. Los símbolos suben de 95,3 a 103,1; ocho caracteres más aportan bastante más.

> ⚠️ **Atención** Las cifras valen solo si los caracteres son **aleatorios**. Fechas de nacimiento, nombres o patrones como `Password1!` se adivinan mucho antes.

## 3. Limpieza de cuentas a fin de año

1. Empieza por correo, banca y almacenamiento en la nube.
2. Si repites contraseña, usa una distinta en cada sitio.
3. Deja los valores largos a un gestor de contraseñas y memoriza solo la maestra.
4. Activa la verificación en dos pasos donde exista.
5. Cámbiala ante una filtración o sospecha, no por calendario.

## Preguntas frecuentes

### ¿Ya no hacen falta símbolos?
Si el sitio los exige, inclúyelos. Al elegir tú, alarga primero.

### ¿Cómo recordar una larga?
Lo mejor es un gestor. Si debes memorizarla, une varias palabras sin relación y evita letras de canciones o refranes conocidos.

### ¿Es segura una contraseña generada?
El generador de este sitio funciona solo en tu navegador y no envía ni guarda nada. Pásala enseguida a tu gestor.

*Comprobado el 25 de diciembre de 2026. Fuente: [NIST SP 800-63B-4 – Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) (15/8/64 caracteres, reglas de composición, sin cambios periódicos, lista de bloqueo). No pude abrir el sitio directamente desde mi entorno y confirmé el texto mediante resultados de búsqueda. La tabla es un cálculo propio con la fórmula indicada.*
