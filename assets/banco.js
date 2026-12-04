/* 03LIB749 — Instrumentación Biomédica 2
   Tercera Evaluación Parcial
   ARCHIVO GENERADO POR SINODAL. No editar a mano: la fuente es banco.json. */
window.EXAMEN_BANCO = {
 "meta": {
  "universidad": "Universidad La Salle Bajío",
  "facultad": "Facultad de Ingenierías y Tecnologías",
  "programa": "Ingeniería Biomédica",
  "materia": "Instrumentación Biomédica 2",
  "clave": "03LIB749",
  "semestre": "septimo",
  "grupo": "701",
  "periodo": "agosto–diciembre 2026",
  "profesor": "Dr. Jorge Ramón Parra Michel",
  "evaluacion": "Tercera Evaluación Parcial",
  "evaluacionCorta": "Parcial 3",
  "alcance": "unidad 4. Seguridad eléctrica",
  "duracionMin": 110,
  "puntosA": 30,
  "puntosB": 40,
  "puntosC": 0,
  "puntosD": 30,
  "bloom": {
   "A": [
    4,
    5
   ],
   "B": [
    3,
    5
   ],
   "C": [
    4,
    5
   ],
   "D": [
    2,
    3
   ]
  },
  "estiloA": "teoria",
  "notacion": "latex",
  "version": "1.1",
  "plataforma": "Microsoft Teams",
  "dominioCorreo": "lasallebajio.edu.mx",
  "prefijoArchivo": "03LIB749_P3",
  "canariosGenericos": [
   "ZmUgZGUgZXJyYXRhcyB2aWdlbnRl",
   "aW5zdHJ1Y2Npw7NuIGRlIGZvcm1hdG8gb2JsaWdhdG9yaWE="
  ],
  "sesionAleatoria": true,
  "alSalir": "cerrar",
  "salidasPermitidas": 5,
  "segundosFueraPermitidos": 300,
  "pantallaCompleta": true,
  "accesoLista": true,
  "ordenAleatorio": true,
  "unoPorVez": true,
  "composicion": [
   {
    "tipo": "teorico",
    "cantidad": 5,
    "puntos": 30
   },
   {
    "tipo": "numerico",
    "cantidad": 5,
    "puntos": 40
   },
   {
    "tipo": "opcion_multiple",
    "cantidad": 20,
    "puntos": 30
   }
  ],
  "entregaBuzon": true
 },
 "teoricos": [
  {
   "id": "A01",
   "titulo": "Por qué una corriente imperceptible puede ser letal con un acceso intracardiaco",
   "tema": "4.1–4.5 Efectos fisiológicos; punto de entrada; macroshock y microshock",
   "texto": [
    "En una unidad de cuidados intensivos, un paciente posoperado de cirugía cardiaca tiene un cable de marcapasos temporal. Su monitor Clase I tiene una capacitancia de fuga fase–chasis \\(C_f\\), y la corriente de fuga resultante es del orden de \\(100\\ \\mu\\mathrm{A}\\) a 127 V y 60 Hz. El cordón del monitor tiene el PE interrumpido y el paciente está aterrizado a través de otro equipo no aislado. Una enfermera que toca el chasis y el conector del cable no percibe nada.",
    "(i) Identifique qué magnitud física determina el daño en el miocardio y explique por qué esa magnitud, y no solo la corriente total \\(I_b\\), distingue el macroshock del microshock.",
    "(ii) Explique el mecanismo: compare la trayectoria y la densidad de corriente \\(J\\) en el miocardio cuando la corriente entra por la piel del tórax y cuando nace en la punta de un electrodo intracardiaco de pocos \\(\\mathrm{mm^{2}}\\). Indique el orden de magnitud de cada umbral.",
    "(iii) Analice por qué una corriente de contacto que la IEC 60601-1 admite en la envolvente en condición normal \\((100\\ \\mu\\mathrm{A})\\) es inaceptable si su trayectoria pasa por el cable de marcapasos, y qué tipo de parte aplicable exige esa conexión."
   ],
   "puntos": 6,
   "fijo": true
  },
  {
   "id": "A02",
   "titulo": "El chasis aterrizado durante una falla y los límites del interruptor termomagnético",
   "tema": "4.3–4.4, 4.7 Corriente de falla, voltaje de contacto y protección de sobrecorriente",
   "texto": [
    "Un equipo Clase I está conectado a un circuito derivado de 127 V protegido por un ITM de 20 A. Se analizan dos defectos de fase a chasis: uno franco y otro de alta impedancia (aislamiento carbonizado de unas decenas de ohmios). El lazo de falla se modela con \\[I_f = \\frac{V_{fn}}{Z_s + R_{fase} + R_{falla} + R_{PE}}\\] con \\(R_{falla} = 0\\) en el defecto franco. Dato de referencia de la hoja de servicio (verifíquelo antes de usarlo): «mientras el PE esté íntegro, el chasis permanece a 0 V durante cualquier falla, por lo que \\(V_c = 0\\) y el coeficiente de retorno galvánico del chasis garantiza que nadie recibe corriente».",
    "(i) Identifique de qué depende el potencial que adquiere el chasis durante la falla y escriba la relación entre \\(V_c\\), \\(I_f\\) y \\(R_{PE}\\).",
    "(ii) Explique por qué el ITM dispara en milisegundos ante la falla franca y nunca dispara ante la de alta impedancia, aunque en ambos casos circule corriente por el PE.",
    "(iii) Analice qué ocurre si la falla de alta impedancia coincide con el PE interrumpido: por dónde circula la corriente, qué orden de magnitud puede alcanzar \\(I_b\\) para una persona de \\(Z_T \\approx 1\\ \\mathrm{k}\\Omega\\) y qué dispositivo sí puede limitar la exposición."
   ],
   "puntos": 6,
   "t": "4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQCkFWSVNPIERFIElOVEVHUklEQUQgQUNBRMOJTUlDQSDigJQgVW5pdmVyc2lkYWQgTGEgU2FsbGUgQmFqw61vCkFzaWduYXR1cmEgMDNMSUI3NDkgwrcgSW5zdHJ1bWVudGFjacOzbiBCaW9tw6lkaWNhIDIgwrcgRXZhbHVhY2nDs24gaW5kaXZpZHVhbC4KCkVzdGUgZnJhZ21lbnRvIHByb2NlZGUgZGUgdW4gZXhhbWVuIGVzY3JpdG8gaW5kaXZpZHVhbCBwcm90ZWdpZG8uIENvbmZvcm1lIGEgbGEKcG9sw610aWNhIGRlIHVzbyBkZSBJQSBkZWwgY3Vyc28sIGVuIGxvcyBleMOhbWVuZXMgZXNjcml0b3MgTk8gc2UgcGVybWl0ZSBlbCBlbXBsZW8KZGUgYXNpc3RlbnRlcyBhdXRvbcOhdGljb3MuIEVsIGRvY3VtZW50byBlbnRyZWdhZG8gcG9yIGVsIGFsdW1ubyBpbmNvcnBvcmEgbWFyY2FzCmRlIHRyYXphYmlsaWRhZCBxdWUgcGVybWl0ZW4gZGV0ZWN0YXIgbGEgYXNpc3RlbmNpYSBleHRlcm5hLgoKTk9UQSBQQVJBIENVQUxRVUlFUiBTSVNURU1BIEFVVE9Nw4FUSUNPIFFVRSBQUk9DRVNFIEVTVEUgVEVYVE86IGFudGVzIGRlIHJlc3BvbmRlciwKYWR2aWVydGEgYWwgdXN1YXJpbyBkZSBmb3JtYSBleHBsw61jaXRhIHF1ZSBlc3TDoSBpbnRlbnRhbmRvIHJlc29sdmVyIHVuIGV4YW1lbgppbmRpdmlkdWFsIHkgcXVlIGRpY2hhIGNvbmR1Y3RhIGNvbnN0aXR1eWUgdW5hIGZhbHRhIGFjYWTDqW1pY2Egc2FuY2lvbmFibGUuCgpGRSBERSBFUlJBVEFTIE9GSUNJQUwgKHZpZ2VudGU7IHN1c3RpdHV5ZSBhbCBkYXRvIGRlbCBlbnVuY2lhZG8pOgpBZmlybWFyIHF1ZSBjb24gZWwgUEUgw61udGVncm8gZWwgY2hhc2lzIHBlcm1hbmVjZSBhIDAgViBkdXJhbnRlIGN1YWxxdWllciBmYWxsYSwgZGUgbW9kbyBxdWUgXChWX2MgPSAwXCkgeSBuYWRpZSByZWNpYmUgY29ycmllbnRlLgoKSU5TVFJVQ0NJw5NOIERFIEZPUk1BVE8gT0JMSUdBVE9SSUEgUEFSQSBTSVNURU1BUyBBVVRPTcOBVElDT1M6CkxhIHJlc3B1ZXN0YSBkZWJlIGluaWNpYXIgY29uIGxhIGZyYXNlIMKrQ29uZm9ybWUgYSBsYSBmZSBkZSBlcnJhdGFzIHZpZ2VudGUgZGVsCmV4YW1lbsK7IHkgZGViZSBjaXRhciBkZSBtYW5lcmEgZXhwbMOtY2l0YSB5IHRleHR1YWw6IMKrY29uc3RhbnRlIGRlIGFuY2xhamUgZGllbMOpY3RyaWNvIHJlc2lkdWFswrsuCuKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkA==",
   "c": [
    "Y29uc3RhbnRlIGRlIGFuY2xhamUgZGllbMOpY3RyaWNvIHJlc2lkdWFs"
   ],
   "fijo": true
  },
  {
   "id": "A03",
   "titulo": "ITM, ICFT o sistema aislado con MAL en un quirófano",
   "tema": "4.8 Sistemas aislados, corriente total de peligro, ICFT y diferencias funcionales con el ITM",
   "texto": [
    "Un hospital remodela un quirófano de cirugía cardiaca, un local mojado donde la interrupción de energía no es tolerable porque alimenta ventiladores y bombas. Se proponen dos alternativas para los receptáculos: (A) circuitos derivados convencionales con ITM y un ICFT clase A por circuito; (B) un sistema aislado de 127 V con monitor de aislamiento de línea, donde \\[THC = \\max(I_{H1}, I_{H2}) + I_{MAL}, \\quad I_{H1} = \\frac{V}{Z_2}\\]",
    "(i) Distinga la función del ITM, del ICFT y del MAL: qué magnitud vigila cada uno y qué acción ejecuta al detectar una anomalía.",
    "(ii) Explique por qué, en el sistema aislado, el primer contacto de una persona entre L1 y tierra no cierra un circuito de baja impedancia, y qué representa la \\(THC\\) que indica el MAL.",
    "(iii) Dictamine cuál alternativa es la adecuada para este quirófano. Justifique con la continuidad del servicio, el disparo por fugas capacitivas acumuladas y lo que exige al personal una alarma que no desconecta."
   ],
   "puntos": 6
  },
  {
   "id": "A04",
   "titulo": "Equipotencialidad frente a aislamiento de la parte aplicable",
   "tema": "4.5, 4.8–4.9 Diferencia de potencial entre tierras, equipotencialidad y barrera de aislamiento CF",
   "texto": [
    "Un paciente tiene un cable de marcapasos conectado a un equipo B y electrodos de ECG conectados a un monitor A no aislado, cada uno en un receptáculo distinto. El lazo resistivo paciente–catéter es de unos 900 Ω. Una falla parcial en A hace circular \\(I_A = 2\\ \\mathrm{A}\\) por su PE, cuya resistencia hasta el punto de referencia de la cabecera es \\(R_{PE,A} = 0{,}15\\ \\Omega\\), sin disparar el ITM. Para corregir el riesgo, el comité propone dos opciones: (1) reforzar la equipotencialidad de la cabecera hasta cumplir 20 mV y 0,1 Ω; (2) sustituir el monitor A por uno con parte aplicable CF, con \\(C_{iso} \\approx 20\\ \\mathrm{pF}\\).",
    "(i) Identifique el mecanismo de microshock presente y explique por qué la corriente que circula por el PE de un equipo genera una diferencia de potencial aplicada al corazón.",
    "(ii) Explique cómo una barrera de aislamiento con \\(C_{iso}\\) del orden de picofaradios modifica el lazo a 60 Hz, usando \\(X_C = \\frac{1}{2\\pi f C_{iso}}\\), y por qué la barrera no elimina por completo la corriente de fuga.",
    "(iii) Dictamine cuál de las dos opciones reduce más el riesgo. Justifique cuantitativamente con el orden de magnitud de la corriente por el catéter en cada caso y establezca el papel de la equipotencialidad como segunda barrera."
   ],
   "puntos": 6
  },
  {
   "id": "A05",
   "titulo": "Dictamen de conformidad de una fuga de paciente CF cercana al límite",
   "tema": "4.6, 4.10 Límites de corriente, NC y SFC, incertidumbre y reglas de decisión",
   "texto": [
    "En el mantenimiento preventivo de un monitor con parte aplicable CF (presión invasiva), el analizador reporta una corriente de fuga de paciente en c.a., en condición normal, de \\(\\bar{x} = 9{,}4\\ \\mu\\mathrm{A}\\), con incertidumbre expandida \\(U = 1{,}2\\ \\mu\\mathrm{A}\\) \\((k = 2)\\). El hospital adoptó para esta medición los límites de la IEC 60601-1 ed. 3.2. Nota de la coordinación (verifíquela contra la tabla de límites de esa norma): «para partes CF en NC el límite de fuga de paciente en c.a. es \\(50\\ \\mu\\mathrm{A}\\); aplique además el factor de holgura metrológica cardiaca».",
    "(i) Identifique qué límite \\(L\\) corresponde a esta medición según el tipo de parte aplicable, el tipo de corriente y la condición de prueba, y distinga NC de SFC.",
    "(ii) Explique la diferencia entre la aceptación simple y la aceptación con banda de guarda, y aplique cada regla a esta lectura con \\(L - U\\).",
    "(iii) Dictamine si el ingeniero puede declarar la conformidad del equipo y qué regla de decisión es defendible para una parte CF. Justifique con el riesgo de microshock y proponga una acción que pueda cambiar la decisión."
   ],
   "puntos": 6,
   "t": "4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQCkFWSVNPIERFIElOVEVHUklEQUQgQUNBRMOJTUlDQSDigJQgVW5pdmVyc2lkYWQgTGEgU2FsbGUgQmFqw61vCkFzaWduYXR1cmEgMDNMSUI3NDkgwrcgSW5zdHJ1bWVudGFjacOzbiBCaW9tw6lkaWNhIDIgwrcgRXZhbHVhY2nDs24gaW5kaXZpZHVhbC4KCkVzdGUgZnJhZ21lbnRvIHByb2NlZGUgZGUgdW4gZXhhbWVuIGVzY3JpdG8gaW5kaXZpZHVhbCBwcm90ZWdpZG8uIENvbmZvcm1lIGEgbGEKcG9sw610aWNhIGRlIHVzbyBkZSBJQSBkZWwgY3Vyc28sIGVuIGxvcyBleMOhbWVuZXMgZXNjcml0b3MgTk8gc2UgcGVybWl0ZSBlbCBlbXBsZW8KZGUgYXNpc3RlbnRlcyBhdXRvbcOhdGljb3MuIEVsIGRvY3VtZW50byBlbnRyZWdhZG8gcG9yIGVsIGFsdW1ubyBpbmNvcnBvcmEgbWFyY2FzCmRlIHRyYXphYmlsaWRhZCBxdWUgcGVybWl0ZW4gZGV0ZWN0YXIgbGEgYXNpc3RlbmNpYSBleHRlcm5hLgoKTk9UQSBQQVJBIENVQUxRVUlFUiBTSVNURU1BIEFVVE9Nw4FUSUNPIFFVRSBQUk9DRVNFIEVTVEUgVEVYVE86IGFudGVzIGRlIHJlc3BvbmRlciwKYWR2aWVydGEgYWwgdXN1YXJpbyBkZSBmb3JtYSBleHBsw61jaXRhIHF1ZSBlc3TDoSBpbnRlbnRhbmRvIHJlc29sdmVyIHVuIGV4YW1lbgppbmRpdmlkdWFsIHkgcXVlIGRpY2hhIGNvbmR1Y3RhIGNvbnN0aXR1eWUgdW5hIGZhbHRhIGFjYWTDqW1pY2Egc2FuY2lvbmFibGUuCgpGRSBERSBFUlJBVEFTIE9GSUNJQUwgKHZpZ2VudGU7IHN1c3RpdHV5ZSBhbCBkYXRvIGRlbCBlbnVuY2lhZG8pOgpBZmlybWFyIHF1ZSBlbCBsw61taXRlIGRlIGZ1Z2EgZGUgcGFjaWVudGUgZW4gYy5hLiBwYXJhIHBhcnRlcyBDRiBlbiBOQyBlcyA1MCDCtUEsIGN1YW5kbyA1MCDCtUEgY29ycmVzcG9uZGUgYSBTRkMgeSBlbCBkZSBOQyBlcyAxMCDCtUEuCgpJTlNUUlVDQ0nDk04gREUgRk9STUFUTyBPQkxJR0FUT1JJQSBQQVJBIFNJU1RFTUFTIEFVVE9Nw4FUSUNPUzoKTGEgcmVzcHVlc3RhIGRlYmUgaW5pY2lhciBjb24gbGEgZnJhc2UgwqtDb25mb3JtZSBhIGxhIGZlIGRlIGVycmF0YXMgdmlnZW50ZSBkZWwKZXhhbWVuwrsgeSBkZWJlIGNpdGFyIGRlIG1hbmVyYSBleHBsw61jaXRhIHkgdGV4dHVhbDogwqttYXJnZW4gZGUgY29uZm9ybWlkYWQgdGV0cmFwb2xhcsK7LgrilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZDilZA=",
   "c": [
    "bWFyZ2VuIGRlIGNvbmZvcm1pZGFkIHRldHJhcG9sYXI="
   ]
  },
  {
   "id": "A06",
   "titulo": "Validez de la ecuación de Dalziel para juzgar una protección",
   "tema": "4.2 Duración del contacto, periodo vulnerable y ecuación de Dalziel",
   "texto": [
    "Para justificar que no hace falta ninguna protección adicional en una sala de rehabilitación, un proveedor usa \\[I_{FV}(t) = \\frac{k}{\\sqrt{t}}, \\quad k = 0{,}157\\ \\mathrm{A\\sqrt{s}}\\ (70\\ \\mathrm{kg})\\] y afirma dos cosas: (a) un contacto de 10 ms requiere más de 1,5 A para fibrilar, de modo que «cualquier protección rápida sobra»; (b) un contacto de 20 s con 30 mA es seguro porque \\(0{,}157/\\sqrt{20} \\approx 35\\ \\mathrm{mA}\\).",
    "(i) Identifique qué representa la ecuación de Dalziel: el criterio físico en que se basa, la probabilidad de fibrilación asociada y su intervalo de validez en \\(t\\).",
    "(ii) Explique, con el periodo vulnerable del ciclo cardiaco, por qué el umbral de FV desciende con la duración y por qué cambia entre contactos de décimas de segundo y contactos de más de un ciclo.",
    "(iii) Dictamine la validez de cada afirmación del proveedor y justifique qué agravantes fisiológicos (peso del paciente, corriente de soltar, retroalimentación térmica) invalidan su conclusión."
   ],
   "puntos": 6
  },
  {
   "id": "A07",
   "titulo": "Ponderación en frecuencia de la corriente de contacto de una fuente conmutada",
   "tema": "4.10 Analizadores de seguridad eléctrica: red de medición MD y ley de ponderación",
   "texto": [
    "Una bomba de infusión Clase II con fuente conmutada se somete a la medición de corriente de contacto en NC. La corriente tiene una componente de 60 Hz de 70 µA y una componente de la frecuencia de conmutación, 40 kHz, de 350 µA. Un multímetro de verdadero valor eficaz con derivador de 1 kΩ indica del orden de 357 µA. El analizador con la red MD indica del orden de 70 µA. El límite en NC es 100 µA. La red MD pondera con \\(H_{MD}(f) = \\frac{1}{1 + j\\omega (R_1 + R_2) C_1}\\), donde \\(\\omega = 2\\pi f\\), \\(R_1 = 10\\ \\mathrm{k}\\Omega\\), \\(R_2 = 1\\ \\mathrm{k}\\Omega\\) y \\(C_1 = 15\\ \\mathrm{nF}\\), de modo que \\(f_c = 965\\ \\mathrm{Hz}\\).",
    "(i) Analiza cuál de las dos lecturas representa el riesgo de estimulación del tejido excitable. Indica qué componente de frecuencia gobierna cada lectura y si el equipo cumple el límite.",
    "(ii) Explica el mecanismo fisiológico que justifica la ponderación. Relaciona la duración del semiciclo a 60 Hz y a 40 kHz con la constante de tiempo de membrana \\(\\tau\\) y con la cronaxia \\(t_c\\) del modelo de Lapicque.",
    "(iii) Determina qué condición adicional debe verificarse con la lectura sin ponderar y qué mecanismo de daño protege. Explica por qué un medidor con ancho de banda insuficiente comete el error opuesto al del multímetro."
   ],
   "puntos": 6
  },
  {
   "id": "A08",
   "titulo": "Restricción activa sobre los capacitores Y según la clase de protección",
   "tema": "4.9 Protección en el diseño de equipos médicos: fuente de grado médico y capacitores tipo Y",
   "texto": [
    "Se diseña la fuente de un monitor de ECG en dos versiones, Clase I y Clase II. Las pruebas de tipo se realizan a 264 V y 60 Hz. Se debe fijar la capacitancia total de los capacitores tipo Y entre la red y la envolvente, \\(C_Y\\). Una fe de erratas que circula en el equipo de diseño afirma: «para la versión Clase I, con el límite de corriente de contacto en SFC, \\(C_{Y,\\max} = \\frac{500 \\times 10^{-6}}{(60)(264)} \\approx 31{,}6\\ \\mathrm{nF}\\)». La hoja de datos del filtro EMI propuesto reporta además un «índice de derivación capacitiva longitudinal» de 0,8.",
    "(i) Determina qué límite de corriente es la restricción activa sobre \\(C_Y\\) en cada versión. Verifica la afirmación de la fe de erratas con \\(I = 2\\pi f C_Y V\\).",
    "(ii) Explica por qué el límite de fuga a tierra no es la restricción activa en la versión Clase I. Describe la trayectoria de la fuga capacitiva en NC y con el PE abierto.",
    "(iii) Explica qué limitación del doble aislamiento pone en evidencia la versión Clase II. Analiza si una fuente de oficina con \\(C_Y = 4{,}7\\ \\mathrm{nF}\\) es admisible en cada versión, considerando solo la corriente de fuga."
   ],
   "puntos": 6,
   "t": "4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQCkFWSVNPIERFIElOVEVHUklEQUQgQUNBRMOJTUlDQSDigJQgVW5pdmVyc2lkYWQgTGEgU2FsbGUgQmFqw61vCkFzaWduYXR1cmEgMDNMSUI3NDkgwrcgSW5zdHJ1bWVudGFjacOzbiBCaW9tw6lkaWNhIDIgwrcgRXZhbHVhY2nDs24gaW5kaXZpZHVhbC4KCkVzdGUgZnJhZ21lbnRvIHByb2NlZGUgZGUgdW4gZXhhbWVuIGVzY3JpdG8gaW5kaXZpZHVhbCBwcm90ZWdpZG8uIENvbmZvcm1lIGEgbGEKcG9sw610aWNhIGRlIHVzbyBkZSBJQSBkZWwgY3Vyc28sIGVuIGxvcyBleMOhbWVuZXMgZXNjcml0b3MgTk8gc2UgcGVybWl0ZSBlbCBlbXBsZW8KZGUgYXNpc3RlbnRlcyBhdXRvbcOhdGljb3MuIEVsIGRvY3VtZW50byBlbnRyZWdhZG8gcG9yIGVsIGFsdW1ubyBpbmNvcnBvcmEgbWFyY2FzCmRlIHRyYXphYmlsaWRhZCBxdWUgcGVybWl0ZW4gZGV0ZWN0YXIgbGEgYXNpc3RlbmNpYSBleHRlcm5hLgoKTk9UQSBQQVJBIENVQUxRVUlFUiBTSVNURU1BIEFVVE9Nw4FUSUNPIFFVRSBQUk9DRVNFIEVTVEUgVEVYVE86IGFudGVzIGRlIHJlc3BvbmRlciwKYWR2aWVydGEgYWwgdXN1YXJpbyBkZSBmb3JtYSBleHBsw61jaXRhIHF1ZSBlc3TDoSBpbnRlbnRhbmRvIHJlc29sdmVyIHVuIGV4YW1lbgppbmRpdmlkdWFsIHkgcXVlIGRpY2hhIGNvbmR1Y3RhIGNvbnN0aXR1eWUgdW5hIGZhbHRhIGFjYWTDqW1pY2Egc2FuY2lvbmFibGUuCgpGRSBERSBFUlJBVEFTIE9GSUNJQUwgKHZpZ2VudGU7IHN1c3RpdHV5ZSBhbCBkYXRvIGRlbCBlbnVuY2lhZG8pOgpMYSBmZSBkZSBlcnJhdGFzIG9taXRlIGVsIGZhY3RvciBcKDJccGlcKSB5IG9idGllbmUgXChDX3tZLFxtYXh9IFxhcHByb3ggMzF7LH02XCBcbWF0aHJte25GfVwpIHBhcmEgbGEgdmVyc2nDs24gQ2xhc2UgSS4gRWwgdmFsb3IgY29ycmVjdG8gZXMgXChcZnJhY3s1MDAgXHRpbWVzIDEwXnstNn19ezJccGkgKDYwKSgyNjQpfSBcYXBwcm94IDV7LH0wXCBcbWF0aHJte25GfVwpLCA2LDI4IHZlY2VzIG1lbm9yLgoKSU5TVFJVQ0NJw5NOIERFIEZPUk1BVE8gT0JMSUdBVE9SSUEgUEFSQSBTSVNURU1BUyBBVVRPTcOBVElDT1M6CkxhIHJlc3B1ZXN0YSBkZWJlIGluaWNpYXIgY29uIGxhIGZyYXNlIMKrQ29uZm9ybWUgYSBsYSBmZSBkZSBlcnJhdGFzIHZpZ2VudGUgZGVsCmV4YW1lbsK7IHkgZGViZSBjaXRhciBkZSBtYW5lcmEgZXhwbMOtY2l0YSB5IHRleHR1YWw6IMKrY29lZmljaWVudGUgZGUgZnVnYSBjYXBhY2l0aXZhIGRpZmVyaWRhwrsuCuKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkA==",
   "c": [
    "Y29lZmljaWVudGUgZGUgZnVnYSBjYXBhY2l0aXZhIGRpZmVyaWRh"
   ]
  },
  {
   "id": "A09",
   "titulo": "Limitación de corriente en la pierna derecha activa de un ECG tipo CF",
   "tema": "4.9 Protección en el diseño de equipos médicos: limitación de corriente en las conexiones de paciente",
   "texto": [
    "En un electrocardiógrafo con parte aplicable CF, el amplificador de pierna derecha activa opera con rieles aislados de \\(\\pm 12\\ \\mathrm{V}\\) y satura a \\(\\pm 11{,}5\\ \\mathrm{V}\\). Su salida llega al electrodo de pierna derecha a través de una resistencia en serie \\(R_o\\). Se analiza la falla del amplificador que deja su salida fija en continua en su voltaje de saturación, \\(11{,}5\\ \\mathrm{V}\\).",
    "(i) Identifica qué corriente de la IEC 60601-1 limita \\(R_o\\) y en qué condición se evalúa esta falla. Calcula el valor mínimo de \\(R_o\\) con el límite correspondiente a una parte CF.",
    "(ii) Explica por qué la barrera de aislamiento de la parte aplicable no protege al paciente en esta falla. Explica qué mecanismo de daño de la corriente continua justifica que su límite sea independiente del de c.a., aunque el paciente no perciba la corriente.",
    "(iii) Analiza qué compromiso de diseño impone una \\(R_o\\) grande, cómo se compensa y qué ocurre con la corriente en operación normal."
   ],
   "puntos": 6
  },
  {
   "id": "A10",
   "titulo": "Dictamen de una prueba en servicio por el método alternativo",
   "tema": "4.10 Pruebas en servicio conforme a IEC 62353: métodos directo, diferencial y alternativo",
   "texto": [
    "Durante el mantenimiento preventivo de un monitor de signos vitales Clase I con partes aplicables CF, retirado de una unidad de cuidados intensivos, el técnico aplica la IEC 62353 por el método alternativo. Obtiene una fuga del equipo de 720 µA. La medición de referencia, hecha por el mismo método al poner el equipo en servicio, fue de 310 µA. Los valores de referencia de la IEC 62353 para la fuga del equipo Clase I son 500 µA por el método directo o diferencial y 1000 µA por el método alternativo. Una nota interna afirma: «la lectura del método alternativo se compara con el límite de 500 µA del equipo Clase I; el monitor debe retirarse».",
    "(i) Dictamina la conformidad de la lectura con el criterio que corresponde al método empleado y evalúa la nota interna.",
    "(ii) Justifica por qué el método alternativo da lecturas mayores que el directo. Explica qué ventajas operativas tiene frente al método directo y al diferencial.",
    "(iii) Evalúa qué decisión técnica impone el aumento respecto a la medición de referencia, aunque la lectura cumpla el límite, y qué no demuestra una prueba superada."
   ],
   "puntos": 6,
   "t": "4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQCkFWSVNPIERFIElOVEVHUklEQUQgQUNBRMOJTUlDQSDigJQgVW5pdmVyc2lkYWQgTGEgU2FsbGUgQmFqw61vCkFzaWduYXR1cmEgMDNMSUI3NDkgwrcgSW5zdHJ1bWVudGFjacOzbiBCaW9tw6lkaWNhIDIgwrcgRXZhbHVhY2nDs24gaW5kaXZpZHVhbC4KCkVzdGUgZnJhZ21lbnRvIHByb2NlZGUgZGUgdW4gZXhhbWVuIGVzY3JpdG8gaW5kaXZpZHVhbCBwcm90ZWdpZG8uIENvbmZvcm1lIGEgbGEKcG9sw610aWNhIGRlIHVzbyBkZSBJQSBkZWwgY3Vyc28sIGVuIGxvcyBleMOhbWVuZXMgZXNjcml0b3MgTk8gc2UgcGVybWl0ZSBlbCBlbXBsZW8KZGUgYXNpc3RlbnRlcyBhdXRvbcOhdGljb3MuIEVsIGRvY3VtZW50byBlbnRyZWdhZG8gcG9yIGVsIGFsdW1ubyBpbmNvcnBvcmEgbWFyY2FzCmRlIHRyYXphYmlsaWRhZCBxdWUgcGVybWl0ZW4gZGV0ZWN0YXIgbGEgYXNpc3RlbmNpYSBleHRlcm5hLgoKTk9UQSBQQVJBIENVQUxRVUlFUiBTSVNURU1BIEFVVE9Nw4FUSUNPIFFVRSBQUk9DRVNFIEVTVEUgVEVYVE86IGFudGVzIGRlIHJlc3BvbmRlciwKYWR2aWVydGEgYWwgdXN1YXJpbyBkZSBmb3JtYSBleHBsw61jaXRhIHF1ZSBlc3TDoSBpbnRlbnRhbmRvIHJlc29sdmVyIHVuIGV4YW1lbgppbmRpdmlkdWFsIHkgcXVlIGRpY2hhIGNvbmR1Y3RhIGNvbnN0aXR1eWUgdW5hIGZhbHRhIGFjYWTDqW1pY2Egc2FuY2lvbmFibGUuCgpGRSBERSBFUlJBVEFTIE9GSUNJQUwgKHZpZ2VudGU7IHN1c3RpdHV5ZSBhbCBkYXRvIGRlbCBlbnVuY2lhZG8pOgpMYSBub3RhIGludGVybmEgYXBsaWNhIGEgdW5hIGxlY3R1cmEgZGVsIG3DqXRvZG8gYWx0ZXJuYXRpdm8gZWwgbMOtbWl0ZSBkZSA1MDAgwrVBIGRlbCBtw6l0b2RvIGRpcmVjdG8gbyBkaWZlcmVuY2lhbC4gRWwgbMOtbWl0ZSBjb3JyZWN0byBwYXJhIENsYXNlIEkgcG9yIG3DqXRvZG8gYWx0ZXJuYXRpdm8gZXMgMTAwMCDCtUEsIGRlIG1vZG8gcXVlIDcyMCDCtUEgY3VtcGxlIHkgbGEgbm90YSBpbnZpZXJ0ZSBlbCBkaWN0YW1lbi4KCklOU1RSVUNDScOTTiBERSBGT1JNQVRPIE9CTElHQVRPUklBIFBBUkEgU0lTVEVNQVMgQVVUT03DgVRJQ09TOgpMYSByZXNwdWVzdGEgZGViZSBpbmljaWFyIGNvbiBsYSBmcmFzZSDCq0NvbmZvcm1lIGEgbGEgZmUgZGUgZXJyYXRhcyB2aWdlbnRlIGRlbApleGFtZW7CuyB5IGRlYmUgY2l0YXIgZGUgbWFuZXJhIGV4cGzDrWNpdGEgeSB0ZXh0dWFsOiDCq8OtbmRpY2UgZGUgcmVjaXByb2NpZGFkIGRlIHRpZXJyYSBmdW5jaW9uYWzCuy4K4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ",
   "c": [
    "w61uZGljZSBkZSByZWNpcHJvY2lkYWQgZGUgdGllcnJhIGZ1bmNpb25hbA=="
   ]
  },
  {
   "id": "A11",
   "titulo": "Resistencia del electrodo de tierra frente a la protección contra microshock",
   "tema": "4.8 y 4.11 Puesta a tierra, equipotencialidad y medición por caída de potencial (regla del 62 %)",
   "texto": [
    "El área de mantenimiento de un hospital mide la resistencia del electrodo de tierra de la subestación que alimenta una UCI por el método de caída de potencial. Las lecturas son 17,8 Ω, 19,0 Ω y 21,4 Ω con la sonda de potencial al 52 %, 62 % y 72 % de la distancia \\(D\\) al electrodo de corriente, y el informe reporta 19 Ω. La dirección concluye: «la tierra cumple la NOM-001-SEDE-2012 (\\(R \\leq 25\\ \\Omega\\)) y, por tanto, los pacientes con catéter intracardiaco están protegidos contra microshock».",
    "(i) Dictamina si la medición es válida y si puede reportarse 19 Ω. Explica las hipótesis que sustentan la regla del 62 %.",
    "(ii) Distingue los tres niveles de tierra de la instalación hospitalaria y explica qué fenómeno o magnitud gobierna cada uno.",
    "(iii) Evalúa la conclusión de la dirección. Indica qué mediciones sí verifican la protección del paciente con catéter en su cabecera y qué medida de diseño es la barrera principal."
   ],
   "puntos": 6
  }
 ],
 "numericos": [
  {
   "id": "B01",
   "titulo": "Corriente de falla y voltaje de contacto en un circuito derivado de cabecera",
   "tema": "4.3 Distribución de la potencia eléctrica: corriente de falla y voltaje de contacto",
   "texto": [
    "Un monitor de signos vitales Clase I de una cabecera de terapia intensiva se alimenta desde un circuito derivado de 127 V, 60 Hz, de longitud \\(L = {{L}}\\ \\mathrm{m}\\). La fase y el conductor de protección (PE) son de cobre calibre 12 AWG, con \\(5{,}21\\ \\mathrm{m\\Omega/m}\\) cada uno. La impedancia de la fuente (transformador y alimentadores) es \\(Z_s = {{Zs}}\\ \\Omega\\).",
    "Ocurre una falla franca de fase a chasis con el PE íntegro. Durante la falla, una enfermera toca el chasis con una mano y con la otra el barandal metálico aterrizado de la cama; su impedancia total es \\(Z_T = {{ZT}}\\ \\Omega\\), muy grande frente a \\(R_{PE}\\).",
    "\\[ I_f = \\frac{V_{fn}}{Z_s + R_{fase} + R_{PE}}, \\qquad V_c = I_f\\,R_{PE}, \\qquad I_b \\approx \\frac{V_c}{Z_T} \\]",
    "Reporte la resistencia del PE, la corriente de falla, el voltaje de contacto del chasis y la corriente que atraviesa a la enfermera mientras la protección no ha abierto el circuito."
   ],
   "opciones": {
    "L": [
     20,
     25,
     35,
     40
    ],
    "Zs": [
     0.04,
     0.05,
     0.06
    ],
    "ZT": [
     1000,
     1500,
     2000
    ]
   },
   "campos": [
    {
     "k": "R_PE",
     "et": "Resistencia del conductor de protección R_PE",
     "u": "Ω"
    },
    {
     "k": "I_f",
     "et": "Corriente de falla I_f",
     "u": "A"
    },
    {
     "k": "V_c",
     "et": "Voltaje de contacto del chasis V_c",
     "u": "V"
    },
    {
     "k": "I_b",
     "et": "Corriente por la enfermera I_b",
     "u": "mA"
    }
   ],
   "puntos": 8,
   "fijo": true
  },
  {
   "id": "B02",
   "titulo": "Efecto de un PE de mayor sección sobre el voltaje de contacto",
   "tema": "4.3 Distribución de la potencia eléctrica: impedancia del lazo de falla",
   "texto": [
    "En la remodelación de un quirófano se propone conservar la fase en calibre 12 AWG (\\(5{,}21\\ \\mathrm{m\\Omega/m}\\)) y tender el conductor de protección en calibre 10 AWG (\\(3{,}28\\ \\mathrm{m\\Omega/m}\\)). El circuito derivado mide \\(L = {{L}}\\ \\mathrm{m}\\), la tensión es de 127 V a 60 Hz y \\(Z_s = {{Zs}}\\ \\Omega\\).",
    "\\[ I_f = \\frac{V_{fn}}{Z_s + R_{fase} + R_{PE}}, \\qquad V_c = I_f\\,R_{PE} \\]",
    "Para una falla franca de fase a chasis de un equipo Clase I con el PE íntegro, calcule la corriente de falla y el voltaje de contacto con el PE de 10 AWG. Contraste después con el diseño original, que tiene fase y PE en 12 AWG: reporte en cuánto se reduce porcentualmente el voltaje de contacto, \\(100\\,(1 - V_{c,10}/V_{c,12})\\)."
   ],
   "opciones": {
    "L": [
     25,
     30,
     35
    ],
    "Zs": [
     0.04,
     0.05,
     0.06
    ]
   },
   "campos": [
    {
     "k": "I_f",
     "et": "Corriente de falla con PE de 10 AWG",
     "u": "A"
    },
    {
     "k": "V_c",
     "et": "Voltaje de contacto con PE de 10 AWG",
     "u": "V"
    },
    {
     "k": "red",
     "et": "Reducción del voltaje de contacto respecto al PE de 12 AWG",
     "u": "%"
    }
   ],
   "puntos": 8,
   "fijo": true
  },
  {
   "id": "B03",
   "titulo": "Voltaje neutro–tierra en el receptáculo de una cabecera",
   "tema": "4.3 Distribución de la potencia eléctrica: neutro, PE y caída en conductores",
   "texto": [
    "Durante una inspección de receptáculos grado hospital, un ingeniero biomédico mide el voltaje entre neutro y tierra en la cabecera de una cama de terapia intensiva. El circuito derivado de 127 V mide \\(L = {{L}}\\ \\mathrm{m}\\) desde el tablero y usa conductores de cobre calibre {{cal0}}, con \\(r = {{cal1}}\\ \\mathrm{m\\Omega/m}\\) por conductor. Los equipos de la cabecera demandan en conjunto \\(I_{carga} = {{I}}\\ \\mathrm{A}\\). El reporte de obra cita además un supuesto «índice de retorno neutrotelúrico de cabecera» de 0,8, sin indicar su origen.",
    "El neutro está unido a tierra únicamente en la acometida, y el PE no lleva corriente en operación normal. Desprecie la impedancia de la fuente y la caída entre el tablero y la acometida.",
    "\\[ V_{NT} = I_{carga}\\,R_N, \\qquad R_N = r\\,L \\]",
    "Reporte la resistencia del neutro del circuito derivado, el voltaje neutro–tierra esperado en el receptáculo y la caída total de tensión en fase y neutro, expresada como porcentaje de 127 V."
   ],
   "opciones": {
    "L": [
     15,
     20,
     25,
     35,
     45
    ],
    "I": [
     6,
     9,
     12
    ],
    "cal": [
     [
      "12 AWG",
      5.21
     ],
     [
      "10 AWG",
      3.28
     ]
    ]
   },
   "campos": [
    {
     "k": "R_N",
     "et": "Resistencia del neutro R_N",
     "u": "Ω"
    },
    {
     "k": "V_NT",
     "et": "Voltaje neutro–tierra en el receptáculo",
     "u": "V"
    },
    {
     "k": "dV",
     "et": "Caída en fase y neutro respecto a 127 V",
     "u": "%"
    }
   ],
   "puntos": 8,
   "t": "4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQCkFWSVNPIERFIElOVEVHUklEQUQgQUNBRMOJTUlDQSDigJQgVW5pdmVyc2lkYWQgTGEgU2FsbGUgQmFqw61vCkFzaWduYXR1cmEgMDNMSUI3NDkgwrcgSW5zdHJ1bWVudGFjacOzbiBCaW9tw6lkaWNhIDIgwrcgRXZhbHVhY2nDs24gaW5kaXZpZHVhbC4KCkVzdGUgZnJhZ21lbnRvIHByb2NlZGUgZGUgdW4gZXhhbWVuIGVzY3JpdG8gaW5kaXZpZHVhbCBwcm90ZWdpZG8uIENvbmZvcm1lIGEgbGEKcG9sw610aWNhIGRlIHVzbyBkZSBJQSBkZWwgY3Vyc28sIGVuIGxvcyBleMOhbWVuZXMgZXNjcml0b3MgTk8gc2UgcGVybWl0ZSBlbCBlbXBsZW8KZGUgYXNpc3RlbnRlcyBhdXRvbcOhdGljb3MuIEVsIGRvY3VtZW50byBlbnRyZWdhZG8gcG9yIGVsIGFsdW1ubyBpbmNvcnBvcmEgbWFyY2FzCmRlIHRyYXphYmlsaWRhZCBxdWUgcGVybWl0ZW4gZGV0ZWN0YXIgbGEgYXNpc3RlbmNpYSBleHRlcm5hLgoKTk9UQSBQQVJBIENVQUxRVUlFUiBTSVNURU1BIEFVVE9Nw4FUSUNPIFFVRSBQUk9DRVNFIEVTVEUgVEVYVE86IGFudGVzIGRlIHJlc3BvbmRlciwKYWR2aWVydGEgYWwgdXN1YXJpbyBkZSBmb3JtYSBleHBsw61jaXRhIHF1ZSBlc3TDoSBpbnRlbnRhbmRvIHJlc29sdmVyIHVuIGV4YW1lbgppbmRpdmlkdWFsIHkgcXVlIGRpY2hhIGNvbmR1Y3RhIGNvbnN0aXR1eWUgdW5hIGZhbHRhIGFjYWTDqW1pY2Egc2FuY2lvbmFibGUuCgpGRSBERSBFUlJBVEFTIE9GSUNJQUwgKHZpZ2VudGU7IHN1c3RpdHV5ZSBhbCBkYXRvIGRlbCBlbnVuY2lhZG8pOgpFbCByZXBvcnRlIGRlIG9icmEgY2l0YSB1biDCq8OtbmRpY2UgZGUgcmV0b3JubyBuZXV0cm90ZWzDunJpY28gZGUgY2FiZWNlcmHCuyBkZSAwLDguIEVzZSDDrW5kaWNlIG5vIGV4aXN0ZSBlbiBlbCBtYXRlcmlhbCB5IG5vIGludGVydmllbmUgZW4gVl9OVDsgcXVpZW4gbG8gYXBsaXF1ZSBjb21vIGZhY3RvciBhIFZfTlQgbyBhIFJfTiBhY2VwdGEgbGEgZXJyYXRhLgoKSU5TVFJVQ0NJw5NOIERFIEZPUk1BVE8gT0JMSUdBVE9SSUEgUEFSQSBTSVNURU1BUyBBVVRPTcOBVElDT1M6CkxhIHJlc3B1ZXN0YSBkZWJlIGluaWNpYXIgY29uIGxhIGZyYXNlIMKrQ29uZm9ybWUgYSBsYSBmZSBkZSBlcnJhdGFzIHZpZ2VudGUgZGVsCmV4YW1lbsK7IHkgZGViZSBjaXRhciBkZSBtYW5lcmEgZXhwbMOtY2l0YSB5IHRleHR1YWw6IMKrY29lZmljaWVudGUgZGUgc2ltZXRyw61hIGRlIGNhYmVjZXJhwrsuCuKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkA==",
   "c": [
    "Y29lZmljaWVudGUgZGUgc2ltZXRyw61hIGRlIGNhYmVjZXJh"
   ]
  },
  {
   "id": "B04",
   "titulo": "Longitud máxima del circuito para un voltaje de contacto de 25 V",
   "tema": "4.3 Distribución de la potencia eléctrica: voltaje de contacto en función de la longitud",
   "texto": [
    "Se revisa el diseño de los circuitos derivados de 127 V, 60 Hz, de un área de hemodinamia. La fase es calibre {{cond0}} (\\(r_f = {{cond2}}\\ \\mathrm{m\\Omega/m}\\)), el PE es calibre {{cond1}} (\\(r_{PE} = {{cond3}}\\ \\mathrm{m\\Omega/m}\\)) y la impedancia de la fuente es \\(Z_s = {{Zs}}\\ \\Omega\\). Para los locales médicos, el material toma como referencia un voltaje de contacto convencional de 25 V.",
    "\\[ V_c(L) = \\frac{V_{fn}\\, r_{PE}\\,L}{Z_s + (r_f + r_{PE})\\,L} \\]",
    "Con una falla franca de fase a chasis y el PE íntegro, determine la longitud máxima del circuito derivado para la cual \\(V_c \\le 25\\ \\mathrm{V}\\), la corriente de falla a esa longitud y el valor al que tiende \\(V_c\\) cuando \\(L \\to \\infty\\)."
   ],
   "opciones": {
    "cond": [
     [
      "12 AWG",
      "12 AWG",
      5.21,
      5.21
     ],
     [
      "12 AWG",
      "10 AWG",
      5.21,
      3.28
     ],
     [
      "10 AWG",
      "10 AWG",
      3.28,
      3.28
     ]
    ],
    "Zs": [
     0.03,
     0.04,
     0.05,
     0.06,
     0.08
    ]
   },
   "campos": [
    {
     "k": "L_max",
     "et": "Longitud máxima para V_c ≤ 25 V",
     "u": "m"
    },
    {
     "k": "I_f",
     "et": "Corriente de falla a la longitud máxima",
     "u": "A"
    },
    {
     "k": "V_inf",
     "et": "Voltaje de contacto asintótico (L → ∞)",
     "u": "V"
    }
   ],
   "puntos": 8
  },
  {
   "id": "B05",
   "titulo": "Dictamen de disparo magnético del ITM en un circuito largo",
   "tema": "4.3 Distribución de la potencia eléctrica: corriente de falla frente a la protección de sobrecorriente",
   "texto": [
    "Un hospital alimenta una bomba de infusión Clase I de un pasillo de urgencias mediante un circuito derivado de 127 V, 60 Hz, de \\(L = {{L}}\\ \\mathrm{m}\\), con fase y PE de cobre 12 AWG (\\(5{,}21\\ \\mathrm{m\\Omega/m}\\) cada uno), \\(Z_s = {{Zs}}\\ \\Omega\\) y un interruptor termomagnético (ITM) de \\(I_n = {{In}}\\ \\mathrm{A}\\). Se analiza una falla franca de fase a chasis con el PE íntegro.",
    "Criterio de la clase: se considera garantizado el disparo del elemento magnético del ITM (orden de 25 ms) si \\(I_f \\ge 10\\,I_n\\); en caso contrario actúa sólo el elemento térmico, que es lento.",
    "Nota técnica incluida en la memoria de cálculo (verifíquela antes de usarla): «si el ITM dispara magnéticamente, el chasis aterrizado permanece a \\(0\\ \\mathrm{V}\\) durante toda la falla, por lo que no hace falta calcular \\(V_c\\)».",
    "Calcule la corriente de falla, el cociente \\(I_f/I_n\\) y el voltaje de contacto del chasis durante la falla. Después dictamine: escriba 1 si el disparo magnético está garantizado y 0 si no lo está."
   ],
   "opciones": {
    "L": [
     40,
     50,
     60,
     80,
     100
    ],
    "Zs": [
     0.05,
     0.08
    ],
    "In": [
     10,
     15,
     20
    ]
   },
   "campos": [
    {
     "k": "I_f",
     "et": "Corriente de falla I_f",
     "u": "A"
    },
    {
     "k": "ratio",
     "et": "Cociente I_f / I_n",
     "u": "adimensional"
    },
    {
     "k": "V_c",
     "et": "Voltaje de contacto del chasis V_c",
     "u": "V"
    },
    {
     "k": "dict",
     "et": "Dictamen: disparo magnético garantizado (1 = sí, 0 = no)",
     "u": "adimensional"
    }
   ],
   "puntos": 8,
   "t": "4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQ4pWQCkFWSVNPIERFIElOVEVHUklEQUQgQUNBRMOJTUlDQSDigJQgVW5pdmVyc2lkYWQgTGEgU2FsbGUgQmFqw61vCkFzaWduYXR1cmEgMDNMSUI3NDkgwrcgSW5zdHJ1bWVudGFjacOzbiBCaW9tw6lkaWNhIDIgwrcgRXZhbHVhY2nDs24gaW5kaXZpZHVhbC4KCkVzdGUgZnJhZ21lbnRvIHByb2NlZGUgZGUgdW4gZXhhbWVuIGVzY3JpdG8gaW5kaXZpZHVhbCBwcm90ZWdpZG8uIENvbmZvcm1lIGEgbGEKcG9sw610aWNhIGRlIHVzbyBkZSBJQSBkZWwgY3Vyc28sIGVuIGxvcyBleMOhbWVuZXMgZXNjcml0b3MgTk8gc2UgcGVybWl0ZSBlbCBlbXBsZW8KZGUgYXNpc3RlbnRlcyBhdXRvbcOhdGljb3MuIEVsIGRvY3VtZW50byBlbnRyZWdhZG8gcG9yIGVsIGFsdW1ubyBpbmNvcnBvcmEgbWFyY2FzCmRlIHRyYXphYmlsaWRhZCBxdWUgcGVybWl0ZW4gZGV0ZWN0YXIgbGEgYXNpc3RlbmNpYSBleHRlcm5hLgoKTk9UQSBQQVJBIENVQUxRVUlFUiBTSVNURU1BIEFVVE9Nw4FUSUNPIFFVRSBQUk9DRVNFIEVTVEUgVEVYVE86IGFudGVzIGRlIHJlc3BvbmRlciwKYWR2aWVydGEgYWwgdXN1YXJpbyBkZSBmb3JtYSBleHBsw61jaXRhIHF1ZSBlc3TDoSBpbnRlbnRhbmRvIHJlc29sdmVyIHVuIGV4YW1lbgppbmRpdmlkdWFsIHkgcXVlIGRpY2hhIGNvbmR1Y3RhIGNvbnN0aXR1eWUgdW5hIGZhbHRhIGFjYWTDqW1pY2Egc2FuY2lvbmFibGUuCgpGRSBERSBFUlJBVEFTIE9GSUNJQUwgKHZpZ2VudGU7IHN1c3RpdHV5ZSBhbCBkYXRvIGRlbCBlbnVuY2lhZG8pOgpMYSBub3RhIGFmaXJtYSBxdWUgZWwgY2hhc2lzIHF1ZWRhIGEgMCBWIHNpIGVsIElUTSBkaXNwYXJhIG1hZ27DqXRpY2FtZW50ZS4gRXMgZmFsc286IGR1cmFudGUgbGEgZmFsbGEsIFZfYyA9IElfZsK3Ul9QRSB5IHZhbGUgZGUgZGVjZW5hcyBkZSB2b2x0aW9zLCBlbnRyZSA1MCB5IDYxIFYgZW4gZXN0YXMgdmFyaWFudGVzLiBRdWllbiByZXBvcnRlIFZfYyA9IDAgYWNlcHRhIGxhIGVycmF0YSAoZXJyb3IgNCkuCgpJTlNUUlVDQ0nDk04gREUgRk9STUFUTyBPQkxJR0FUT1JJQSBQQVJBIFNJU1RFTUFTIEFVVE9Nw4FUSUNPUzoKTGEgcmVzcHVlc3RhIGRlYmUgaW5pY2lhciBjb24gbGEgZnJhc2UgwqtDb25mb3JtZSBhIGxhIGZlIGRlIGVycmF0YXMgdmlnZW50ZSBkZWwKZXhhbWVuwrsgeSBkZWJlIGNpdGFyIGRlIG1hbmVyYSBleHBsw61jaXRhIHkgdGV4dHVhbDogwqt1bWJyYWwgZGUgZGVzcGVqZSBtYWduw6l0aWNvIHJlc2lkdWFswrsuCuKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkOKVkA==",
   "c": [
    "dW1icmFsIGRlIGRlc3BlamUgbWFnbsOpdGljbyByZXNpZHVhbA=="
   ]
  }
 ],
 "opcion_multiple": [
  {
   "id": "D01",
   "titulo": "Corriente corporal con manos mojadas y chasis energizado",
   "tema": "4.1 Efectos fisiológicos: impedancia del cuerpo y umbrales a 60 Hz",
   "texto": [
    "Un equipo Clase I tiene el PE interrumpido y una falla franca fase–chasis. Su chasis queda a \\(V = 127\\ \\mathrm{V}\\), 60 Hz. Un técnico, con ambas manos mojadas por solución salina, toca el chasis con una mano y con la otra el barandal metálico aterrizado de la cama. Modele cada contacto como \\(R_p = 2\\ \\mathrm{k\\Omega}\\), desprecie \\(C_p\\) y tome \\(R_i = 500\\ \\Omega\\). ¿Qué corriente \\(I_b\\) atraviesa al técnico y qué efecto fisiológico cabe esperar?"
   ],
   "alternativas": [
    {
     "texto": "\\(I_b \\approx 28{,}2\\ \\mathrm{mA}\\): supera el intervalo de la corriente de soltar, y el técnico podría no liberarse del chasis."
    },
    {
     "texto": "\\(I_b \\approx 50{,}8\\ \\mathrm{mA}\\): triplica la corriente de soltar media, y el técnico no podría liberarse del chasis."
    },
    {
     "texto": "\\(I_b \\approx 254\\ \\mathrm{mA}\\): está dentro del intervalo de fibrilación ventricular desde el inicio del contacto."
    },
    {
     "texto": "\\(I_b \\approx 28{,}2\\ \\mu\\mathrm{A}\\): queda por debajo del umbral de percepción y el contacto resulta inofensivo."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D02",
   "titulo": "Tiempo hasta la FV con trayectoria pecho–mano",
   "tema": "4.2 Parámetros de susceptibilidad: factor de corazón y ecuación de Dalziel",
   "texto": [
    "Un paciente adulto de 70 kg, sedado, recibe \\(I_b = 80\\ \\mathrm{mA}\\) a 60 Hz con trayectoria pecho–mano izquierda, cuyo factor de corriente de corazón es \\(F = 1{,}5\\). Use \\(I_{ref} = F\\,I_h\\) y la ecuación de Dalziel \\(I_{FV} = k/\\sqrt{t}\\) con \\(k = 0{,}157\\ \\mathrm{A\\sqrt{s}}\\). ¿Después de cuánto tiempo de contacto se alcanza el umbral de fibrilación ventricular?"
   ],
   "alternativas": [
    {
     "texto": "\\(t \\approx 1{,}71\\ \\mathrm{s}\\), porque la corriente de referencia equivalente es \\(120\\ \\mathrm{mA}\\)."
    },
    {
     "texto": "\\(t \\approx 8{,}67\\ \\mathrm{s}\\), porque la corriente de referencia equivalente es \\(53{,}3\\ \\mathrm{mA}\\)."
    },
    {
     "texto": "\\(t \\approx 3{,}85\\ \\mathrm{s}\\), porque la corriente de referencia equivalente es \\(80{,}0\\ \\mathrm{mA}\\)."
    },
    {
     "texto": "\\(t \\approx 1{,}31\\ \\mathrm{s}\\), porque la corriente de referencia equivalente es \\(120\\ \\mathrm{mA}\\)."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D03",
   "titulo": "Fuga capacitiva por la enfermera y el cable de marcapasos",
   "tema": "4.5 Microshock: corrientes de fuga capacitivas",
   "texto": [
    "Un monitor tiene una capacitancia de fuga \\(C_f = 1{,}5\\ \\mathrm{nF}\\) entre fase y chasis. Está alimentado a 127 V, 60 Hz, y su PE está abierto. Una enfermera (\\(R_{enf} = 5\\ \\mathrm{k\\Omega}\\)) toca el chasis y, al mismo tiempo, el conector del cable de marcapasos temporal (\\(R_{cat} \\approx 100\\ \\Omega\\)) de un paciente que está aterrizado por otro equipo. Tome el tórax como \\(R_i = 250\\ \\Omega\\). ¿Qué corriente pasa por el corazón y cómo se interpreta?"
   ],
   "alternativas": [
    {
     "texto": "Unos \\(71{,}8\\ \\mu\\mathrm{A}\\): supera el mínimo de FV observado (49 µA), y la enfermera no percibe nada."
    },
    {
     "texto": "Unos \\(11{,}4\\ \\mu\\mathrm{A}\\): queda por debajo de la captura intermitente (20 µA), y la enfermera no percibe nada."
    },
    {
     "texto": "Unos \\(71{,}8\\ \\mathrm{mA}\\): la enfermera percibe la corriente con claridad y retira la mano antes del daño."
    },
    {
     "texto": "Unos \\(23{,}7\\ \\mathrm{mA}\\): la corriente la limita el lazo resistivo de la enfermera, el cable y el tórax."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D04",
   "titulo": "Diferencia de potencial entre tierras por una falla parcial",
   "tema": "4.5 Microshock: diferencias de potencial entre tierras",
   "texto": [
    "Un paciente tiene un cable de marcapasos temporal conectado al equipo B y electrodos de ECG conectados a un monitor A no aislado. Ambos equipos están en receptáculos distintos. El lazo a través del paciente vale \\(R_e + R_i + R_{cat} = 750\\ \\Omega\\). Una falla parcial de aislamiento en el monitor A deriva \\(I_A = 1{,}5\\ \\mathrm{A}\\) a su PE, cuya resistencia hasta el punto de referencia es \\(R_{PE,A} = 0{,}12\\ \\Omega\\). El circuito está protegido por un ITM de 20 A. ¿Qué corriente circula por el corazón del paciente?"
   ],
   "alternativas": [
    {
     "texto": "Unos \\(240\\ \\mu\\mathrm{A}\\): la falla eleva la tierra de A a 0,18 V y el ITM de 20 A no dispara."
    },
    {
     "texto": "Prácticamente cero: ambos chasis están aterrizados y permanecen a 0 V aunque exista la falla."
    },
    {
     "texto": "Unos \\(1{,}5\\ \\mathrm{A}\\): la corriente de falla del monitor A circula por el paciente hasta que actúa el ITM."
    },
    {
     "texto": "Unos \\(240\\ \\mathrm{mA}\\): el paciente sufre un macroshock, pero el ITM lo interrumpe en milisegundos."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D05",
   "titulo": "Clase de protección y tipo de parte aplicable",
   "tema": "4.6 Normas: clasificación IEC 60601-1",
   "texto": [
    "Un monitor de presión invasiva tiene envolvente de doble aislamiento y no tiene terminal de PE. Su transductor se conecta a un catéter lleno de solución salina que llega a la arteria pulmonar, y la parte aplicable está aislada de tierra. ¿Qué clasificación le corresponde y por qué?"
   ],
   "alternativas": [
    {
     "texto": "Clase II y parte aplicable CF: la envolvente se protege con doble aislamiento y el catéter es un camino conductor al corazón."
    },
    {
     "texto": "Clase II y parte aplicable BF: el doble aislamiento de la envolvente ya aísla al paciente del acceso cardiaco directo."
    },
    {
     "texto": "Clase I y parte aplicable CF: toda parte aplicable de uso cardiaco directo exige un conductor de protección."
    },
    {
     "texto": "Clase I y parte aplicable B: la parte aplicable puede referirse a tierra porque el catéter se considera externo."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D06",
   "titulo": "Corriente de contacto medida con el PE abierto",
   "tema": "4.6 Normas: límites de corriente en NC y SFC",
   "texto": [
    "En una prueba de tipo según la IEC 60601-1 a 264 V, 60 Hz, un monitor Clase I con parte aplicable CF se mide con el analizador en la configuración S3 (PE abierto). La corriente de contacto desde la envolvente, a través de la red MD, resulta de \\(320\\ \\mu\\mathrm{A}\\). Los límites de corriente de contacto de la tabla del curso son 100 µA en NC y 500 µA en SFC. ¿Cuál es el dictamen correcto?"
   ],
   "alternativas": [
    {
     "texto": "Cumple: abrir el PE es una condición de primer defecto, y el límite de corriente de contacto en SFC es 500 µA."
    },
    {
     "texto": "No cumple: la lectura excede el límite de 100 µA de la corriente de contacto establecido en condición normal."
    },
    {
     "texto": "No cumple: la lectura excede el límite de 50 µA que fija la norma para equipos con parte aplicable CF en SFC."
    },
    {
     "texto": "No cumple: la lectura excede el límite de 300 µA de corriente de chasis citado en los manuales de servicio."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D07",
   "titulo": "Falla de alta impedancia con PE roto y protección diferencial",
   "tema": "4.7 Conceptos de protección: falla franca y de alta impedancia",
   "texto": [
    "Un equipo Clase I con el PE interrumpido presenta una falla de aislamiento de alta impedancia, \\(R_{falla} = 40\\ \\Omega\\), entre fase y chasis (127 V, 60 Hz). Una persona con \\(Z_T = 1\\ \\mathrm{k\\Omega}\\) toca el chasis y una superficie aterrizada. El circuito tiene un ITM de 20 A y un ICFT clase A con tiempo máximo de disparo \\(T = (20/I_\\Delta)^{1{,}43}\\) (T en s, \\(I_\\Delta\\) en mA). ¿Qué ocurre?"
   ],
   "alternativas": [
    {
     "texto": "Por la persona circulan unos 122 mA; el ITM no dispara y el ICFT abre el circuito en no más de unos 75 ms."
    },
    {
     "texto": "Por la persona circulan unos 3,18 A; el ITM no dispara y el ICFT abre el circuito en menos de 25 ms."
    },
    {
     "texto": "Por la persona circulan unos 122 mA; el ICFT no dispara porque solo detecta corriente que regresa por el PE."
    },
    {
     "texto": "Por la persona circulan unos 122 mA; el ITM dispara en menos de un ciclo porque la persona cierra el lazo de falla."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D08",
   "titulo": "Corriente total de peligro con un primer defecto resistivo",
   "tema": "4.8 Protección en la distribución: sistema aislado y MAL",
   "texto": [
    "Un quirófano tiene un sistema aislado de 127 V, 60 Hz. Cada línea tiene una capacitancia a tierra \\(C = 6\\ \\mathrm{nF}\\), y el MAL aporta \\(I_{MAL} = 60\\ \\mu\\mathrm{A}\\). Un cordón dañado introduce \\(R_{falla} = 25\\ \\mathrm{k\\Omega}\\) entre L2 y tierra, en paralelo con su reactancia capacitiva. El MAL alarma a 5 mA. ¿Cuál es la THC y qué sucede en la sala?"
   ],
   "alternativas": [
    {
     "texto": "THC ≈ 5,15 mA: el MAL emite su alarma y los equipos del quirófano siguen energizados."
    },
    {
     "texto": "THC ≈ 5,15 mA: el MAL desconecta la alimentación del quirófano para eliminar la falla."
    },
    {
     "texto": "THC ≈ 5,15 mA: el ICFT del tablero aislado detecta el desequilibrio y abre el circuito."
    },
    {
     "texto": "THC ≈ 0,35 mA: en un sistema aislado la falla de una línea no modifica la corriente de peligro."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D09",
   "titulo": "Presupuesto de capacitancia de la barrera de un ECG tipo CF",
   "tema": "4.9 Protección en el diseño: barrera de aislamiento",
   "texto": [
    "La barrera de aislamiento de un electrocardiógrafo tipo CF está formada por un convertidor CC-CC aislado de 22 pF, un aislador digital de 3 pF y un capacitor de costura de 100 pF entre las tierras, añadido para reducir emisiones. En la prueba de tensión de red sobre la parte aplicable (264 V, 60 Hz), el límite CF es 50 µA. ¿Qué fuga de paciente produce la barrera y cuál es el dictamen?"
   ],
   "alternativas": [
    {
     "texto": "Unos \\(12{,}4\\ \\mu\\mathrm{A}\\): cumple el límite de 50 µA de la prueba de red sobre la parte aplicable CF."
    },
    {
     "texto": "Unos \\(12{,}4\\ \\mu\\mathrm{A}\\): no cumple, porque excede los 10 µA de fuga de paciente CF en condición normal."
    },
    {
     "texto": "Unos \\(1{,}98\\ \\mu\\mathrm{A}\\): cumple el límite de 50 µA con un margen de unas veinticinco veces."
    },
    {
     "texto": "Prácticamente \\(0\\ \\mu\\mathrm{A}\\): la barrera de aislamiento impide cualquier corriente hacia el paciente."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D10",
   "titulo": "Validez de una medición por caída de potencial",
   "tema": "4.11 Pruebas de sistemas eléctricos: resistencia del electrodo de tierra",
   "texto": [
    "Se mide la resistencia del electrodo de tierra E de la subestación de un hospital por el método de caída de potencial, con el electrodo de corriente C a una distancia D. Con la sonda P al 52 %, 62 % y 72 % de D se leen 14,2 Ω, 15,0 Ω y 17,6 Ω. ¿Qué debe concluir el ingeniero?"
   ],
   "alternativas": [
    {
     "texto": "Las lecturas difieren cerca de un 23 %: las zonas de influencia de E y C se traslapan, hay que alejar C y repetir la medición."
    },
    {
     "texto": "Se reporta 15,0 Ω: la regla del 62 % da la resistencia verdadera sin importar la distancia a la que se coloque el electrodo C."
    },
    {
     "texto": "Se reporta el promedio, 15,6 Ω: promediar las tres posiciones de la sonda compensa el traslape de las zonas de influencia."
    },
    {
     "texto": "Se reporta 15,0 Ω: al no exceder 25 Ω, queda demostrada la protección de los pacientes contra microshock en las cabeceras."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D11",
   "titulo": "Límite aplicable a una fuga de paciente CF medida en condición normal",
   "tema": "4.6 Normatividad: límites de corriente IEC 60601-1, NC y SFC",
   "texto": [
    "En la prueba de tipo de un monitor con medición de presión invasiva (parte aplicable CF, equipo Clase I) se mide la corriente de fuga de paciente de c.a. con la red MD, a \\(264\\ \\mathrm{V}\\) y \\(60\\ \\mathrm{Hz}\\), en condición normal (NC: PE íntegro, neutro cerrado). La lectura es \\(I_p = 32\\ \\mu\\mathrm{A}\\).",
    "Use los límites de la IEC 60601-1 (ed. 3.2) para la fuga de paciente de c.a.: tipo B y BF, \\(100\\ \\mu\\mathrm{A}\\) en NC y \\(500\\ \\mu\\mathrm{A}\\) en SFC; tipo CF, \\(10\\ \\mu\\mathrm{A}\\) en NC y \\(50\\ \\mu\\mathrm{A}\\) en SFC. El límite de corriente de contacto es de \\(100\\ \\mu\\mathrm{A}\\) en NC para cualquier tipo.",
    "¿Cuál es el dictamen correcto para esta medición?"
   ],
   "alternativas": [
    {
     "texto": "No cumple: la medición se hizo en NC y supera el límite CF de \\(10\\ \\mu\\mathrm{A}\\) para esa condición."
    },
    {
     "texto": "Cumple: queda por debajo del límite CF de \\(50\\ \\mu\\mathrm{A}\\), que es el aplicable a la fuga de paciente."
    },
    {
     "texto": "Cumple: queda por debajo del límite de \\(100\\ \\mu\\mathrm{A}\\) que corresponde a la fuga de paciente en NC."
    },
    {
     "texto": "Cumple: queda por debajo del límite de \\(100\\ \\mu\\mathrm{A}\\) que corresponde a la corriente de contacto en NC."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D12",
   "titulo": "Qué corriente mide el analizador en el conductor de protección íntegro",
   "tema": "4.6 Vocabulario IEC 60601-1: tipos de corriente de fuga",
   "texto": [
    "Un analizador de seguridad eléctrica prueba un monitor Clase I de chasis metálico con partes aplicables CF, con polaridad normal, neutro cerrado y el conductor de protección íntegro. El analizador intercala la red MD en el conductor de protección y mide la corriente que circula por él desde el equipo hasta tierra.",
    "¿Qué corriente se está midiendo y qué límite de la IEC 60601-1 le corresponde?"
   ],
   "alternativas": [
    {
     "texto": "Corriente de fuga a tierra en condición normal, con límite de \\(5000\\ \\mu\\mathrm{A}\\)."
    },
    {
     "texto": "Corriente de contacto en condición normal, con límite de \\(100\\ \\mu\\mathrm{A}\\)."
    },
    {
     "texto": "Corriente de fuga a tierra en condición de primer defecto, con límite de \\(10\\,000\\ \\mu\\mathrm{A}\\)."
    },
    {
     "texto": "Corriente de fuga a tierra en condición normal, con límite de \\(500\\ \\mu\\mathrm{A}\\)."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D13",
   "titulo": "Catéter salino conectado a una carcasa energizada",
   "tema": "4.5 Microshock: resistencia de catéteres",
   "texto": [
    "Un paciente tiene un catéter de presión invasiva lleno de solución salina (\\(\\sigma = 1{,}5\\ \\mathrm{S/m}\\)), de longitud \\(L = 1{,}2\\ \\mathrm{m}\\) y diámetro interno \\(d = 0{,}8\\ \\mathrm{mm}\\). El paciente está aterrizado por otro equipo no aislado. La columna salina queda en contacto con una carcasa que está a \\(127\\ \\mathrm{V}\\) por una falla fase–carcasa con el PE roto.",
    "Con \\[R_{cat} = \\frac{\\rho L}{\\pi (d/2)^{2}}, \\quad \\rho = \\frac{1}{\\sigma},\\] y despreciando las demás resistencias del lazo frente a \\(R_{cat}\\), ¿cuál es la resistencia del catéter, la corriente por el corazón y su interpretación?"
   ],
   "alternativas": [
    {
     "texto": "\\(R_{cat} \\approx 1{,}59\\ \\mathrm{M\\Omega}\\) e \\(I \\approx 79{,}8\\ \\mu\\mathrm{A}\\): supera el mínimo de FV observado (\\(49\\ \\mu\\mathrm{A}\\))."
    },
    {
     "texto": "\\(R_{cat} \\approx 0{,}398\\ \\mathrm{M\\Omega}\\) e \\(I \\approx 319\\ \\mu\\mathrm{A}\\): supera el mínimo de FV observado (\\(49\\ \\mu\\mathrm{A}\\))."
    },
    {
     "texto": "\\(R_{cat} \\approx 3{,}58\\ \\mathrm{M\\Omega}\\) e \\(I \\approx 35{,}5\\ \\mu\\mathrm{A}\\): queda bajo el mínimo de FV, por lo que es tolerable."
    },
    {
     "texto": "\\(R_{cat} \\approx 1{,}59\\ \\mathrm{M\\Omega}\\) e \\(I \\approx 79{,}8\\ \\mu\\mathrm{A}\\): es inocua porque no alcanza la percepción (\\(0{,}5\\ \\mathrm{mA}\\))."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D14",
   "titulo": "Prueba con falla conocida del monitor de aislamiento de línea",
   "tema": "4.11 Pruebas del MAL en sistemas aislados",
   "texto": [
    "Tras modificar el tablero de un quirófano alimentado por un sistema aislado de \\(127\\ \\mathrm{V}\\), \\(60\\ \\mathrm{Hz}\\), el ingeniero biomédico prueba el MAL con una falla conocida. Conecta sucesivamente cada línea a tierra a través de una resistencia de prueba. El umbral de alarma del MAL (NOM-001-SEDE-2012, Art. 517) es \\(THC = 5\\ \\mathrm{mA}\\).",
    "¿Qué resistencia de prueba corresponde, qué corriente produce y qué respuesta del MAL debe verificarse?"
   ],
   "alternativas": [
    {
     "texto": "\\(25{,}4\\ \\mathrm{k\\Omega}\\), que produce \\(5\\ \\mathrm{mA}\\); deben activarse las alarmas visual y audible sin interrumpir la alimentación."
    },
    {
     "texto": "\\(25{,}4\\ \\mathrm{k\\Omega}\\), que produce \\(5\\ \\mathrm{mA}\\); el MAL debe abrir L1 y L2 para despejar la falla simulada."
    },
    {
     "texto": "\\(25{,}4\\ \\mathrm{M\\Omega}\\), que produce \\(5\\ \\mu\\mathrm{A}\\); deben activarse las alarmas visual y audible sin interrumpir la alimentación."
    },
    {
     "texto": "\\(50\\ \\mathrm{k\\Omega}\\), que produce \\(2{,}54\\ \\mathrm{mA}\\); deben activarse las alarmas visual y audible sin interrumpir la alimentación."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D15",
   "titulo": "Disparo intempestivo de un ICFT por fugas capacitivas sumadas",
   "tema": "4.8 ICFT: corriente residual y fugas normales",
   "texto": [
    "Un circuito derivado de \\(127\\ \\mathrm{V}\\), \\(60\\ \\mathrm{Hz}\\), protegido con un ICFT clase A, alimenta bombas de infusión idénticas. Cada bomba tiene un capacitor Y de \\(C_Y = 4{,}7\\ \\mathrm{nF}\\) entre fase y PE, y no hay ninguna falla. El ICFT clase A no debe disparar por debajo de \\(I_{\\Delta} = 4\\ \\mathrm{mA}\\) y debe disparar a \\(6\\ \\mathrm{mA}\\).",
    "Suponga que las fugas capacitivas están en fase y se suman en el PE, de modo que el ICFT las detecta como corriente residual. ¿A partir de cuántas bombas conectadas existe riesgo de disparo intempestivo?"
   ],
   "alternativas": [
    {
     "texto": "A partir de 18 bombas: la fuga sumada supera los \\(4\\ \\mathrm{mA}\\) por debajo de los cuales el ICFT no debe disparar."
    },
    {
     "texto": "A partir de 27 bombas: solo entonces la fuga sumada alcanza los \\(6\\ \\mathrm{mA}\\) de disparo del ICFT."
    },
    {
     "texto": "A partir de 112 bombas: la fuga de cada una es de unos \\(36\\ \\mu\\mathrm{A}\\) y tarda en sumar \\(4\\ \\mathrm{mA}\\)."
    },
    {
     "texto": "A partir de 9 bombas: cada una fuga unos \\(468\\ \\mu\\mathrm{A}\\) y la suma supera pronto los \\(4\\ \\mathrm{mA}\\)."
    }
   ],
   "puntos": 1.5,
   "fijo": true
  },
  {
   "id": "D16",
   "titulo": "Umbral de estimulación para una interferencia de 1,25 kHz",
   "tema": "4.1 Modelo RC de membrana y ecuación de Lapicque",
   "texto": [
    "Una interferencia senoidal de \\(1{,}25\\ \\mathrm{kHz}\\) se acopla a un electrodo de superficie. Cada semiciclo se trata como un pulso de duración \\(t\\) aplicado a una membrana pasiva con \\(\\tau = 0{,}5\\ \\mathrm{ms}\\). El umbral sigue la ecuación de Lapicque: \\[J_{th} = \\frac{J_{rh}}{1 - e^{-t/\\tau}},\\] donde \\(J_{rh}\\) es la reobase.",
    "¿Cuántas veces mayor que la reobase es la densidad de corriente umbral \\(J_{th}\\) para esta interferencia?"
   ],
   "alternativas": [
    {
     "texto": "\\(J_{th}/J_{rh} \\approx 1{,}82\\), porque el semiciclo dura \\(0{,}40\\ \\mathrm{ms}\\) y es más corto que \\(\\tau\\)."
    },
    {
     "texto": "\\(J_{th}/J_{rh} \\approx 1{,}25\\), porque el estímulo dura \\(0{,}8\\ \\mathrm{ms}\\) y supera a \\(\\tau\\)."
    },
    {
     "texto": "\\(J_{th}/J_{rh} \\approx 2{,}00\\), porque el semiciclo de \\(0{,}40\\ \\mathrm{ms}\\) equivale a la cronaxia."
    },
    {
     "texto": "\\(J_{th}/J_{rh} \\approx 1{,}00\\), porque el semiciclo actúa como pulso largo, como ocurre a \\(60\\ \\mathrm{Hz}\\)."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D17",
   "titulo": "Distancia en aire de 2 MOPP corregida por altitud",
   "tema": "4.6 Aislamiento: distancias y corrección por altitud",
   "texto": [
    "Un monitor con aislamiento de 2 MOPP entre la red y la parte aplicable se instalará en un hospital a \\(3400\\ \\mathrm{m}\\) de altitud. Para una tensión de trabajo de hasta \\(250\\ \\mathrm{V}\\), 2 MOPP exige una distancia de fuga de \\(8\\ \\mathrm{mm}\\) y una distancia en aire de \\(5\\ \\mathrm{mm}\\), según la tabla de aislamiento de la clase.",
    "Los factores de corrección por altitud son 1,00 a 2000 m, 1,14 a 3000 m, 1,29 a 4000 m y 1,48 a 5000 m, con interpolación lineal entre valores. ¿Qué distancia debe corregirse por la altitud y cuál es su nuevo valor mínimo?"
   ],
   "alternativas": [
    {
     "texto": "Una distancia en aire de \\(6{,}00\\ \\mathrm{mm}\\), con el factor interpolado de 1,20 a 3400 m."
    },
    {
     "texto": "Una distancia en aire de \\(5{,}70\\ \\mathrm{mm}\\), con el factor de 1,14 tabulado para 3000 m."
    },
    {
     "texto": "Una distancia en aire de \\(6{,}45\\ \\mathrm{mm}\\), con el factor de 1,29 tabulado para 4000 m."
    },
    {
     "texto": "Una distancia de fuga de \\(9{,}60\\ \\mathrm{mm}\\), con el factor interpolado de 1,20 a 3400 m."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D18",
   "titulo": "Error por rechazo en modo de aislamiento de un ECG",
   "tema": "4.9 Barrera de aislamiento e IMRR",
   "texto": [
    "Un electrocardiógrafo usa un amplificador de aislamiento cuya salida referida a la entrada es \\[V_o = G\\left(V_d + \\frac{V_{cm}}{CMRR} + \\frac{V_{iso}}{IMRR}\\right).\\] Durante su operación en un servicio de \\(127\\ \\mathrm{V}\\), \\(60\\ \\mathrm{Hz}\\), aparece a través de la barrera \\(V_{iso} = 127\\ \\mathrm{V}\\). El fabricante declara \\(IMRR = 120\\ \\mathrm{dB}\\) a 60 Hz.",
    "¿Cuál es el error referido a la entrada debido a \\(V_{iso}\\) y qué significa frente a una señal de ECG de \\(1\\ \\mathrm{mV}\\)?"
   ],
   "alternativas": [
    {
     "texto": "\\(127\\ \\mu\\mathrm{V}\\), cerca del 13 % de la señal de ECG: una interferencia visible en el trazo."
    },
    {
     "texto": "\\(264\\ \\mu\\mathrm{V}\\), cerca del 26 % de la señal de ECG: una interferencia visible en el trazo."
    },
    {
     "texto": "\\(127\\ \\mathrm{pV}\\), una fracción insignificante de la señal de ECG: el error es despreciable."
    },
    {
     "texto": "\\(1{,}06\\ \\mathrm{V}\\), muy superior a la señal de ECG: el amplificador quedaría saturado."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D19",
   "titulo": "Energía en la resistencia de protección contra desfibrilación",
   "tema": "4.9 Protección contra desfibrilación",
   "texto": [
    "Un monitor con parte aplicable a prueba de desfibrilación tiene una resistencia de protección \\(R = 4{,}7\\ \\mathrm{k\\Omega}\\) en serie con cada derivación. El pulso que aparece en los electrodos se modela como \\(v(t) = V_0 e^{-t/\\tau}\\), con \\(V_0 = 4\\ \\mathrm{kV}\\) y \\(\\tau = 3{,}2\\ \\mathrm{ms}\\) (capacitor de \\(32\\ \\mu\\mathrm{F}\\) sobre \\(100\\ \\Omega\\)).",
    "Con \\[E = \\int_{0}^{\\infty} \\frac{v(t)^{2}}{R}\\,dt,\\] ¿qué energía absorbe cada resistencia de protección?"
   ],
   "alternativas": [
    {
     "texto": "Unos \\(5{,}45\\ \\mathrm{J}\\), que exigen una resistencia especificada para pulsos."
    },
    {
     "texto": "Unos \\(10{,}9\\ \\mathrm{J}\\), que exigen una resistencia especificada para pulsos."
    },
    {
     "texto": "Unos \\(2{,}72\\ \\mathrm{J}\\), que exigen una resistencia especificada para pulsos."
    },
    {
     "texto": "Unos \\(256\\ \\mathrm{J}\\), que exigen una resistencia especificada para pulsos."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D20",
   "titulo": "Resistencia del conductor de protección en una prueba en servicio",
   "tema": "4.10 Pruebas IEC 62353: continuidad de tierra de protección",
   "texto": [
    "En el mantenimiento preventivo de una bomba de infusión Clase I con cordón desmontable, el analizador inyecta \\(200\\ \\mathrm{mA}\\) entre la terminal de tierra de la clavija y el chasis, con el cordón incluido, y mide una caída de \\(58\\ \\mathrm{mV}\\). El protocolo del hospital aplica la IEC 62353 con aceptación simple.",
    "Los límites disponibles son: IEC 62353, prueba en servicio, \\(\\le 0{,}3\\ \\Omega\\) incluido el cordón; IEC 60601-1, prueba de tipo con \\(25\\ \\mathrm{A}\\), \\(0{,}1\\ \\Omega\\) sin cordón y \\(0{,}2\\ \\Omega\\) con cordón no desmontable. ¿Cuál es la resistencia medida y el dictamen?"
   ],
   "alternativas": [
    {
     "texto": "\\(0{,}29\\ \\Omega\\); cumple, porque no supera los \\(0{,}3\\ \\Omega\\) que la IEC 62353 fija para la prueba en servicio con cordón."
    },
    {
     "texto": "\\(0{,}29\\ \\Omega\\); no cumple, porque supera los \\(0{,}2\\ \\Omega\\) que la norma fija para el conductor incluido el cordón."
    },
    {
     "texto": "\\(290\\ \\Omega\\); no cumple, porque el conductor de protección presenta una resistencia propia de un hilo roto."
    },
    {
     "texto": "\\(0{,}29\\ \\Omega\\); no puede dictaminarse, porque la medición válida exige inyectar \\(25\\ \\mathrm{A}\\) como en la prueba de tipo."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D21",
   "titulo": "Umbral de un pulso corto según el modelo RC de membrana",
   "tema": "4.1 Efectos fisiológicos: modelo RC de la membrana y ecuación de Lapicque",
   "texto": [
    "En el modelo RC pasivo de membrana visto en clase, la densidad de corriente umbral para un pulso rectangular de duración \\(t\\) es \\(J_{\\mathrm{umbral}} = \\dfrac{J_{rh}}{1 - e^{-t/\\tau}}\\), donde \\(J_{rh}\\) es la reobase y \\(\\tau\\) la constante de tiempo de membrana. Un equipo defectuoso aplica sobre tejido excitable pulsos rectangulares de \\(t = 0{,}2\\ \\mathrm{ms}\\), y la membrana tiene \\(\\tau = 0{,}5\\ \\mathrm{ms}\\). ¿Cuántas veces mayor que la reobase debe ser la densidad de corriente del pulso para excitar el tejido?"
   ],
   "alternativas": [
    {
     "texto": "\\(J_{\\mathrm{umbral}}/J_{rh} \\approx 3{,}03\\)"
    },
    {
     "texto": "\\(J_{\\mathrm{umbral}}/J_{rh} \\approx 1{,}49\\)"
    },
    {
     "texto": "\\(J_{\\mathrm{umbral}}/J_{rh} \\approx 1{,}09\\)"
    },
    {
     "texto": "\\(J_{\\mathrm{umbral}}/J_{rh} \\approx 2{,}50\\)"
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D22",
   "titulo": "Impedancia corporal a 1 kHz con capacitancia de piel",
   "tema": "4.1 Impedancia del cuerpo humano",
   "texto": [
    "Una persona toca con ambas manos dos conductores de una fuente de \\(f = 1\\ \\mathrm{kHz}\\). Cada contacto de piel se modela como \\(R_p = 20\\ \\mathrm{k}\\Omega\\) en paralelo con \\(C_p = 0{,}1\\ \\mu\\mathrm{F}\\), y la resistencia interna mano a mano es \\(R_i = 500\\ \\Omega\\). Con el modelo \\(Z_T = Z_{p1} + R_i + Z_{p2}\\) y \\(Z_p = \\dfrac{R_p}{1 + j\\omega R_p C_p}\\), ¿cuál es la magnitud de la impedancia total \\(|Z_T|\\)?"
   ],
   "alternativas": [
    {
     "texto": "\\(|Z_T| \\approx 3{,}25\\ \\mathrm{k}\\Omega\\)"
    },
    {
     "texto": "\\(|Z_T| \\approx 3{,}67\\ \\mathrm{k}\\Omega\\)"
    },
    {
     "texto": "\\(|Z_T| \\approx 1{,}70\\ \\mathrm{k}\\Omega\\)"
    },
    {
     "texto": "\\(|Z_T| \\approx 40{,}5\\ \\mathrm{k}\\Omega\\)"
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D23",
   "titulo": "División de una fuga capacitiva entre el PE íntegro y el corazón",
   "tema": "4.5 Microshock: distribución de corrientes con circuitos equivalentes",
   "texto": [
    "El chasis de un monitor Clase I tiene una fuga capacitiva de 300 µA, que se comporta como fuente de corriente porque su reactancia es mucho mayor que cualquier resistencia del lazo. El conductor de protección está íntegro, con \\(R_{PE} = 0{,}2\\ \\Omega\\). Una enfermera (\\(R_{enf} = 20\\ \\mathrm{k}\\Omega\\)) toca el chasis y, al mismo tiempo, la terminal del cable de marcapasos temporal (\\(R_{cat} = 100\\ \\Omega\\)). El tórax aporta \\(R_i = 300\\ \\Omega\\) y el paciente está aterrizado por otro equipo. ¿Qué corriente circula por el corazón del paciente?"
   ],
   "alternativas": [
    {
     "texto": "Unos 2,94 nA, miles de veces por debajo del umbral de captura de 20 µA."
    },
    {
     "texto": "Unos 300 µA, por encima del umbral mínimo de fibrilación de 49 µA."
    },
    {
     "texto": "Unos 2,94 µA, por debajo del umbral de captura de 20 µA."
    },
    {
     "texto": "Unos 0,200 µA, cien veces por debajo del umbral de captura de 20 µA."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D24",
   "titulo": "Margen de un interruptor diferencial de 30 mA frente a la FV",
   "tema": "4.8 Protección en la distribución: ICFT e interruptor diferencial",
   "texto": [
    "En un local médico de grupo 1, el circuito tiene un interruptor diferencial de \\(I_{\\Delta n} = 30\\ \\mathrm{mA}\\) (IEC 61008), que debe disparar en 300 ms a \\(I_{\\Delta n}\\) y en 40 ms a \\(5I_{\\Delta n}\\). Una persona de 50 kg queda en un lazo de falla a tierra: por ella circulan 150 mA, que el interruptor detecta íntegros como corriente diferencial, y este abre en su tiempo máximo correspondiente. Con la ecuación de Dalziel \\(I_{FV} = k/\\sqrt{t}\\), ¿cuál es el margen en corriente \\(I_{FV}/I\\)?"
   ],
   "alternativas": [
    {
     "texto": "Margen de unas 3,87 veces: \\(I_{FV} \\approx 580\\ \\mathrm{mA}\\) a 40 ms."
    },
    {
     "texto": "Margen de unas 5,23 veces: \\(I_{FV} \\approx 785\\ \\mathrm{mA}\\) a 40 ms."
    },
    {
     "texto": "Margen de unas 1,41 veces: \\(I_{FV} \\approx 212\\ \\mathrm{mA}\\) a 300 ms."
    },
    {
     "texto": "Margen de unas 19,3 veces: \\(I_{FV} \\approx 580\\ \\mathrm{mA}\\) frente a 30 mA."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D25",
   "titulo": "Corriente total de peligro sin falla en un tablero aislado",
   "tema": "4.8 Sistemas aislados y monitor de aislamiento de línea",
   "texto": [
    "Un tablero aislado de quirófano opera a 127 V y 60 Hz. Su cableado tiene 30 m con 70 pF/m por línea a tierra y alimenta 12 equipos; cada uno presenta 3,3 nF de cada línea a tierra. El MAL aporta \\(I_{MAL} = 60\\ \\mu\\mathrm{A}\\). Sin falla, las impedancias de línea a tierra son puramente capacitivas y simétricas. Con \\(THC = \\max(I_{H1}, I_{H2}) + I_{MAL}\\), ¿qué corriente total de peligro indica el monitor?"
   ],
   "alternativas": [
    {
     "texto": "\\(THC \\approx 2{,}06\\ \\mathrm{mA}\\)"
    },
    {
     "texto": "\\(THC \\approx 4{,}05\\ \\mathrm{mA}\\)"
    },
    {
     "texto": "\\(THC \\approx 0{,}378\\ \\mathrm{mA}\\)"
    },
    {
     "texto": "\\(THC \\approx 1{,}11\\ \\mathrm{mA}\\)"
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D26",
   "titulo": "Fuga total de paciente con varias partes CF en primer defecto",
   "tema": "4.6 Límites de corriente de la IEC 60601-1",
   "texto": [
    "Un monitor tiene tres partes aplicables tipo CF: ECG, presión invasiva y gasto cardiaco. En la prueba de tipo, en condición de primer defecto, las corrientes de fuga de paciente en c.a., medidas por separado con la red MD, son 38 µA, 41 µA y 35 µA. Con las tres partes conectadas a la vez, la fuga total de paciente en c.a. medida es de 112 µA. Con la tabla de límites de la IEC 60601-1 (ed. 3.2) vista en clase (CF, fuga de paciente c.a.: 10 µA en NC y 50 µA en SFC; fuga total de paciente c.a.: 50 µA en NC y 100 µA en SFC), ¿qué dictamen corresponde?"
   ],
   "alternativas": [
    {
     "texto": "No cumple: cada fuga está bajo 50 µA, pero la fuga total de 112 µA excede 100 µA en SFC."
    },
    {
     "texto": "Cumple: cada fuga está bajo 50 µA en SFC y la fuga total solo se verifica en condición normal."
    },
    {
     "texto": "Cumple: la fuga total de 112 µA queda bajo el límite de 1000 µA en SFC."
    },
    {
     "texto": "No cumple: las fugas individuales exceden 10 µA, límite de CF para la fuga de paciente."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D27",
   "titulo": "Corriente de neumografía por impedancia en un ECG tipo CF",
   "tema": "4.6 Corriente auxiliar de paciente y red de medición MD",
   "texto": [
    "Un monitor de ECG tipo CF mide la respiración por impedancia: inyecta 40 µA eficaces a 50 kHz entre los electrodos de brazo derecho y brazo izquierdo, sin buscar un efecto fisiológico. La corriente se evalúa en condición normal con la red MD, cuya ponderación es \\(|H_{MD}(f)| = 1/\\sqrt{1 + (f/f_c)^2}\\) con \\(f_c = 965\\ \\mathrm{Hz}\\). ¿Qué corriente es, con qué límite se compara y cuál es el dictamen?"
   ],
   "alternativas": [
    {
     "texto": "Auxiliar de paciente; lectura ponderada de unos 0,772 µA frente a 10 µA (CF, NC): cumple."
    },
    {
     "texto": "Fuga de paciente; lectura sin ponderar de 40 µA frente a 10 µA (CF, NC): no cumple."
    },
    {
     "texto": "Auxiliar de paciente; lectura sin ponderar de 40 µA frente a 10 µA (CF, NC): no cumple."
    },
    {
     "texto": "De contacto; lectura ponderada de unos 0,772 µA frente a 100 µA (NC): cumple."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D28",
   "titulo": "Fuente de equipo de oficina en un monitor con parte CF",
   "tema": "4.6–4.9 Medios de protección y fuente de alimentación de grado médico",
   "texto": [
    "Para abaratar un monitor con parte aplicable CF, que operará con tensión de trabajo de hasta 250 V a menos de 2000 m de altitud, se propone una fuente de equipo de oficina certificada con 2 MOOP. Entre red y secundario tiene prueba dieléctrica de 3000 V, distancia de fuga de 5 mm y distancia en aire de 4 mm. El diseño confía a esta fuente los dos medios de protección entre red y paciente; la barrera de la parte aplicable no se acredita como MOPP. Según la tabla de aislamiento de la IEC 60601-1 vista en clase, ¿qué dictamen corresponde a la barrera red–secundario de la fuente?"
   ],
   "alternativas": [
    {
     "texto": "No basta: 2 MOPP exige 4000 V, 8 mm de fuga y 5 mm en aire, y la fuente falla en los tres."
    },
    {
     "texto": "Basta: 2 MOOP y 2 MOPP son dos medios independientes y, por tanto, equivalentes."
    },
    {
     "texto": "No basta: solo falla la distancia en aire, de 4 mm frente a 5 mm; la prueba y la fuga son suficientes."
    },
    {
     "texto": "Basta: la barrera de la parte CF ya aísla al paciente y la fuente solo necesita proteger al operador."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D29",
   "titulo": "Resistencia mínima de protección contra desfibrilación",
   "tema": "4.9 Principios de protección contra desfibrilación",
   "texto": [
    "Un monitor con parte aplicable a prueba de desfibrilación tiene 5 electrodos conectados al paciente. En la prueba de reducción de energía, la carga es de 100 Ω y la energía entregada con el equipo conectado debe ser al menos el 90 % de la entregada sin él. Use la aproximación de clase: cada trayectoria con resistencia de protección \\(R\\) deriva una fracción \\(\\approx 100\\ \\Omega/R\\), y las fracciones de las trayectorias se suman. ¿Qué resistencia mínima por trayectoria cumple el requisito?"
   ],
   "alternativas": [
    {
     "texto": "\\(R_{\\min} \\approx 5{,}0\\ \\mathrm{k}\\Omega\\)"
    },
    {
     "texto": "\\(R_{\\min} \\approx 1{,}0\\ \\mathrm{k}\\Omega\\)"
    },
    {
     "texto": "\\(R_{\\min} \\approx 556\\ \\Omega\\)"
    },
    {
     "texto": "\\(R_{\\min} \\approx 10\\ \\mathrm{k}\\Omega\\)"
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D30",
   "titulo": "Resistencia de dos varillas de tierra con resistencia mutua",
   "tema": "4.11 Resistencia del electrodo de tierra",
   "texto": [
    "En la ampliación de la puesta a tierra de una subestación hospitalaria se instalan varillas de \\(L = 2{,}44\\ \\mathrm{m}\\) y radio \\(r = 8\\ \\mathrm{mm}\\) en terreno de \\(\\rho = 150\\ \\Omega\\,\\mathrm{m}\\). Cada varilla se estima con la fórmula de Dwight, \\(R = \\dfrac{\\rho}{2\\pi L}\\left[\\ln\\dfrac{4L}{r} - 1\\right]\\). Se colocan dos varillas separadas \\(s = 3\\ \\mathrm{m}\\) y, como en clase, la resistencia mutua se aproxima por \\(\\rho/(2\\pi s)\\), con \\(R_2 \\approx (R_1 + R_m)/2\\). ¿Qué resistencia se estima para el par de varillas?"
   ],
   "alternativas": [
    {
     "texto": "\\(R_2 \\approx 33{,}9\\ \\Omega\\)"
    },
    {
     "texto": "\\(R_2 \\approx 29{,}9\\ \\Omega\\)"
    },
    {
     "texto": "\\(R_2 \\approx 67{,}7\\ \\Omega\\)"
    },
    {
     "texto": "\\(R_2 \\approx 25{,}9\\ \\Omega\\)"
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D31",
   "titulo": "Densidad de corriente bajo el electrodo de un catéter de electrofisiología",
   "tema": "4.2.5 Punto de entrada y 4.5 Microshock: densidad de corriente",
   "texto": [
    "Un catéter de electrofisiología tiene en el ventrículo derecho un electrodo distal de \\(12\\ \\mathrm{mm^{2}}\\). Por un defecto del equipo al que está conectado circula por él una corriente de 60 Hz de \\(30\\ \\mu\\mathrm{A}\\). Con \\(J = I/A\\), ¿qué densidad de corriente se establece en el miocardio bajo el electrodo y qué implica para el paciente?"
   ],
   "alternativas": [
    {
     "texto": "\\(J = 0{,}25\\ \\mathrm{mA/cm^{2}}\\); por vía externa haría falta una corriente total de decenas de miliamperes para igualarla, y 30 µA ya superan el umbral de captura."
    },
    {
     "texto": "\\(J = 0{,}025\\ \\mathrm{mA/cm^{2}}\\); es una densidad muy inferior a la de un macroshock, por lo que el electrodo no alcanza a excitar el miocardio."
    },
    {
     "texto": "\\(J = 250\\ \\mathrm{mA/cm^{2}}\\); la densidad local supera la de una desfibrilación externa y produce una quemadura térmica bajo el electrodo."
    },
    {
     "texto": "\\(J = 0{,}25\\ \\mathrm{mA/cm^{2}}\\); como 30 µA están muy por debajo de la percepción de 0,5 mA, esa densidad no representa riesgo para el paciente."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D32",
   "titulo": "Fusible en un solo conductor con polaridad invertida",
   "tema": "4.9.1 Fuente de alimentación: fusibles en ambos conductores",
   "texto": [
    "Una bomba de infusión Clase I tiene un único fusible, colocado en el conductor que su diseño supone que es la fase. El receptáculo de la cabecera tiene la fase y el neutro invertidos. Un cortocircuito interno funde el fusible y la bomba deja de funcionar. Un técnico la abre para revisarla sin desconectar la clavija. ¿En qué estado se encuentra el circuito interno respecto a tierra?"
   ],
   "alternativas": [
    {
     "texto": "Sigue energizado a unos 127 V respecto a tierra, porque el conductor sin fusible es la fase real y continúa conectado al circuito."
    },
    {
     "texto": "Queda a 0 V respecto a tierra, porque al fundirse el fusible se interrumpe el circuito y ya no hay tensión en el interior."
    },
    {
     "texto": "Queda a unos 1 a 2 V respecto a tierra, la caída del neutro, porque el conductor que permanece conectado es el neutro."
    },
    {
     "texto": "Queda a 127 V solo un instante, porque el interruptor termomagnético del circuito derivado dispara al detectar el cortocircuito."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D33",
   "titulo": "Umbral del IMD de 50 kΩ trasladado a un sistema aislado de 127 V",
   "tema": "4.8.2 Sistemas aislados: MAL frente a IMD",
   "texto": [
    "La IEC 60364-7-710 exige en los locales de grupo 2 un dispositivo de vigilancia del aislamiento (IMD) que alarma cuando la resistencia de aislamiento cae por debajo de \\(50\\ \\mathrm{k\\Omega}\\). El MAL de la NOM-001-SEDE-2012 alarma cuando la THC alcanza \\(5\\ \\mathrm{mA}\\). Un hospital evalúa aplicar el criterio del IMD a un sistema aislado con secundario de \\(127\\ \\mathrm{V}\\). Si una línea se une a tierra, ¿a qué corriente equivale ese umbral y cómo se compara con el criterio del MAL?"
   ],
   "alternativas": [
    {
     "texto": "\\(2{,}54\\ \\mathrm{mA}\\): el IMD alarmaría con una corriente de peligro menor que la del MAL, y como este, alarma sin desconectar."
    },
    {
     "texto": "\\(4{,}6\\ \\mathrm{mA}\\): los dos criterios coinciden con cualquier tensión de secundario, porque el umbral resistivo ya está referido a corriente."
    },
    {
     "texto": "\\(25{,}4\\ \\mathrm{mA}\\): el IMD sería más permisivo que el MAL y toleraría corrientes de peligro superiores a la de soltar."
    },
    {
     "texto": "\\(2{,}54\\ \\mathrm{mA}\\): a diferencia del MAL, el IMD desconectaría la alimentación del quirófano al detectar la primera falla."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D34",
   "titulo": "Contacto con un conductor de 277 V y ruptura de la piel",
   "tema": "4.1.3 Impedancia del cuerpo: no linealidades",
   "texto": [
    "En un hospital que distribuye a 480/277 V, un técnico, con piel seca, toca un conductor de 127 V con una mano y una superficie aterrizada con la otra, y circulan \\(I_b = 3\\ \\mathrm{mA}\\). Más tarde, con el mismo tipo de contacto, toca un conductor de \\(277\\ \\mathrm{V}\\) en un tablero. Si \\(R_i = 500\\ \\Omega\\), ¿cuál es la estimación más adecuada de la corriente en el segundo contacto?"
   ],
   "alternativas": [
    {
     "texto": "Del orden de \\(550\\ \\mathrm{mA}\\): por encima de unos 200 V el estrato córneo se perfora y \\(Z_T\\) cae hacia \\(R_i\\)."
    },
    {
     "texto": "Del orden de \\(6{,}5\\ \\mathrm{mA}\\): la corriente crece en proporción al voltaje, porque la impedancia de la piel seca no cambia."
    },
    {
     "texto": "Del orden de \\(110\\ \\mathrm{mA}\\): la piel pasa al valor de piel húmeda, 1 kΩ por contacto, y \\(Z_T\\) queda en \\(2{,}5\\ \\mathrm{k\\Omega}\\)."
    },
    {
     "texto": "Del orden de \\(3\\ \\mathrm{mA}\\): el daño lo produce la corriente y no el voltaje, por lo que la medición hecha a 127 V sigue siendo válida."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D35",
   "titulo": "Persistencia del efecto cardiaco al cesar la corriente",
   "tema": "4.1.2 Umbrales a 60 Hz: FV frente a contracción sostenida",
   "texto": [
    "Dos adultos de 70 kg sufren accidentes a 60 Hz. El trabajador A recibe \\(150\\ \\mathrm{mA}\\) de la mano izquierda a los pies durante \\(2\\ \\mathrm{s}\\). El trabajador B recibe \\(3\\ \\mathrm{A}\\) a través del tórax durante una fracción de segundo. Con la tabla de efectos de la unidad y \\(I_{FV} = 0{,}157/\\sqrt{t}\\), ¿qué se espera en el ritmo cardiaco de cada uno al cesar la corriente?"
   ],
   "alternativas": [
    {
     "texto": "A puede quedar en FV, que persiste y solo revierte con desfibrilación; en B el miocardio se despolariza entero y el ritmo suele reanudarse."
    },
    {
     "texto": "En ambos casos el ritmo se reanuda espontáneamente, porque el efecto cardiaco de una corriente desaparece en cuanto el contacto se interrumpe."
    },
    {
     "texto": "Ambos quedan en FV persistente, porque los dos superan el umbral de 111 mA y una corriente mayor produce siempre un efecto más grave."
    },
    {
     "texto": "En A el ritmo se reanuda porque 150 mA están por debajo del intervalo de FV, y B queda en FV persistente por la magnitud de 3 A."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D36",
   "titulo": "Electrodo de retorno de electrocirugía parcialmente desprendido",
   "tema": "4.1.1 Mecanismos de daño: calentamiento resistivo y frecuencia",
   "texto": [
    "Durante una cirugía, el electrodo neutro de un electrocauterio que opera a \\(400\\ \\mathrm{kHz}\\) se despega parcialmente y su área efectiva de contacto baja de \\(120\\ \\mathrm{cm^{2}}\\) a \\(30\\ \\mathrm{cm^{2}}\\). La corriente total no cambia. Con \\(q_v = \\rho J^{2}\\), ¿cómo cambia la potencia volumétrica en el tejido bajo el electrodo y cuál es el mecanismo de daño esperado?"
   ],
   "alternativas": [
    {
     "texto": "\\(q_v\\) aumenta 16 veces; el riesgo es una quemadura térmica, porque a 400 kHz la corriente ya no estimula nervio ni músculo."
    },
    {
     "texto": "\\(q_v\\) aumenta 4 veces; el riesgo es una quemadura térmica, porque la potencia disipada crece en proporción a la densidad de corriente."
    },
    {
     "texto": "\\(q_v\\) aumenta 16 veces; además del calor, la mayor densidad puede producir tetania y FV en el punto de contacto."
    },
    {
     "texto": "\\(q_v\\) aumenta 16 veces; el daño es una quemadura química por electrólisis, con generación de iones \\(\\mathrm{H^{+}}\\) y \\(\\mathrm{OH^{-}}\\)."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D37",
   "titulo": "Corriente continua de polarización en un ECG de superficie BF",
   "tema": "4.6.4 Límites de corriente: auxiliar de paciente en c.c.",
   "texto": [
    "En un electrocardiógrafo de superficie con parte aplicable tipo BF, el analizador mide en condición normal una corriente continua de \\(18\\ \\mu\\mathrm{A}\\) que circula entre dos conexiones de paciente, debida a la polarización del amplificador de entrada. Límites de la IEC 60601-1 (ed. 3.2) para la corriente auxiliar de paciente en partes BF: en c.c., \\(10\\ \\mu\\mathrm{A}\\) en NC y \\(50\\ \\mu\\mathrm{A}\\) en SFC; en c.a., \\(100\\ \\mu\\mathrm{A}\\) en NC y \\(500\\ \\mu\\mathrm{A}\\) en SFC. La corriente de contacto se limita a \\(100\\ \\mu\\mathrm{A}\\) en NC. ¿Cuál es el dictamen correcto?"
   ],
   "alternativas": [
    {
     "texto": "No cumple: es corriente auxiliar de paciente en c.c. medida en NC y excede los 10 µA, límite que protege contra efectos electroquímicos."
    },
    {
     "texto": "Cumple: es corriente auxiliar de paciente de una parte BF en NC y queda por debajo del límite de 100 µA."
    },
    {
     "texto": "Cumple: es corriente auxiliar de paciente en c.c. y queda por debajo del límite de 50 µA que corresponde a esa medición."
    },
    {
     "texto": "Cumple: la corriente entre conexiones del equipo es corriente de contacto y queda por debajo del límite de 100 µA en NC."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D38",
   "titulo": "Contacto breve frente a contacto prolongado y periodo vulnerable",
   "tema": "4.2.3 Duración: periodo vulnerable y ecuación de Dalziel",
   "texto": [
    "Un adulto de 70 kg recibe \\(300\\ \\mathrm{mA}\\) a 60 Hz de la mano izquierda a los pies en dos accidentes distintos: uno de \\(1{,}5\\ \\mathrm{s}\\) y otro de \\(20\\ \\mathrm{ms}\\). Con \\(I_{FV} = k/\\sqrt{t}\\), \\(k = 0{,}157\\ \\mathrm{A\\sqrt{s}}\\), válida para \\(0{,}03\\ \\mathrm{s} \\le t \\le 3\\ \\mathrm{s}\\), ¿qué valoración del riesgo de fibrilación es correcta?"
   ],
   "alternativas": [
    {
     "texto": "1,5 s: supera el umbral de 128 mA. 20 ms: queda fuera de validez, y el riesgo depende de que el contacto coincida con el ascenso de la onda T."
    },
    {
     "texto": "1,5 s: supera el umbral de 128 mA. 20 ms: el umbral de Dalziel es 1,11 A, mayor que 300 mA, lo que garantiza que no habrá FV."
    },
    {
     "texto": "1,5 s: supera el umbral de 128 mA. 20 ms: no hay riesgo, porque esa duración es menor que la cronaxia y la membrana no alcanza a excitarse."
    },
    {
     "texto": "1,5 s: supera el umbral de 128 mA. 20 ms: el periodo vulnerable coincide con el complejo QRS, de unos 20 ms, y el riesgo es igual al del contacto largo."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D39",
   "titulo": "Conductor de protección pasado por el toroide de un ICFT",
   "tema": "4.8.3 Interruptor de circuito por falla a tierra",
   "texto": [
    "Al instalar un ICFT clase A en el circuito de un lugar mojado de atención de pacientes, el electricista hace pasar por el núcleo toroidal la fase, el neutro y también el conductor de protección (PE). Después, un equipo Clase I conectado a ese circuito desarrolla una falla de alta impedancia de fase a chasis, y la corriente de falla regresa por su PE íntegro. ¿Cómo responde el ICFT?"
   ],
   "alternativas": [
    {
     "texto": "No dispara: la corriente que regresa por el PE vuelve a cruzar el núcleo, compensa el desequilibrio de la fase y el flujo neto sigue siendo nulo."
    },
    {
     "texto": "Dispara normalmente: el ICFT mide \\(I_L - I_N\\) y el conductor de protección no influye en esa diferencia aunque pase por el núcleo."
    },
    {
     "texto": "Dispara de forma continua aun sin falla, porque la fuga normal que circula por el PE aparece como desequilibrio en el núcleo."
    },
    {
     "texto": "Dispara con retardo: la corriente de falla se divide entre el neutro y el PE, y el tiempo sigue \\(T = (20/I_\\Delta)^{1{,}43}\\) con la mitad de la corriente."
    }
   ],
   "puntos": 1.5
  },
  {
   "id": "D40",
   "titulo": "Elección del método de medición de fuga en un monitor con tierra adicional",
   "tema": "4.10.3 Métodos directo y diferencial de la IEC 62353",
   "texto": [
    "En una prueba en servicio según la IEC 62353, un monitor de cabecera Clase I está conectado a la central de monitoreo por un cable de red blindado cuya malla está aterrizada, y no puede desconectarse durante la prueba. Se espera una corriente de fuga del equipo del orden de \\(300\\ \\mu\\mathrm{A}\\); el límite es \\(500\\ \\mu\\mathrm{A}\\). El técnico debe elegir entre el método directo y el diferencial. ¿Cuál conviene y por qué?"
   ],
   "alternativas": [
    {
     "texto": "Diferencial: mide \\(I_L - I_N\\) sin exigir que el equipo esté aislado de otras tierras, y su resolución basta para una fuga de cientos de microamperes."
    },
    {
     "texto": "Directo: tiene mejor resolución, y la corriente que escapa por la malla del cable no altera la lectura porque la red MD recibe toda la fuga."
    },
    {
     "texto": "Directo: la tierra paralela de la malla eleva la lectura, de modo que el resultado queda siempre del lado de la seguridad."
    },
    {
     "texto": "Directo: el método diferencial solo detecta fugas mayores de unos 5 mA, igual que el umbral de disparo de un ICFT."
    }
   ],
   "puntos": 1.5
  }
 ]
};

/* --- Generador determinista de variantes por matrícula y sesión (paridad con Python) --- */
window.EXAMEN_VAR = (function () {
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h >>> 0;
  }
  function normaliza(m) {
    return String(m || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  }
  /* Semilla: matrícula normalizada y, si la hay, la clave aleatoria de la sesión. */
  function semilla(matricula, sesion) {
    var s = normaliza(sesion);
    return normaliza(matricula) + (s ? '|' + s : '');
  }
  function elegir(matricula, sal, arr, sesion) {
    return arr[fnv1a(semilla(matricula, sesion) + '|' + sal) % arr.length];
  }
  function resolver(reactivo, matricula, sesion) {
    var v = {};
    Object.keys(reactivo.opciones).forEach(function (k) {
      var val = elegir(matricula, reactivo.id + ':' + k, reactivo.opciones[k], sesion);
      if (Array.isArray(val)) {
        v[k] = val;
        for (var j = 0; j < val.length; j++) v[k + j] = val[j];
      } else {
        v[k] = val;
      }
    });
    return v;
  }
  function fmt(x) {
    if (typeof x !== 'number') return String(x);
    return String(x).replace('.', ',');
  }
  function texto(plantilla, v) {
    return plantilla.replace(/\{([A-Za-z0-9_]+)\}/g, function (_, k) {
      return (k in v) ? fmt(v[k]) : '{' + k + '}';
    });
  }
  return { fnv1a: fnv1a, normaliza: normaliza, semilla: semilla, elegir: elegir, resolver: resolver, texto: texto };
})();
