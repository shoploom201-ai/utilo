// Debajo de cada herramienta: "cómo funciona · ejemplo · errores frecuentes" (español). Cifras verificadas con la lógica del calculador.
import type { ToolNotes } from './types';

const es: ToolNotes = {
  labels: { how: 'Cómo funciona', example: 'Ejemplo práctico', mistakes: 'Errores frecuentes', checked: 'Tipos revisados', sources: 'Fuentes' },
  notes: {
    'time-zone-converter': {
      how: ["Con los datos de zonas horarias del navegador, la herramienta calcula el desfase UTC de la ciudad de origen en la fecha indicada y pasa la hora a UTC. Después aplica el desfase de cada ciudad para obtener su hora local.", "La diferencia entre dos ciudades es la resta de sus desfases UTC. Como el desfase puede cambiar según la fecha, se recalcula para la fecha elegida."],
      example: "Las 9:00 en Seúl el 24 de diciembre de 2026 son las 0:00 de ese día en Londres, las 19:00 del día anterior (miércoles 23 de diciembre) en Nueva York, las 5:30 en Calcuta y las 11:00 en Sídney. Esas mismas 9:00 en Seúl el 1 de julio de 2026 son las 20:00 del 30 de junio en Nueva York: 13 horas de diferencia en lugar de las 14 del invierno.",
      mistakes: ["Memorizar la diferencia horaria como un número fijo. Donde hay horario de verano, puede variar una hora según la estación; calcula para la fecha real.", "No mirar la fecha. Una hora que parece buena puede caer el día anterior o siguiente en la otra ciudad.", "Mirar solo el horario laboral de la otra persona. Busca horas en las que ambas ciudades muestren «Horario laboral»."],
    },
    'date-calculator': {
      how: ["Cada fecha se convierte en un número de día contado desde un punto fijo, así que el horario de verano y las zonas horarias no cambian el resultado. Los días entre dos fechas son la diferencia de esos números.","Los años, meses y días se calculan en el calendario: se suman meses enteros a la fecha inicial mientras no pasen de la final y se cuentan los días sobrantes. Los días laborables se cuentan saltando sábados y domingos."],
      example: "Si empiezas el 17 de diciembre de 2026 (jueves) y sumas 100 días, llegas al 27 de marzo de 2027, sábado. La diferencia es de 14 semanas y 2 días, o 3 meses y 10 días de calendario, y contiene 72 días laborables porque no se restan los festivos. Del 17 al 24 de diciembre de 2026 hay 7 días, u 8 si se cuenta también el día final.",
      mistakes: ["Contar a mano el primer y el último día y obtener un día más que la herramienta. Decide primero si el día final cuenta y usa la casilla.","Tratar 30 días como un mes. Los meses tienen de 28 a 31 días, así que “un mes después” y “30 días después” suelen ser fechas distintas.","Leer los días laborables como días de trabajo. No se quitan festivos ni días libres de la empresa."],
    },
    'qr-code': {
      how: ["El texto se convierte en bytes (UTF-8, así que funcionan tildes, ñ, coreano, japonés y emojis) y se coloca en una cuadrícula cuadrada, a la que se añaden datos extra de corrección de errores. Se usa la cuadrícula más pequeña en la que cabe, así que cuanto más contenido, más denso es el código.", "Para el WiFi se escribe el formato habitual WIFI:T:…;S:…;P:…;;. La barra invertida, el punto y coma, la coma, las comillas dobles y los dos puntos dentro del nombre o la contraseña llevan una barra invertida delante. La tarjeta de contacto se escribe como texto vCard 3.0."],
      example: "«https://example.com» (19 caracteres) con nivel M cabe en una cuadrícula de 25 × 25. Con un borde en blanco de 4 cuadros y un objetivo de 512 px, cada cuadro mide 15 px, así que el PNG tiene (25 + 8) × 15 = 495 px de ancho. Con nivel H la cuadrícula pasa a 29 × 29 y la imagen a 481 px. Un código WiFi para la red Home con la contraseña abc123 contiene el texto WIFI:T:WPA;S:Home;P:abc123;;",
      mistakes: ["Imprimir el código muy pequeño o con un color claro sobre un fondo claro. Pruébalo a la distancia real de lectura.", "Recortar el borde en blanco. Ese margen vacío forma parte de lo que necesitan los lectores.", "Poner un enlace que luego puedes borrar o cambiar. El código guarda el texto tal cual, así que no se puede editar después; hay que crear uno nuevo."],
    },
    'password-generator': {
      how: ["El conjunto de caracteres es la suma de los tipos que eliges: 26 minúsculas + 26 mayúsculas + 10 dígitos = 62, y con 25 símbolos más son 87.", "La fortaleza estimada es longitud × log2(tamaño del conjunto) bits. Supone que cada carácter se elige al azar; como cada tipo seleccionado aparece al menos una vez, el valor real es muy ligeramente menor."],
      example: "Una contraseña de 16 caracteres con minúsculas, mayúsculas y números tiene un conjunto de 62, así que 16 × log2(62) ≈ 95,3 bits. Con símbolos el conjunto pasa a 87 y da ≈ 103,1 bits, mientras que 8 minúsculas dan solo 8 × log2(26) ≈ 37,6 bits. Por eso alargar ayuda más que añadir tipos de caracteres.",
      mistakes: ["Reutilizar la misma contraseña en varios sitios. Por larga y aleatoria que sea, una sola filtración expone el resto. Crea una nueva para cada sitio.", "Cerrar la página sin guardar la contraseña. Esta herramienta no guarda historial: pásala a un gestor enseguida.", "Armar contraseñas con cumpleaños o nombres. Un valor generado al azar es mucho más difícil de adivinar."],
    },
    'spin-wheel': {
      how: ["El ganador se elige antes de que la ruleta se mueva. Se suman todos los pesos, se toma un número aleatorio seguro entre 0 y ese total, y gana la opción donde cae.", "Luego la ruleta da de cinco a siete vueltas y frena hasta parar dentro de la casilla ganadora, lejos del borde, para que la flecha nunca quede en duda."],
      example: "Con “Pizza *3, Tacos, Sushi, Paella” los pesos suman 3 + 1 + 1 + 1 = 6, así que Pizza gana 3/6 = 50% de las veces y cada una de las demás 1/6, cerca del 16,7%.",
      mistakes: ["Escribir la misma opción en dos líneas para que salga más: queda partida en dos casillas. Usa “*2” para una sola casilla más ancha.", "Hacer un sorteo sin activar “Quitar la opción ganadora”, y que la misma persona gane dos veces.", "Compartir en un grupo público un enlace con nombres reales. Quien tenga el enlace puede leer la lista."],
    },
    'char-count': {
      how: ["Los caracteres se cuentan tal como se ven en pantalla, así que un emoji como 👍🏽 cuenta como uno. “Caracteres” incluye espacios y saltos de línea; “Caracteres sin espacios” no.", "Una palabra es cualquier grupo de texto entre espacios o saltos de línea que tenga una letra o un número. El tiempo de lectura usa unas 218 palabras por minuto, una media para el español."],
      example: "“Aprendí a programar rompiendo cosas.” tiene 5 palabras, 36 caracteres y 32 sin espacios. Se lee en unos 1 o 2 segundos.",
      mistakes: ["Contar caracteres cuando el límite es de palabras, o al revés. Una redacción de 300 palabras suele tener unos 1.700 a 2.000 caracteres.", "Dejar el título o la bibliografía dentro del cuadro cuando el límite es solo para el texto.", "Olvidar que los saltos de línea cuentan en “Caracteres”."],
    },
    'image-compressor': {
      how: [
        'El navegador abre la imagen, la dibuja en un lienzo con el ancho que elijas y la vuelve a guardar en el nuevo formato. El control de calidad decide cuánto detalle puede descartar JPEG o WebP; PNG no tiene pérdida, así que ahí el control no cambia nada.',
        'Al guardarla de nuevo desde el lienzo también se eliminan los metadatos ocultos de las fotos, como el modelo de cámara y la ubicación GPS.',
      ],
      example: 'Una foto de móvil de 4000 × 3000 reducida a un ancho máximo de 1600 px queda en 1600 × 1200: solo el 16 % de los píxeles originales, por lo que el archivo baja mucho más que bajando solo la calidad.',
      mistakes: [
        'Guardar fotos en PNG. PNG va bien para capturas y gráficos; con fotos suele dar un archivo más grande que el JPEG original.',
        'Pasar un PNG transparente a JPEG. JPEG no admite transparencia y el fondo queda blanco.',
        'Comprimir el mismo archivo una y otra vez. Cada pasada con pérdida quita algo de detalle; parte siempre del original.',
      ],
    },
    'image-to-pdf': {
      how: [
        'Cada imagen es una página. Con «Igual que la imagen» la página toma el tamaño de la foto; con A4 (210 × 297 mm) o Carta, la imagen se ajusta dentro del margen sin estirarse ni recortarse.',
        'El PDF se crea en tu navegador, así que no se sube nada.',
      ],
      example: 'Tres fotos de tickets hechas con el móvil, en A4 con margen pequeño, dan un PDF de tres páginas con cada ticket derecho en su página, listo para adjuntar a una nota de gastos.',
      mistakes: [
        'Olvidar el orden. Las páginas siguen la lista; ordénalas con las flechas antes de crear el PDF.',
        'Usar fotos a tamaño completo cuando el formulario tiene límite de peso. Redúcelas antes con el compresor de imágenes.',
        'Mezclar fotos verticales y horizontales en A4. Caben, pero las horizontales se ven pequeñas; «Igual que la imagen» mantiene la forma de cada foto.',
      ],
    },
    tuner: {
      how: [
        'El afinador escucha por el micrófono, busca la frecuencia fundamental de la nota y la compara con la nota objetivo más cercana. La diferencia se muestra en cents: cents = 1200 × log2(frecuencia medida ÷ frecuencia objetivo).',
        'Las notas objetivo se calculan desde el La4 de referencia, 440 Hz por defecto. Cámbialo solo si tu grupo u orquesta afina a otra altura, como 442 Hz.',
      ],
      example: 'La quinta cuerda de la guitarra (La2) debe sonar a 110 Hz. Si el afinador oye 108 Hz, son unos −32 cents: tensa la cuerda. A 111 Hz son unos +16 cents, un poco alta.',
      mistakes: [
        'Dejar sonar varias cuerdas a la vez. Apaga las demás para que el afinador oiga una sola nota.',
        'Afinar bajando hasta la nota. Ponte un poco por debajo y sube; así la cuerda se asienta y aguanta mejor.',
        'Afinar con ruido o esperar que unas cuerdas nuevas se queden estables. Siguen estirándose uno o dos días.',
      ],
    },
    'typing-practice': {
      how: [
        'La velocidad se mide en palabras por minuto (PPM): cada cinco caracteres correctos, espacios incluidos, cuentan como una palabra. Solo cuenta la parte de la frase escrita bien, y el tiempo empieza con la primera tecla.',
        'La precisión cuenta todos los caracteres erróneos, aunque luego los corrijas con la tecla de borrar. Tu mejor marca solo se guarda con una precisión del 90 % o más.',
      ],
      example: 'Si escribes 600 caracteres correctos en 2 minutos y 30 segundos, son 600 ÷ 5 = 120 palabras en 2,5 minutos, es decir, 48 PPM.',
      mistakes: [
        'Buscar velocidad aunque baje la precisión. Los errores cuestan más tiempo del que ahorras y tu mejor marca no se guarda.',
        'Mirar el teclado. Parece más rápido al principio, pero luego frena tu progreso.',
        'Practicar una hora a la semana en lugar de diez minutos al día. Las sesiones cortas y diarias se fijan antes en los dedos.',
      ],
    },
    metronome: {
      how: [
        'BPM son pulsos por minuto, así que un pulso dura 60 ÷ BPM segundos. Las subdivisiones añaden clics equidistantes dentro de cada pulso, y el compás decide qué clic lleva el acento.',
        'Los clics se programan por adelantado en el reloj de audio del navegador y no con temporizadores normales, por eso el pulso no se tambalea aunque la página esté ocupada.',
      ],
      example: 'A 120 BPM cada pulso dura 0,5 segundos. Con corcheas oyes 240 clics por minuto, y en 3/4 un compás dura 1,5 segundos.',
      mistakes: [
        'Empezar al tempo final. Empieza un 20–30 % más lento y sube solo tras varias repeticiones limpias.',
        'Quitar la subdivisión demasiado pronto. Los clics de corchea delatan si te aceleras entre pulsos.',
        'Marcar el tempo con solo dos toques. Toca cuatro veces o más para que la media sea fiable.',
      ],
    },
    'compound-interest-calculator': {
      how: [
        'Cada mes el saldo genera intereses y, al final del mes, se suma la aportación. El tipo anual se convierte en un tipo mensual equivalente según la capitalización que elijas, por eso anual, mensual y diaria dan resultados algo distintos.',
        'Intereses = saldo final − capital inicial − todas las aportaciones.',
      ],
      example: 'Empiezas con 10.000 y aportas 200 al mes durante 10 años al 5 % con capitalización mensual: aportas 34.000 en total y terminas con unos 47.527, así que unos 13.527 son intereses.',
      mistakes: [
        'Poner el tipo anunciado cuando comisiones e impuestos se llevan una parte. Usa el rendimiento que de verdad te queda.',
        'Olvidar la inflación. Dentro de diez años, 47.527 comprarán menos que hoy.',
        'Esperar que una inversión rinda lo mismo cada año. El resultado es una media orientativa, no una promesa.',
      ],
    },
    'vat-calculator': {
      how: [
        'Para añadir el impuesto: total = base × (1 + tipo). Para quitarlo de un precio que ya lo incluye: base = total ÷ (1 + tipo); la diferencia es el impuesto.',
        'No restes el porcentaje sin más: quitar un 21 % a 121 da 95,59, no los 100 correctos.',
      ],
      example: 'En España, una factura de 121 € con IVA del 21 % incluido: 121 ÷ 1,21 = 100 € de base y 21 € de IVA. En México, 116 pesos con IVA del 16 % son 100 de base y 16 de impuesto.',
      mistakes: [
        'Aplicar el tipo general a productos con tipo reducido, como muchos alimentos o libros.',
        'Confundir precios «sin IVA» y «con IVA» en los presupuestos. Comprueba cuál es antes de comparar.',
        'Redondear cada línea por separado en una factura larga. Las diferencias se acumulan; sigue las normas de redondeo de tu hacienda.',
      ],
    },
    sudoku: {
      how: [
        'Cada fila, cada columna y cada caja de 3 × 3 debe contener los números del 1 al 9 una sola vez. Cada sudoku de aquí tiene una única solución, así que se puede resolver con lógica, sin adivinar.',
        'El sudoku del día se genera a partir de la fecha, por eso todos juegan el mismo para cada dificultad el mismo día.',
      ],
      example: 'Si una fila ya tiene 1, 2, 4, 5, 6, 7, 8 y 9, su casilla vacía es el 3. Si en una caja todas las casillas menos una quedan descartadas para el 7 porque su fila o columna ya tiene un 7, esa casilla es el 7.',
      mistakes: [
        'Adivinar cuando te atascas. Antes, repasa cada número del 1 al 9 en todas las cajas.',
        'No usar notas en medio y difícil. Las anotaciones muestran parejas y candidatos únicos que se escapan a simple vista.',
        'No borrar notas después de colocar un número, lo que deja candidatos que ya no son posibles.',
      ],
    },
    'us-paycheck': {
      how: [
        'El impuesto federal se calcula sobre el salario anual menos las aportaciones al 401(k) antes de impuestos (tope de 24.500 $ en 2026) y la deducción estándar de tu estado civil fiscal (16.100 $ soltero, 24.150 $ cabeza de familia, 32.200 $ casados en declaración conjunta). El resto tributa por tramos, no a un tipo único: en 2026, para un soltero, 10 % hasta 12.400 $, 12 % hasta 50.400 $, 22 % hasta 105.700 $, 24 % hasta 201.775 $, 32 % hasta 256.225 $, 35 % hasta 640.600 $ y 37 % por encima.',
        'La Seguridad Social (6,2 %) se aplica a los salarios brutos hasta 184.500 $ en 2026, así que el máximo que paga un empleado es 11.439 $. Medicare (1,45 %) se aplica a todo el salario, y el 0,9 % de Medicare adicional a los salarios superiores a 200.000 $ (soltero o cabeza de familia) o 250.000 $ (conjunta). Las aportaciones al 401(k) bajan el impuesto sobre la renta, pero no estos impuestos FICA.',
        'El impuesto estatal usa los tramos, la deducción estándar y la exención o crédito personal de cada estado, con los cambios de 2026 incluidos (por ejemplo Georgia 4,99 %, Utah 4,45 %, la bajada del 5 % de Virginia Occidental, el nuevo esquema de dos tramos de Carolina del Sur, Arkansas 3,7 % y las tablas de California ajustadas por inflación para 2026). Nueve estados no gravan los salarios: Alaska, Florida, Nevada, Nuevo Hampshire, Dakota del Sur, Tennessee, Texas, Washington y Wyoming.',
        'El total anual se divide entre el número de nóminas (52 semanales, 26 quincenales, 24 dos veces al mes, 12 mensuales) para dar una nómina media. No se incluyen los impuestos locales de ciudad o condado ni las deducciones detalladas.',
      ],
      example:
        'Soltero, 60.000 $ al año en Texas, cobro cada dos semanas: la base imponible es 60.000 − 16.100 = 43.900 $, así que el impuesto federal es de unos 5.020 $ (10 % de los primeros 12.400 $ y 12 % de los 31.500 $ siguientes). Seguridad Social 3.720 $, Medicare 870 $ y sin impuesto estatal. Neto de unos 50.390 $ al año, unos 1.938 $ por nómina — tipo efectivo del 16 % y tramo máximo del 12 %.\n\nEl mismo sueldo en California suma unos 1.573 $ de impuesto estatal con la tabla de 2026 y deja unos 48.817 $. Con 75.000 $ en California, el impuesto federal es de unos 7.670 $ y el estatal de unos 2.665 $, con un neto de unos 58.927 $, unos 2.266 $ cada dos semanas.',
      mistakes: [
        'Comparar con una nómina que incluye seguro médico u otras deducciones de beneficios, que este cálculo no incluye.',
        'Pensar que el 401(k) reduce la Seguridad Social y Medicare. Solo reduce el impuesto sobre la renta.',
        'Poner un porcentaje de 401(k) por encima del límite de 24.500 $. La calculadora limita la aportación antes de impuestos al tope y no suma la aportación adicional desde los 50 años.',
        'Tomar un bono como un pago normal. A los bonos se les suele retener un 22 % fijo, por eso parecen más gravados.',
        'Leer la cifra estatal como definitiva. Las tablas estatales se simplifican a tramos, deducción estándar y exención; no incluyen créditos, reducciones ni impuestos locales.',
      ],
      checked: '2026-12-25',
      sources: [
        { name: 'IRS Rev. Proc. 2025-32 (tramos y deducción estándar de 2026)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
        { name: 'SSA: base de contribución y prestaciones', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
        { name: 'IRS: límites del 401(k) (2026 y 2027)', url: 'https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500' },
        { name: 'Tax Foundation: tablas estatales', url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates/' },
      ],
      next: {
        title: 'Qué cambia en 2027',
        body:
          'Desde enero de 2027 la deducción estándar del IRS sube a 16.600 $ (soltero), 24.925 $ (cabeza de familia) y 33.200 $ (conjunta); la base de la Seguridad Social sube a 192.300 $ y el límite del 401(k) a 25.500 $ (IRS Rev. Proc. 2026-35, SSA, IR-2026-136). Esta calculadora todavía calcula el año fiscal 2026; las tablas estatales de 2027 se añadirán cuando cada estado las publique.',
      },
    },
    'loan-calculator': {
      how: [
        'Con cuota constante (sistema francés) pagas cada mes P × r ÷ (1 − (1 + r)^−n), donde P es el préstamo, r el tipo mensual y n el número de meses. Con amortización constante devuelves P ÷ n de capital más los intereses del saldo pendiente, así que la cuota baja con el tiempo.',
        'Con solo intereses pagas P × r cada mes y devuelves todo el capital al final.',
      ],
      example: 'Un préstamo de 10.000 al 5 % a 3 años: la cuota constante es de 299,71 al mes con 789,52 de intereses en total. La amortización constante empieza en 319,44 y cuesta 770,83 de intereses. Solo intereses cuesta 1.500.',
      mistakes: [
        'Comparar solo la cuota mensual. Alargar el plazo baja la cuota pero sube los intereses totales.',
        'Olvidar comisiones y seguros. Compara ofertas por la TAE, que incluye la mayoría de gastos.',
        'Dar por fijo un tipo variable. Prueba con un tipo 1–2 puntos más alto para ver si podrías seguir pagando.',
      ],
    },
    'focus-timer': {
      how: [
        'El temporizador alterna sesiones de concentración (25 minutos por defecto) con descansos cortos (5 minutos), y tras cada cuarta sesión hay un descanso largo (15 minutos). Puedes cambiar las tres duraciones.',
        'Los sonidos de fondo se generan en directo en tu navegador, así que no se descarga ni se graba nada.',
      ],
      example: 'Un ciclo completo de cuatro sesiones de 25 minutos dura 4 × 25 + 3 × 5 + 15 = 130 minutos, de los que 100 son de trabajo concentrado.',
      mistakes: [
        'Mirar el móvil en los descansos. Levántate, bebe agua o aparta la vista de la pantalla.',
        'Saltarte descansos cuando todo va bien. Suele pasarte factura más tarde.',
        'Empezar con una tarea vaga. Decide antes de pulsar Iniciar qué terminarás en esa sesión.',
      ],
    },
    'self-employed-tax': {
      how: [
        'El impuesto de autoempleo es la Seguridad Social y Medicare de quien trabaja por su cuenta. El IRS multiplica el beneficio neto por el 92,35 % y aplica el 12,4 % de Seguridad Social (hasta la base de 184.500 $ en 2026) y el 2,9 % de Medicare sin límite, más el 0,9 % de Medicare adicional por encima de 200.000 $ (soltero) o 250.000 $ (conjunta). La mitad del impuesto se deduce de los ingresos. Si el beneficio neto es menor de 400 $, no hay impuesto de autoempleo.',
        'Después se calcula el impuesto federal sobre el beneficio menos la mitad del impuesto de autoempleo, la deducción estándar (16.100 / 24.150 / 32.200 $) y la deducción QBI (ingresos de negocio calificados). La QBI es el 20 % del beneficio después de la mitad del impuesto de autoempleo, con tope del 20 % de la base imponible antes de la deducción, y una deducción mínima de 400 $ cuando la QBI activa es de al menos 1.000 $. Por encima de 201.750 $ (soltero) o 403.500 $ (conjunta) la deducción se reduce (hasta 276.750 / 553.500 $).',
        'Si también tienes un empleo con W-2, pon tus salarios: la base de la Seguridad Social se comparte con ellos, así que la calculadora solo cuenta el margen que queda para el ingreso de autónomo y muestra solo el impuesto extra que causa el beneficio freelance. Se supone que la empresa ya retiene el impuesto del W-2.',
        'El impuesto estatal se aplica a tu renta bruta ajustada con las mismas tablas estatales que la calculadora de nómina. El resultado anual se reparte en cuatro pagos trimestrales iguales que vencen el 15 de abril, 15 de junio, 15 de septiembre y 15 de enero del año siguiente.',
      ],
      example:
        'Soltero en California, 100.000 $ de ingresos 1099 y 20.000 $ de gastos: beneficio neto de 80.000 $. El impuesto de autoempleo es 11.304 $ (15,3 % de 73.880 $), su mitad (5.652 $) es deducible, la deducción QBI es 11.650 $, el impuesto federal unos 5.344 $ y el de California unos 2.613 $. El total es unos 19.260 $: aparta el 19 % de cada cobro y paga unos 4.815 $ cada trimestre; el beneficio neto es de unos 60.740 $.',
      mistakes: [
        'No apartar nada y pagarlo todo en abril. Los pagos trimestrales evitan la penalización por pago insuficiente.',
        'Poner los ingresos brutos como ingreso y olvidarse de restar los gastos del negocio.',
        'Pensar que hace falta un 1099 para tributar. Todo ingreso de autoempleo se declara en el Schedule C, con o sin 1099.',
        'Olvidar que el seguro médico y las aportaciones a la jubilación reducen la base imponible: esta calculadora no los incluye.',
        'Aplicar la deducción QBI completa por encima del umbral sin el límite salarial. Un negocio sin empleados pierde la deducción en 276.750 $ (soltero) / 553.500 $ (conjunta).',
      ],
      checked: '2026-12-25',
      sources: [
        { name: 'IRS Rev. Proc. 2025-32 (tramos, deducción estándar y QBI de 2026)', url: 'https://www.irs.gov/pub/irs-drop/rp-25-32.pdf' },
        { name: 'IRS Topic No. 554: impuesto de autoempleo', url: 'https://www.irs.gov/taxtopics/tc554' },
        { name: 'SSA: base de contribución y prestaciones', url: 'https://www.ssa.gov/oact/cola/cbb.html' },
        { name: 'IRS Form 1040-ES (pagos estimados)', url: 'https://www.irs.gov/pub/irs-pdf/f1040es.pdf' },
      ],
      next: {
        title: 'Qué cambia en 2027',
        body:
          'En 2027 la base salarial de la Seguridad Social sube a 192.300 $ y el umbral de la QBI a 208.300 $ (soltero) / 416.600 $ (conjunta), con eliminación en 283.300 $ / 566.600 $ para un negocio sin empleados. La deducción mínima QBI es 415 $ y la deducción estándar 16.600 $ / 33.200 $. Esta calculadora todavía calcula el año fiscal 2026.',
      },
    },
    mortgage: {
      how: [
        'El capital y los intereses usan la fórmula estándar de amortización: cuota = préstamo × r / (1 − (1 + r)^−n), donde r es el tipo anual dividido entre 12 y n el número de meses. Cada mes el interés es el saldo pendiente × r y el resto de la cuota reduce el saldo. Al principio la mayor parte de la cuota son intereses; la parte de capital crece cada mes.',
        'El impuesto de propiedad es el tipo anual que pones × precio de la vivienda ÷ 12, y el seguro de hogar es la prima anual ÷ 12. El PMI solo se añade cuando la entrada es inferior al 20 % del precio: se calcula con el tipo anual sobre el préstamo y se cobra cada mes hasta que el saldo llega al 78 % del precio original, el punto en que los prestamistas de EE. UU. deben cancelarlo automáticamente según la Homeowners Protection Act. Puedes pedir la cancelación al 80 %. Las cuotas de HOA van como las escribas.',
        'La tabla de comparación recalcula el préstamo con entradas del 3,5 % al 25 % con el mismo tipo y costes, para ver cómo cambia la cuota mensual, los intereses totales y el PMI.',
        'El calendario anual suma el capital y los intereses pagados en cada año del préstamo. Supone tipo fijo, sin pagos extra y sin refinanciación.',
      ],
      example:
        'Vivienda de 400.000 $ con 20 % de entrada (80.000 $) al 6,5 % a 30 años: capital e intereses 2.022,62 $ al mes, más 366,67 $ de impuesto de propiedad (1,1 %) y 150 $ de seguro, en total 2.539,28 $. La primera cuota tiene 1.733,33 $ de intereses y solo 289,29 $ de capital; en 30 años pagas unos 408.142 $ de intereses.\n\nCon un 10 % de entrada la misma vivienda cuesta 2.972,11 $ al mes al principio, con 180 $ de PMI durante unos 9 años que suman unos 19.620 $. Un préstamo a 15 años de esos 320.000 $ cuesta 2.787,54 $ al mes de capital e intereses, pero solo unos 181.758 $ de intereses, menos de la mitad del total a 30 años.',
      mistakes: [
        'Comparar préstamos solo por el tipo. Un préstamo a 15 años de 320.000 $ cuesta 2.787,54 $ al mes pero solo unos 181.758 $ de intereses, menos de la mitad del total a 30 años.',
        'Dejar fuera el impuesto de propiedad y el seguro. En el ejemplo suman más de 500 $ al mes, cerca del 20 % de la cuota.',
        'Suponer que el PMI dura todo el préstamo. Termina automáticamente al 78 % del precio original y normalmente puedes pedir que se cancele al 80 %.',
        'Aplicar la regla del 78 % fuera de EE. UU. Otros países tienen otras reglas del seguro hipotecario: pon el PMI en 0 % y usa las condiciones de tu banco.',
        'Olvidar los puntos y los gastos de cierre (normalmente el 2–6 % del precio), que no están incluidos.',
      ],
      checked: '2026-12-25',
      sources: [
        { name: 'CFPB: cuándo se puede quitar el PMI', url: 'https://www.consumerfinance.gov/ask-cfpb/when-can-i-remove-private-mortgage-insurance-pmi-from-my-loan-en-202/' },
        { name: 'Homeowners Protection Act (12 U.S.C. ch. 49)', url: 'https://uscode.house.gov/us/usc/t12/chapter49.html' },
        { name: 'FHFA: límites conforming de 2026', url: 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026' },
        { name: 'FHFA: límite conforming de 2027', url: 'https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027' },
      ],
      next: {
        title: 'Qué cambia en 2027',
        body:
          'En 2027 el límite de préstamo conforming para una vivienda sube a 855.400 $ en la mayor parte de EE. UU. (832.750 $ en 2026), con un techo de 1.283.100 $ en zonas de alto coste (FHFA, noviembre de 2026). Por encima son préstamos jumbo. Las reglas de cancelación del PMI no cambian.',
        link: { label: 'Comparar planes de pago en la calculadora de préstamos →', href: '/es/calculadora-prestamos/' },
      },
    },
  },
};

export default es;
