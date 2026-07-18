var PREGUNTAS = [
  {
    id: 1,
    pregunta: 'Durante una rueda de reconocimiento, los acompañantes poseen características físicas muy distintas al sospechoso. ¿Cuál es la principal consecuencia?',
    opciones: ['El PC es una estimación bidimensional (2D) de la ubicación de la fuente de sangre, mientras que el AO es tridimensional (3D) e incluye el eje Z (altura).', 'Es el conjunto de caracteristicas psicologicas y conductuales del probable autor de un delito, elaborado a partir del analisis de la escena y el modus operandi.', 'Puede generarse sugestión involuntaria hacia el reconocedor.', 'Es el paso 8 del análisis BPA, donde se revisan y validan los cálculos, mediciones y conclusiones para asegurar la precisión y confiabilidad del análisis.'],
    correcta: 2,
    explicacion: 'La diferencia excesiva entre los participantes rompe la neutralidad del procedimiento y aumenta el riesgo de identificaciones influenciadas.',
    nivel: 'Intermedio',
    tema: 'Rueda de reconocimiento'
  },
  {
    id: 2,
    pregunta: '¿Cuál es la principal diferencia entre el punto de convergencia (PC) y el área de origen (AO) en el análisis de patrones de manchas de sangre?',
    opciones: ['Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Recoleccion, embalaje, rotulacion, transporte, almacenamiento, analisis y disposicion final del indicio.', 'El PC es una estimación bidimensional (2D) de la ubicación de la fuente de sangre, mientras que el AO es tridimensional (3D) e incluye el eje Z (altura).', 'Es la disciplina que determina el origen y causa de un incendio, distinguiendo entre accidentes, fallas electricas e incendios intencionales.'],
    correcta: 2,
    explicacion: 'El punto de convergencia se determina trazando líneas a través del eje mayor de cada mancha en una superficie plana. El área de origen agrega la tercera dimensión, calculando la altura mediante trigonometría (triángulo rectángulo) para ubicar exactamente dónde estaba la fuente de sangre en el espacio.',
    nivel: 'Intermedio',
    tema: 'Sangre - Punto de Convergencia y Origen'
  },
  {
    id: 3,
    pregunta: '¿Qué indica la presencia de sangre coagulada en el lugar de los hechos?',
    opciones: ['Sangre, semen, saliva, cabello con raiz, hisopados bucales, huesos, dientes y cualquier tejido humano.', 'Es un fuerte indicador de vitalidad, es decir, el cuerpo estaba con vida cuando se produjo el derramamiento de sangre.', 'Recoleccion, embalaje, rotulacion, transporte, almacenamiento, analisis y disposicion final del indicio.', 'Es la inspección final del lugar después de completar el procesamiento, para verificar que no se haya dejado ninguna evidencia o equipo en la escena.'],
    correcta: 1,
    explicacion: 'La coagulación requiere procesos biológicos activos que solo ocurren en un cuerpo vivo. Si la sangre no presenta coagulación, podría indicar que el derramamiento ocurrió después de la muerte (post mortem), lo que es crucial para determinar la mecánica de los hechos.',
    nivel: 'Básico',
    tema: 'Sangre - Vitalidad'
  },
  {
    id: 4,
    pregunta: '¿Por qué las gotas de sangre con ángulo de impacto entre 5° y 40° son las más útiles para el análisis reconstructivo?',
    opciones: ['Que en el cuerpo de la víctima pueden aparecer marcas o impresiones que delatan al agente empleado en el hecho, permitiendo asociar un objeto con las lesiones producidas.', 'Es la aplicacion de la psicologia al sistema judicial, evaluando la credibilidad de testigos, la competencia mental de imputados y el dano psicologico en victimas.', 'Porque a medida que el ángulo es menor, la gota se alarga más, permitiendo calcular con mayor precisión el ángulo de impacto mediante la relación ancho/largo.', 'La sangre de venas sale burbujeando (flujo continuo), mientras que la sangre de arterias sale a presión en forma de chorro (proyectado).'],
    correcta: 2,
    explicacion: 'Las gotas con ángulo de 90° son circulares (ancho/largo ≈ 1), lo que no permite determinar dirección. En cambio, las gotas alargadas (5°-40°) tienen una elipse definida donde se aplica la función seno: sen(θ) = ancho/largo, permitiendo reconstruir trayectorias.',
    nivel: 'Intermedio',
    tema: 'Sangre - Ángulos de Impacto'
  },
  {
    id: 5,
    pregunta: 'En la documentación fotográfica de la escena, ¿cuál es la primera fotografía que debe tomarse?',
    opciones: ['Se compone de WMI (Identificador Mundial de Fabricante), VDS (Características del Vehículo) y VIS (Identificación del Vehículo), incluyendo marca, modelo, color, planta de ensamblaje, año del modelo, dígito de control, motor, sistema de restricción y tipo de carrocería.', 'Es la accion de causarse lesiones a uno mismo, que debe diferenciarse de las lesiones producidas por terceros. Las lesiones autoprovocadas suelen ser superficiales, paralelas y en zonas accesibles.', 'La fotografía de la leyenda (formato de información de caso) con la hora de inicio de la diligencia.', 'Es el documento tecnico-cientifico donde el perito expone los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia.'],
    correcta: 2,
    explicacion: 'La leyenda contiene fecha, hora de inicio, número de caso, víctima y lugar. Se toma como primera fotografía para establecer el registro oficial del inicio de la pericia. Al finalizar, se toma nuevamente con la hora de culminación.',
    nivel: 'Básico',
    tema: 'Procedimientos - Fotografía Forense'
  },
  {
    id: 6,
    pregunta: '¿Qué diferencia al patrón de arrastre (wipe pattern) del patrón de deslizamiento (swipe pattern)?',
    opciones: ['El perito oficial es designado por el estado (Instituto de Medicina Legal, laboratorios forenses). El perito de parte es contratado por la defensa o la acusacion particular.', 'En el arrastre, un objeto se mueve a través de una mancha de sangre ya existente y húmeda. En el deslizamiento, una superficie con sangre se transfiere a otra superficie, indicando movimiento relativo entre ambas.', 'Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'La sangre venosa sale burbujeando (flujo continuo y pasivo), mientras que la sangre arterial sale a presión en forma de chorro (proyectado).'],
    correcta: 1,
    explicacion: 'En el wipe pattern la sangre ya estaba depositada y un objeto pasa sobre ella. En el swipe pattern, la fuente de sangre (objeto manchado) se desliza sobre una superficie limpia, dejando un patrón de transferencia con características de movimiento.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones de Transferencia'
  },
  {
    id: 7,
    pregunta: '¿Qué característica tienen las gotas de sangre en un caso de hemotórax?',
    opciones: ['El peligro de fuga se refiere a la probabilidad de que el imputado huya del proceso. El riesgo de obstaculizacion se refiere a la probabilidad de que destruya u oculte pruebas.', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'Tienen forma de media luna debido a la mezcla de sangre con los gases de respiración cuando el pulmón está perforado.', 'Es el acto procesal donde el perito comparece ante el tribunal para ratificar y explicar el contenido de su informe pericial.'],
    correcta: 2,
    explicacion: 'Cuando hay una herida en el pulmón, la sangre se mezcla con el aire de la respiración, formando burbujas. Al ser expulsada por nariz o boca, las gotas adquieren una forma característica de media luna con un centro más claro por la presencia de oxígeno.',
    nivel: 'Avanzado',
    tema: 'Sangre - Hemotórax'
  },
  {
    id: 8,
    pregunta: '¿Cuál es el principio de criminalística más importante y por qué?',
    opciones: ['El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.', 'La investigación finaliza con la valoración cualitativa y cuantitativa de los indicios encontrados en el lugar de los hechos y su relación con el hecho investigado, para determinar una certeza indiscutible.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.', 'Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.'],
    correcta: 0,
    explicacion: 'Este principio es fundamental porque sostiene que en toda escena del crimen ocurre un intercambio de evidencia. Por ejemplo, al tocar una superficie se dejan huellas dactilares, al usar un vaso se deja ADN, al caminar se dejan fibras. Permite vincular a sospechosos con la escena.',
    nivel: 'Básico',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 9,
    pregunta: '¿Cuál es la velocidad terminal de una gota de sangre en caída libre?',
    opciones: ['Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Actúan entre las moléculas de la sangre (líquido-líquido), impidiendo que se disperse.'],
    correcta: 1,
    explicacion: 'La velocidad terminal se alcanza cuando la fuerza de gravedad (9.82 m/s²) y la resistencia del aire se equilibran. La sangre tiene una viscosidad 4 veces mayor que el agua, lo que afecta su comportamiento en caída. Esta velocidad constante permite calcular distancias de caída.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 10,
    pregunta: '¿Qué es el patrón de retro salpicadura (backspatter pattern)?',
    opciones: ['Es el patrón de manchas de sangre que se desplazan en la misma dirección que la fuerza externa aplicada, asociado con heridas de salida de proyectil de arma de fuego.', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.', 'El backspatter se desplaza en dirección opuesta a la fuerza aplicada (hacia atrás), mientras que el forward spatter se desplaza en la misma dirección de la fuerza (hacia adelante).', 'Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.'],
    correcta: 3,
    explicacion: 'Cuando un proyectil impacta el cráneo, la resistencia ósea y la energía del impacto generan una fuerza que expulsa sangre hacia atrás, en dirección opuesta al proyectil. Esto ocurre especialmente en heridas de entrada a corta distancia o contacto.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones de Impacto'
  },
  {
    id: 11,
    pregunta: '¿Cuántos litros de sangre tiene un adulto promedio y qué pérdida es fatal?',
    opciones: ['4.5 a 6 litros (hombre: 5-6L, mujer: 4-5L). La pérdida del 30-40% (1.5-2.5 litros) puede causar shock hipovolémico severo o la muerte.', 'Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.', 'El Vehicle Identification Number (VIN) es un codigo unico de 17 caracteres. Se encuentra en el tablero (visible desde el parabrisas), la puerta del conductor y el bloque del motor.', 'Un gran porcentaje de las investigaciones criminales relacionadas con sucesos violentos se producen derramamiento de sangre originado por la dinámica producida por los actos vinculados al evento.'],
    correcta: 0,
    explicacion: 'Estimar el volumen de sangre en la escena ayuda a determinar si la víctima falleció en el lugar, si fue movida, o si sufrió un shock hipovolémico. También orienta sobre el tipo de heridas y el tiempo de supervivencia.',
    nivel: 'Básico',
    tema: 'Sangre - Relevancia Forense'
  },
  {
    id: 12,
    pregunta: '¿Qué método de búsqueda de indicios es ideal para escenas extensas o campos abiertos?',
    opciones: ['El método de cuadrante o zonas.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'Es la concentracion de alcohol en sangre. Se mide en gramos por litro (g/L) o miligramos por litro de aire espirado.'],
    correcta: 0,
    explicacion: 'Divide el lugar de los hechos en áreas pequeñas y manejables (cuadrantes) para una inspección sistemática y detallada. Permite asignar investigadores a áreas específicas y agiliza la localización de indicios.',
    nivel: 'Básico',
    tema: 'Procedimientos - Búsqueda de Indicios'
  },
  {
    id: 13,
    pregunta: '¿Qué parámetros fotográficos deben usarse para documentar patrones de manchas de sangre?',
    opciones: ['Cámara profesional o semiprofesional réflex, modo manual, ISO no mayor a 400, uso de trípode, objetivo macro si es posible, ortogonalidad a 90°, testigo métrico, y encuadre manteniendo el patrón en el tercio medio.', 'Fijacion escrita (descripcion narrativa), fijacion fotografica, fijacion videografica y fijacion planimetrica (croquis y planos).', 'El cadáver se encuentra parcialmente suspendido, con alguna parte del cuerpo en contacto con el suelo.', 'Lo último que se seca es el centro de la gota y la periferia es lo primero que se seca.'],
    correcta: 0,
    explicacion: 'ISO mayor a 400 produce "ruido" (puntitos blancos y negros) que inutiliza la fotografía para análisis reconstructivo. La ortogonalidad garantiza que no haya distorsión, y el testigo métrico permite escalar las medidas.',
    nivel: 'Intermedio',
    tema: 'Sangre - Documentación de BPA'
  },
  {
    id: 14,
    pregunta: '¿Por qué las manchas de sangre en forma circular (90°) no sirven para análisis reconstructivo?',
    opciones: ['Que solo las manchas con forma elíptica definida y ángulo de impacto entre 5° y 40° son útiles para el análisis reconstructivo. Las manchas circulares (90°) no sirven.', 'Porque la relación ancho/largo es aproximadamente 1, y al aplicar la función seno (sen⁻¹(1) = 90°), no es posible determinar la dirección de la trayectoria.', 'sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.'],
    correcta: 1,
    explicacion: 'La fórmula para calcular el ángulo de impacto es sen(θ) = ancho/largo. En una gota circular perfecta, ancho y largo son iguales, dando un resultado de 1, que corresponde a 90°. Esto indica caída perpendicular sin movimiento direccional útil para reconstrucción.',
    nivel: 'Intermedio',
    tema: 'Sangre - Cálculo de Ángulos'
  },
  {
    id: 15,
    pregunta: '¿Cuál es la diferencia entre la sangre de venas y la sangre de arterias en la escena?',
    opciones: ['Delimitar el perímetro en el que se advierten los elementos básicos relacionados con el acontecimiento que posiblemente sea constitutivo de delito, es decir, los indicios.', 'La sangre venosa sale burbujeando (flujo continuo y pasivo), mientras que la sangre arterial sale a presión en forma de chorro (proyectado).', 'Es la inspección final del lugar después de completar el procesamiento, para verificar que no se haya dejado ninguna evidencia o equipo en la escena.', 'La sangre de venas sale burbujeando (flujo continuo), mientras que la sangre de arterias sale a presión en forma de chorro (proyectado).'],
    correcta: 3,
    explicacion: 'Las arterias transportan sangre a alta presión desde el corazón, por lo que una herida arterial produce un patrón proyectado característico (chorros). Las venas tienen menor presión, produciendo un flujo más pasivo.',
    nivel: 'Básico',
    tema: 'Sangre - Arterial vs Venoso'
  },
  {
    id: 16,
    pregunta: '¿Qué establece el principio de correspondencia de características?',
    opciones: ['Que en el cuerpo de la víctima pueden aparecer marcas o impresiones que delatan al agente empleado en el hecho, permitiendo asociar un objeto con las lesiones producidas.', 'Establece que todo contacto entre dos objetos deja un rastro: el delincuente lleva consigo algo de la escena y deja algo suyo en ella. Es el fundamento de la criminalistica moderna.', 'Es el registro en video del lugar de los hechos, que complementa la documentación fotográfica y escrita, permitiendo capturar la escena en movimiento.', 'Es el sistema de valoracion de la prueba donde el juez evalua la pericia segun la logica, la ciencia y la experiencia, sin estar obligado a aceptar ciegamente las conclusiones del perito.'],
    correcta: 0,
    explicacion: 'Por ejemplo, si una persona es ahorcada con una soga, en el cuello quedarán marcas con características específicas de esa soga (trenzado, grosor, material). Al comparar la soga con las marcas, se puede establecer correspondencia.',
    nivel: 'Intermedio',
    tema: 'Identificación - Principios'
  },
  {
    id: 17,
    pregunta: '¿Qué es el patrón de vacío (void pattern)?',
    opciones: ['Es un objeto de dimensiones conocidas (generalmente una regla o escala) que se coloca junto al indicio para permitir la medicion precisa en la fotografia.', 'El Vehicle Identification Number (VIN) es un codigo unico de 17 caracteres. Se encuentra en el tablero (visible desde el parabrisas), la puerta del conductor y el bloque del motor.', 'Actúan entre las moléculas de la sangre (líquido-líquido), impidiendo que se disperse.', 'Es la ausencia de sangre en una mancha o patrón de sangre por lo demás continuo, causada por un objeto que bloqueó la superficie y luego fue retirado.'],
    correcta: 3,
    explicacion: 'Si un objeto estaba presente cuando ocurrió el derramamiento de sangre, este bloquea la superficie. Al retirar el objeto, queda un área limpia con la forma del mismo dentro de un patrón de sangre continuo.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones'
  },
  {
    id: 18,
    pregunta: '¿Cuáles son los cuatro métodos de búsqueda de evidencia física en la escena del crimen?',
    opciones: ['Son los actos innecesarios para la comision del delito que realiza el agresor para satisfacer necesidades psicologicas, como atar a la victima de una manera particular o dejar un objeto en la escena.', 'Espiral, franjas o líneas, cuadrante o zonas, y radial.', 'Es un sistema de clasificacion dactiloscopica que categoriza las huellas dactilares en cuatro tipos: arco, presilla interna, presilla externa y verticilo.', 'Son elementos microscopicos como fibras, cabellos, polvos, vidrios y pinturas que se transfieren durante un delito y pueden analizarse para vincular personas, objetos y lugares.'],
    correcta: 1,
    explicacion: 'Cada método se selecciona según el tipo y tamaño del lugar: espiral (lugares cerrados, de afuera hacia adentro), franjas (espacios abiertos, búsqueda de indicios pequeños), cuadrantes (escenas extensas) y radial (desde un punto central hacia la periferia).',
    nivel: 'Básico',
    tema: 'Procedimientos - Búsqueda'
  },
  {
    id: 19,
    pregunta: '¿Qué indica la cola o satélite de una gota de sangre alargada?',
    opciones: ['Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.', 'La dirección de la trayectoria de la gota. La cola apunta hacia donde se dirigía la gota.', 'Es la proyeccion alargada y puntiaguda que se forma en un extremo de la mancha de sangre, indicando la direccion del movimiento de la gota al impactar.'],
    correcta: 2,
    explicacion: 'Cuando una gota impacta una superficie, por la conjunción de fuerzas de fricción e inercia se forma una "espina" o cola que indica el sentido de viaje. Cuando esta espina se separa completamente, forma un satélite.',
    nivel: 'Intermedio',
    tema: 'Sangre - Determinación de Trayectoria'
  },
  {
    id: 20,
    pregunta: '¿Cuál es el objetivo principal del análisis de patrones de manchas de sangre (BPA)?',
    opciones: ['Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'Porque la sangre es el indicio más frecuente en escenas violentas, es ampliamente predecible y reproducible bajo condiciones similares, y permite estudiar el desplazamiento de víctima y victimario.'],
    correcta: 0,
    explicacion: 'El BPA permite determinar posición de víctima y victimario, tipo de heridas, existencia de forcejeo, signos de defensa, movimientos post-hemorragia, y si las heridas fueron ante mortem o post mortem.',
    nivel: 'Básico',
    tema: 'Sangre - BPA General'
  },
  {
    id: 21,
    pregunta: '¿Qué diferencia hay entre actos de investigación que requieren autorización judicial y los que no?',
    opciones: ['Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Es un acto de investigación que no requiere autorización judicial, consistente en la observación y documentación del lugar donde ocurrió el evento delictivo o donde fue encontrado el cadáver.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.'],
    correcta: 0,
    explicacion: 'La diferencia radica en el nivel de invasión a derechos fundamentales. Actos como la inspección ocular del lugar son rutinarios. En cambio, la toma de muestras biológicas forzada o el allanamiento requieren control judicial previo.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 22,
    pregunta: '¿Qué es el patrón de flujo (flow pattern) y qué lo causa?',
    opciones: ['Es el patrón de mancha de sangre resultado del movimiento de un volumen de sangre sobre una superficie debido a la gravedad o al movimiento del objeto.', 'Que el tipo y características de las manchas de sangre están determinados por la cantidad de energía o fuerza aplicada durante el evento que las produjo.', 'Se estima por el diametro de la gota: a mayor altura de caida, mayor diametro de la mancha (hasta alcanzar la velocidad terminal a ~7 metros).', 'Los investigadores, peritos, agentes del Ministerio Público, testigos, víctimas y el presunto agresor.'],
    correcta: 0,
    explicacion: 'La sangre líquida sigue las leyes de la gravedad, creando líneas de flujo que indican la orientación del cuerpo o la superficie en el momento del sangrado.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones de Flujo'
  },
  {
    id: 23,
    pregunta: '¿Cuáles son los signos que confirman la muerte de una persona en la escena?',
    opciones: ['Pérdida de función cerebral, pérdida de función circulatoria y pérdida de función respiratoria.', 'Es la ausencia de sangre en una mancha o patrón de sangre por lo demás continuo, causada por un objeto que bloqueó la superficie y luego fue retirado.', 'Indica que la victima recibio el disparo de frente mientras estaba de pie o sentada. La sangre salio hacia atras (backspatter) impactando la pared, y luego la victima cayo hacia atras en posicion dorsal.', 'Es una plataforma de software diseñada específicamente para el análisis automatizado de patrones de manchas de sangre, permitiendo el cálculo de ángulos de impacto, trayectorias y áreas de origen.'],
    correcta: 0,
    explicacion: 'Estos tres signos son los indicadores clásicos de muerte. La confirmación debe realizarla personal médico calificado.',
    nivel: 'Básico',
    tema: 'Procedimientos - Muerte'
  },
  {
    id: 24,
    pregunta: '¿Por qué la viscosidad de la sangre es relevante en el análisis forense?',
    opciones: ['Es el proceso de identificar, entrevistar y separar a los testigos presentes en la escena para obtener información sin contaminación entre testimonios.', 'Porque la sangre tiene una viscosidad 4 veces mayor que el agua, lo que determina su resistencia al desplazamiento y afecta la forma y tamaño de las manchas.', 'Es el principio que garantiza a las partes (acusacion y defensa) el derecho a controvertir la prueba de la contraparte, incluyendo el interrogatorio de peritos y testigos.', 'Es el paso final del análisis BPA, donde se documentan todos los hallazgos, cálculos, conclusiones y la metodología utilizada en un informe técnico formal.'],
    correcta: 1,
    explicacion: 'La viscosidad influye en cómo la sangre se comporta al impactar una superficie. Una mayor viscosidad significa que la sangre resiste más el flujo, afectando la formación de satélites y la morfología de las manchas.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades'
  },
  {
    id: 25,
    pregunta: '¿Un perito puede afirmar con 100% de certeza que un evento ocurrió de determinada manera basándose solo en patrones de sangre?',
    opciones: ['No. Los resultados en criminalística se dan con grados de probabilidad (alta, media o baja), nunca con certeza absoluta.', 'Es el paso final del análisis BPA, donde se documentan todos los hallazgos, cálculos, conclusiones y la metodología utilizada en un informe técnico formal.', 'Numero de caso, perito actuante, solicitante, motivacion, metodologia, descripcion de la evidencia, resultados, discusion, conclusiones, fecha y firma.', 'Es la expansion de los vasos sanguineos en las partes declives del cuerpo, causada por la acumulacion de sangre por gravedad, produciendo manchas violaceas.'],
    correcta: 0,
    explicacion: 'El principio de probabilidad establece que ninguna prueba, incluso con base científica sólida, es 100% certera. Los resultados se expresan en porcentajes o grados de probabilidad.',
    nivel: 'Avanzado',
    tema: 'Identificación - Principio de Probabilidad'
  },
  {
    id: 26,
    pregunta: '¿Qué es el principio de producción en criminalística?',
    opciones: ['El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.', 'Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'La investigación finaliza con la valoración cualitativa y cuantitativa de los indicios encontrados en el lugar de los hechos y su relación con el hecho investigado, para determinar una certeza indiscutible.'],
    correcta: 1,
    explicacion: 'Este principio establece que todo acto criminal produce una modificación en el entorno, dejando evidencias materiales que pueden ser detectadas y analizadas.',
    nivel: 'Básico',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 27,
    pregunta: '¿Qué es el principio de reconstrucción en criminalística?',
    opciones: ['La investigación finaliza con la valoración cualitativa y cuantitativa de los indicios encontrados en el lugar de los hechos y su relación con el hecho investigado, para determinar una certeza indiscutible.', 'Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.', 'El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.'],
    correcta: 1,
    explicacion: 'La reconstrucción permite establecer la secuencia de eventos ocurridos durante el hecho delictivo, basándose en la evidencia física recolectada y analizada.',
    nivel: 'Intermedio',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 28,
    pregunta: '¿Qué es el principio de certeza en criminalística?',
    opciones: ['La investigación finaliza con la valoración cualitativa y cuantitativa de los indicios encontrados en el lugar de los hechos y su relación con el hecho investigado, para determinar una certeza indiscutible.', 'Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.', 'El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.'],
    correcta: 0,
    explicacion: 'La certeza se alcanza cuando la evidencia es suficiente, consistente y ha sido analizada con métodos científicos validados, permitiendo conclusiones sólidas.',
    nivel: 'Avanzado',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 29,
    pregunta: '¿Qué es el principio de probabilidad en criminalística?',
    opciones: ['Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.', 'Después de la reconstrucción de los hechos, se procede al cálculo de la probabilidad del resultado con un grado de aproximación a la verdad, siendo baja, mediana o nula.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.'],
    correcta: 2,
    explicacion: 'Ninguna prueba, incluso con base científica sólida, es 100% certera. Los resultados se expresan en grados de probabilidad, no en certezas absolutas.',
    nivel: 'Intermedio',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 30,
    pregunta: '¿Cuáles son los seis principios de la criminalística?',
    opciones: ['El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.', 'Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'Producción, intercambio, correspondencia, reconstrucción, probabilidad y certeza.'],
    correcta: 3,
    explicacion: 'Estos principios fundamentales guían toda la investigación criminalística: producción (todo crimen deja rastro), intercambio (Locard), correspondencia (marcas coincidentes), reconstrucción (secuencia de eventos), probabilidad (grados de certeza) y certeza (valoración final).',
    nivel: 'Básico',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 31,
    pregunta: '¿Qué es el método de búsqueda en espiral?',
    opciones: ['Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Es la variante del método espiral que va de adentro hacia afuera, desde el centro del lugar hacia la periferia.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.', 'Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.'],
    correcta: 2,
    explicacion: 'Este método denota con facilidad la búsqueda sistematizada y se enumeran los indicios secuencialmente, manteniendo la línea imaginaria del espiral. También se aplica a la inversa.',
    nivel: 'Básico',
    tema: 'Procedimientos - Métodos de Búsqueda'
  },
  {
    id: 32,
    pregunta: '¿En qué consiste el método de búsqueda de franjas o líneas?',
    opciones: ['Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Es la variante del método espiral que va de adentro hacia afuera, desde el centro del lugar hacia la periferia.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.', 'Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.'],
    correcta: 0,
    explicacion: 'La separación entre los investigadores dependerá del tipo de lugar y objetos a buscar. Se sigue líneas auxiliares imaginarias para cubrir sistemáticamente el área.',
    nivel: 'Básico',
    tema: 'Procedimientos - Métodos de Búsqueda'
  },
  {
    id: 33,
    pregunta: '¿En qué consiste el método de búsqueda radial?',
    opciones: ['Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.', 'Es la variante del método espiral que va de adentro hacia afuera, desde el centro del lugar hacia la periferia.'],
    correcta: 1,
    explicacion: 'Es ideal para escenas abiertas o áreas de detonación, permitiendo cubrir el espacio mediante múltiples recorridos de ida y vuelta desde el centro.',
    nivel: 'Básico',
    tema: 'Procedimientos - Métodos de Búsqueda'
  },
  {
    id: 34,
    pregunta: '¿Qué es el método de búsqueda en espiral inverso?',
    opciones: ['Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.', 'Es la variante del método espiral que va de adentro hacia afuera, desde el centro del lugar hacia la periferia.'],
    correcta: 3,
    explicacion: 'Ambas variantes (espiral y espiral inverso) permiten una búsqueda sistematizada y la enumeración secuencial de indicios, manteniendo la línea imaginaria del espiral.',
    nivel: 'Básico',
    tema: 'Procedimientos - Métodos de Búsqueda'
  },
  {
    id: 35,
    pregunta: '¿Qué es la posición cadavérica de decúbito dorsal?',
    opciones: ['El cadáver se apoya sobre su lado derecho.', 'El cadáver se encuentra apoyado sobre su lado izquierdo.', 'El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.'],
    correcta: 2,
    explicacion: 'Esta posición es una de las más comunes en la escena del crimen y debe ser documentada fotográficamente antes de cualquier manipulación del cuerpo.',
    nivel: 'Básico',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 36,
    pregunta: '¿Qué es la posición cadavérica de decúbito lateral derecho?',
    opciones: ['El cadáver se apoya sobre su lado derecho.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'El cadáver se encuentra apoyado sobre su lado izquierdo.', 'El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.'],
    correcta: 0,
    explicacion: 'La posición lateral puede indicar la dirección en que cayó la víctima o si fue colocada después de la muerte. Debe documentarse antes de mover el cuerpo.',
    nivel: 'Básico',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 37,
    pregunta: '¿Qué es la suspensión completa en posiciones cadavéricas?',
    opciones: ['El cadáver se apoya sobre su lado derecho.', 'El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'El cadáver se encuentra apoyado sobre su lado izquierdo.'],
    correcta: 2,
    explicacion: 'La suspensión completa es característica de ahorcamientos. Debe diferenciarse de la suspensión incompleta donde parte del cuerpo toca el suelo.',
    nivel: 'Básico',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 38,
    pregunta: '¿Qué es la posición cadavérica de decúbito lateral izquierdo?',
    opciones: ['El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'El cadáver se encuentra apoyado sobre su lado izquierdo.', 'El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.', 'El cadáver se apoya sobre su lado derecho.'],
    correcta: 1,
    explicacion: 'La documentación de la posición cadavérica es crucial para determinar la mecánica de los hechos y debe realizarse antes de cualquier manipulación del cuerpo.',
    nivel: 'Básico',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 39,
    pregunta: '¿Qué es la suspensión incompleta en posiciones cadavéricas?',
    opciones: ['El cadáver se apoya sobre su lado derecho.', 'El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'El cadáver se encuentra parcialmente suspendido, con alguna parte del cuerpo en contacto con el suelo.'],
    correcta: 3,
    explicacion: 'La suspensión incompleta es común en ahorcamientos donde los pies aún tocan el suelo. Debe diferenciarse de la suspensión completa para determinar la mecánica del hecho.',
    nivel: 'Básico',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 40,
    pregunta: '¿Qué es la posición genopectoral en posiciones cadavéricas?',
    opciones: ['El cadáver se apoya sobre su lado derecho.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'El cadáver se encuentra en posición de rodillas con el pecho apoyado en el suelo.', 'El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.'],
    correcta: 2,
    explicacion: 'Esta posición puede indicar una caída hacia adelante o que la víctima fue colocada en esa posición post mortem. Debe documentarse detalladamente.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 41,
    pregunta: '¿Qué es la posición de decúbito prono?',
    opciones: ['El cadáver se encuentra recostado sobre la espalda, con la cara orientada hacia arriba.', 'El cadáver se encuentra recostado boca abajo, con la cara orientada hacia el suelo.', 'El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'El cadáver se apoya sobre su lado derecho.'],
    correcta: 1,
    explicacion: 'Esta posición puede ocultar lesiones en la parte frontal del cuerpo y debe ser documentada antes de mover al cadáver para la autopsia.',
    nivel: 'Básico',
    tema: 'Procedimientos - Posiciones Cadavéricas'
  },
  {
    id: 42,
    pregunta: '¿Cuáles son las propiedades físicas de la sangre relevantes para el análisis forense?',
    opciones: ['7.65 m/s aproximadamente.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Actúan entre las moléculas de la sangre (líquido-líquido), impidiendo que se disperse.'],
    correcta: 1,
    explicacion: 'La viscosidad es 4 veces mayor que el agua. La cohesión actúa entre moléculas de sangre (líquido-líquido). La adhesión actúa entre la sangre y la superficie receptora. La tensión superficial mantiene la forma esférica. La velocidad terminal es 7.65 m/s. La capilaridad depende de fuerzas de cohesión y adhesión.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 43,
    pregunta: '¿Qué es la tensión superficial de la sangre?',
    opciones: ['Actúan entre las moléculas de la sangre (líquido-líquido), impidiendo que se disperse.', '7.65 m/s aproximadamente.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.'],
    correcta: 3,
    explicacion: 'La tensión superficial es la razón por la cual las gotas de sangre son esféricas en el aire. Cuando la gota impacta una superficie, esta tensión se rompe y la gota se deforma según el ángulo de impacto.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 44,
    pregunta: '¿Qué son las fuerzas de cohesión en la sangre?',
    opciones: ['Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', '7.65 m/s aproximadamente.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'Actúan entre las moléculas de la sangre (líquido-líquido), impidiendo que se disperse.'],
    correcta: 3,
    explicacion: 'La cohesión mantiene unidas las moléculas de sangre entre sí. Es la razón por la cual una gota de sangre no se separa a menos que actúen fuerzas o energías externas.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 45,
    pregunta: '¿Qué son las fuerzas de adhesión en la sangre?',
    opciones: ['Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'Actúan entre la molécula de sangre y la superficie receptora (líquido-sólido), permitiendo que la sangre se adhiera a las superficies.', '7.65 m/s aproximadamente.'],
    correcta: 2,
    explicacion: 'La adhesión es la fuerza que permite que la sangre se quede en la superficie que impacta. Sin esta propiedad, la sangre simplemente resbalaría sin dejar mancha.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 46,
    pregunta: '¿Qué establece el principio de que "una gota de sangre no se separará, al menos que actúen fuerzas o energías externas"?',
    opciones: ['Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Que en condiciones ideales, cuando la sangre cae o viaja en el aire, se mantiene unida como una sola gota a menos que una fuerza externa la fragmenta.', '7.65 m/s aproximadamente.'],
    correcta: 2,
    explicacion: 'Este principio es fundamental para el análisis de patrones de sangre, ya que permite distinguir entre gotas primarias (impacto directo) y satélites (fragmentación por fuerza externa).',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 47,
    pregunta: '¿Qué significa que "la sangre es uniforme en cuanto a su carácter, por lo tanto produce patrones específicos"?',
    opciones: ['Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.', 'Que la sangre, al tener propiedades físicas consistentes, produce patrones reproducibles bajo las mismas condiciones, permitiendo su estudio científico.'],
    correcta: 3,
    explicacion: 'Esta característica permite que los patrones de manchas de sangre sean ampliamente reproducibles bajo condiciones similares, lo que hace del BPA una herramienta científica confiable.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 48,
    pregunta: '¿Qué significa que "la saliente de una mancha de sangre apunta a la dirección de su recorrido"?',
    opciones: ['Es la proyeccion alargada y puntiaguda que se forma en un extremo de la mancha de sangre, indicando la direccion del movimiento de la gota al impactar.', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.', 'Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.', 'La dirección de la trayectoria de la gota. La cola apunta hacia donde se dirigía la gota.'],
    correcta: 2,
    explicacion: 'Cuando una gota impacta una superficie en ángulo, la parte más redonda es donde comenzó el contacto y la parte puntiaguda (cola) señala hacia dónde se dirigía.',
    nivel: 'Básico',
    tema: 'Sangre - Determinación de Trayectoria'
  },
  {
    id: 49,
    pregunta: '¿Qué significa que "el ángulo de impacto de una mancha de sangre puede ser estimado de acuerdo con su geometría"?',
    opciones: ['Porque la relación ancho/largo es aproximadamente 1, y al aplicar la función seno (sen⁻¹(1) = 90°), no es posible determinar la dirección de la trayectoria.', 'Que solo las manchas con forma elíptica definida y ángulo de impacto entre 5° y 40° son útiles para el análisis reconstructivo. Las manchas circulares (90°) no sirven.', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.'],
    correcta: 2,
    explicacion: 'La fórmula es sen(θ) = ancho/largo. A menor ángulo, más alargada es la mancha. A 90°, la mancha es circular (ancho/largo = 1). Esta relación permite reconstruir trayectorias.',
    nivel: 'Intermedio',
    tema: 'Sangre - Cálculo de Ángulos'
  },
  {
    id: 50,
    pregunta: '¿Qué significa que "las manchas siempre van a corresponder fundamentalmente a la fuerza que la origina"?',
    opciones: ['Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'Que el tipo y características de las manchas de sangre están determinados por la cantidad de energía o fuerza aplicada durante el evento que las produjo.', '7.65 m/s aproximadamente.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.'],
    correcta: 1,
    explicacion: 'La fuerza aplicada determina el tamaño, forma y distribución de las manchas. Por ejemplo, un impacto de alta energía (disparo) produce gotas pequeñas y finas (aerosol), mientras que un goteo pasivo produce gotas grandes y uniformes.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 51,
    pregunta: '¿Qué significa que "las gotas de sangre se desplazan en forma de esfera"?',
    opciones: ['Que cuando la sangre viaja por el aire, la tensión superficial hace que adopte una forma esférica, independientemente de la fuerza que la impulse.', '7.65 m/s aproximadamente.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.'],
    correcta: 0,
    explicacion: 'La forma esférica es la más estable energéticamente para un líquido en caída libre. Esta propiedad es fundamental para calcular trayectorias y ángulos de impacto, ya que la deformación al impactar revela información sobre la dirección y velocidad.',
    nivel: 'Básico',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 52,
    pregunta: '¿Qué es el patrón de salpicadura (splash pattern)?',
    opciones: ['Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre sometido a la actividad de insectos.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.'],
    correcta: 3,
    explicacion: 'El splash pattern se produce cuando una cantidad significativa de sangre cae desde cierta altura o es derramada, creando un patrón característico de salpicadura con gotas secundarias alrededor del impacto principal.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 53,
    pregunta: '¿Qué es el patrón de espiración (expiration pattern)?',
    opciones: ['Es el patrón de mancha de sangre sometido a la actividad de insectos.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.'],
    correcta: 1,
    explicacion: 'Este patrón se produce cuando hay una herida en el sistema respiratorio y la sangre es expulsada por el aire exhalado. Es común en heridas de pulmón o vías respiratorias superiores.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 54,
    pregunta: '¿Qué es el patrón de impacto (impact pattern)?',
    opciones: ['Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre sometido a la actividad de insectos.'],
    correcta: 2,
    explicacion: 'Cuando un objeto golpea sangre líquida, la energía del impacto fragmenta la sangre en múltiples gotas pequeñas que se dispersan en diferentes direcciones, creando un patrón característico.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 55,
    pregunta: '¿Qué es la mancha de insecto (insect stain)?',
    opciones: ['Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre sometido a la actividad de insectos.'],
    correcta: 3,
    explicacion: 'Los insectos, especialmente moscas, pueden alimentarse de sangre y luego defecar o moverse, creando pequeñas manchas que pueden confundirse con patrones de impacto. Es importante identificarlas para no malinterpretar la escena.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 56,
    pregunta: '¿Qué es el reguero de goteo (drip trail)?',
    opciones: ['Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de manchas de sangre resultado del movimiento de una fuente de sangrado activo.'],
    correcta: 3,
    explicacion: 'Cuando una persona herida se mueve, la sangre gotea formando un rastro que indica la dirección del movimiento. La forma y distribución de las gotas pueden indicar la velocidad y dirección del desplazamiento.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 57,
    pregunta: '¿Qué es la mancha de saturación (saturation stain)?',
    opciones: ['Es la mancha de sangre resultado de la acumulación de sangre líquida sobre un material absorbente.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.'],
    correcta: 0,
    explicacion: 'Cuando la sangre se acumula sobre un material poroso (tela, alfombra, tierra), es absorbida creando una mancha de saturación. El tamaño y forma pueden indicar la cantidad de sangre y la posición del cuerpo.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 58,
    pregunta: '¿Qué es la mancha de suero (serum stain)?',
    opciones: ['Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es la mancha resultante de la porción líquida de sangre (suero) que se separa durante la coagulación.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.'],
    correcta: 1,
    explicacion: 'Aproximadamente entre 20 y 39 minutos después de que la sangre abandona el cuerpo, el plasma se separa del suero y el componente sanguíneo, formando un anillo claro alrededor de la mancha.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 59,
    pregunta: '¿Qué es la mancha transferida (transfer stain)?',
    opciones: ['Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es la mancha de sangre resultado del contacto entre una superficie que contiene sangre y otra superficie.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.'],
    correcta: 1,
    explicacion: 'Este patrón se produce cuando un objeto manchado de sangre toca otra superficie, dejando una impresión. Puede revelar la forma del objeto que transfirió la sangre.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 60,
    pregunta: '¿Qué es el charco de sangre (pool)?',
    opciones: ['Es la mancha de sangre resultado de la acumulación de sangre líquida en una superficie.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.'],
    correcta: 0,
    explicacion: 'Un charco se forma cuando la sangre se acumula en un área, generalmente alrededor de un cuerpo o en el punto donde la víctima yace. El tamaño del charco puede indicar el volumen de sangre perdido.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 61,
    pregunta: '¿Qué es el patrón proyectado (projected pattern)?',
    opciones: ['Es el patrón de mancha de sangre resultado de la eyección de un volumen de sangre bajo presión.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.'],
    correcta: 0,
    explicacion: 'Este patrón se produce cuando la sangre es expulsada con fuerza, como en una herida arterial. La sangre sale a presión formando un chorro o patrón proyectado característico.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 62,
    pregunta: '¿Qué es el patrón de salpicadura de retorno (forward spatter)?',
    opciones: ['El backspatter se desplaza en dirección opuesta a la fuerza aplicada (hacia atrás), mientras que el forward spatter se desplaza en la misma dirección de la fuerza (hacia adelante).', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.', 'Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.', 'Es el patrón de manchas de sangre que se desplazan en la misma dirección que la fuerza externa aplicada, asociado con heridas de salida de proyectil de arma de fuego.'],
    correcta: 3,
    explicacion: 'Cuando un proyectil atraviesa el cuerpo, la sangre es expulsada hacia adelante en la dirección del proyectil. Este patrón se observa típicamente en las heridas de salida.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones de Impacto'
  },
  {
    id: 63,
    pregunta: '¿Qué es la mancha de goteo (drip stain)?',
    opciones: ['Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es la mancha de sangre resultado de una gota caída que se formó por la gravedad.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.'],
    correcta: 2,
    explicacion: 'Las gotas de goteo pasivo se forman cuando la sangre cae por gravedad desde una fuente estacionaria. Son generalmente uniformes en tamaño y forma circular si caen perpendicularmente.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 64,
    pregunta: '¿Qué es el patrón de impacto por salpicadura (impact spatter)?',
    opciones: ['Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.', 'El backspatter se desplaza en dirección opuesta a la fuerza aplicada (hacia atrás), mientras que el forward spatter se desplaza en la misma dirección de la fuerza (hacia adelante).', 'Es el patrón de manchas de sangre que se desplazan en la misma dirección que la fuerza externa aplicada, asociado con heridas de salida de proyectil de arma de fuego.', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.'],
    correcta: 3,
    explicacion: 'La energía del impacto fragmenta la sangre en gotas pequeñas. La velocidad del impacto determina el tamaño de las gotas: a mayor velocidad, gotas más pequeñas y finas.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones de Impacto'
  },
  {
    id: 65,
    pregunta: '¿Qué diferencia hay entre el backspatter y el forward spatter?',
    opciones: ['Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.', 'El backspatter se desplaza en dirección opuesta a la fuerza aplicada (hacia atrás), mientras que el forward spatter se desplaza en la misma dirección de la fuerza (hacia adelante).', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.', 'Es el patrón de manchas de sangre que se desplazan en la misma dirección que la fuerza externa aplicada, asociado con heridas de salida de proyectil de arma de fuego.'],
    correcta: 1,
    explicacion: 'En heridas de bala, el backspatter sale por la herida de entrada (hacia el tirador) y el forward spatter sale por la herida de salida (en dirección de la bala). El backspatter generalmente tiene gotas más finas.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones de Impacto'
  },
  {
    id: 66,
    pregunta: '¿Qué es el patrón de charco (pool)?',
    opciones: ['Es la mancha de sangre resultado de la acumulación de sangre líquida en una superficie.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.'],
    correcta: 0,
    explicacion: 'Un charco se forma cuando la sangre se acumula en un área, generalmente alrededor de un cuerpo o en el punto donde la víctima yace. El tamaño del charco puede indicar el volumen de sangre perdido.',
    nivel: 'Básico',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 67,
    pregunta: '¿Qué es el patrón de deslizamiento (swipe pattern)?',
    opciones: ['Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la transferencia de sangre de una superficie que contiene sangre a otra superficie, con características que indican un movimiento relativo entre las dos superficies.'],
    correcta: 3,
    explicacion: 'En el swipe pattern, la fuente de sangre (objeto manchado) se desliza sobre una superficie limpia, dejando un patrón de transferencia con estrías o líneas que indican la dirección del movimiento.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 68,
    pregunta: '¿Qué es el patrón de arrastre (wipe pattern)?',
    opciones: ['Es el patrón de una mancha de sangre que se produce cuando un objeto impacta sobre sangre líquida.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.', 'Es el patrón de mancha de sangre resultado de un volumen de sangre líquida que cae o se derrama sobre una superficie.', 'Es el patrón de mancha de sangre alterado como resultado del movimiento de un objeto a través de una mancha de sangre húmeda pre-existente.'],
    correcta: 3,
    explicacion: 'En el wipe pattern, la sangre ya estaba depositada y un objeto pasa sobre ella, alterando la mancha original. Esto puede indicar que alguien o algo se movió a través de la escena después del derramamiento.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones IABPA'
  },
  {
    id: 69,
    pregunta: '¿Qué es el patrón de salpicadura de retorno (backspatter)?',
    opciones: ['Es el patrón de manchas de sangre que se desplazan en la misma dirección que la fuerza externa aplicada, asociado con heridas de salida de proyectil de arma de fuego.', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.', 'El backspatter se desplaza en dirección opuesta a la fuerza aplicada (hacia atrás), mientras que el forward spatter se desplaza en la misma dirección de la fuerza (hacia adelante).', 'Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.'],
    correcta: 3,
    explicacion: 'Cuando un proyectil impacta el cráneo, la resistencia ósea y la energía del impacto generan una fuerza que expulsa sangre hacia atrás, en dirección opuesta al proyectil.',
    nivel: 'Intermedio',
    tema: 'Sangre - Patrones de Impacto'
  },
  {
    id: 70,
    pregunta: '¿Qué son las fuentes alternas de luz (ALS) en criminalística?',
    opciones: ['Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Detección de fluidos corporales (sangre, semen, orina, saliva), visualización de evidencia traza (fibras, cabellos, polvos), y optimización de huellas lofoscópicas reveladas con reactivos.'],
    correcta: 2,
    explicacion: 'Las ALS son herramientas significativas para optimizar la visualización de huellas lofoscópicas y fluidos corporales. Con el avance tecnológico, estos instrumentos son más fáciles de portar y utilizar.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 71,
    pregunta: '¿Cuál es el espectro electromagnético y cómo se relaciona con las ALS?',
    opciones: ['Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Detección de fluidos corporales (sangre, semen, orina, saliva), visualización de evidencia traza (fibras, cabellos, polvos), y optimización de huellas lofoscópicas reveladas con reactivos.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.'],
    correcta: 3,
    explicacion: 'El espectro se extiende desde rayos Gamma (<0.01 nm) hasta ondas de radio. Las ALS operan principalmente en el rango de luz ultravioleta (10-400 nm), luz visible (400-750 nm) e infrarrojos (750 nm-1 mm).',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 72,
    pregunta: '¿Qué es el espectro visible?',
    opciones: ['Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Detección de fluidos corporales (sangre, semen, orina, saliva), visualización de evidencia traza (fibras, cabellos, polvos), y optimización de huellas lofoscópicas reveladas con reactivos.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.'],
    correcta: 3,
    explicacion: 'A la radiación electromagnética en este rango de longitudes de onda se le llama luz visible o simplemente luz. Las ALS pueden emitir en rangos fuera del espectro visible para detectar evidencias no visibles a simple vista.',
    nivel: 'Básico',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 73,
    pregunta: '¿Cuáles son los usos principales de las fuentes alternas de luz (ALS) en criminalística?',
    opciones: ['Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Detección de fluidos corporales (sangre, semen, orina, saliva), visualización de evidencia traza (fibras, cabellos, polvos), y optimización de huellas lofoscópicas reveladas con reactivos.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.'],
    correcta: 1,
    explicacion: 'Las ALS se usan para detectar fluidos corporales como sangre, semen, orina y saliva. También se usan para visualizar evidencia traza como fibras, cabellos y polvos, y para optimizar la visualización de huellas lofoscópicas reveladas con reactivos.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 74,
    pregunta: '¿Cuál es la longitud de onda y uso de la luz UV (380-450 nm) en ALS?',
    opciones: ['Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Se usa para cabellos, fibras, tintas, papeles, materiales fluorescentes, fluidos corporales y contusiones. Requiere gafas filtro transparentes.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.'],
    correcta: 2,
    explicacion: 'La luz UV tiene una frecuencia de 668-789 THz. Es ideal para detectar fluidos corporales y contusiones que no son visibles a simple vista. Las gafas filtro permiten ver la fluorescencia emitida.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 75,
    pregunta: '¿Cuál es la longitud de onda y uso de la luz violeta (450-475 nm) en ALS?',
    opciones: ['Se usa para semen, saliva, sudor, materiales fluorescentes e impresiones tratadas con cianoacrilato + tintes fluorocromados. Requiere gafas filtro amarillo o naranja.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.'],
    correcta: 0,
    explicacion: 'La luz violeta tiene una frecuencia de 621-668 THz. Es especialmente útil para detectar fluidos corporales como semen y saliva, y para visualizar impresiones latentes reveladas con cianoacrilato.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 76,
    pregunta: '¿Cuál es la longitud de onda y uso de la luz azul (476-495 nm) en ALS?',
    opciones: ['Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados, Ardrox y Amarillo Básico. Requiere gafas filtro amarillo o naranja.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.'],
    correcta: 0,
    explicacion: 'La luz azul tiene una frecuencia de 606-630 THz. Es efectiva para visualizar impresiones latentes tratadas con diversos reactivos fluorescentes.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 77,
    pregunta: '¿Cuál es la longitud de onda y uso de la luz verde (495-570 nm) en ALS?',
    opciones: ['Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados, DFO y Rhodamina. Requiere gafas filtro amarillo 6G o naranja.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.'],
    correcta: 2,
    explicacion: 'La luz verde tiene una frecuencia de 526-606 THz. Es efectiva para visualizar impresiones latentes tratadas con diversos reactivos fluorescentes como DFO y Rhodamina.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 78,
    pregunta: '¿Cuál es la longitud de onda y uso de la luz naranja (570-590 nm) en ALS?',
    opciones: ['Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados. Requiere gafas filtro naranja.'],
    correcta: 3,
    explicacion: 'La luz naranja tiene una frecuencia de 508-526 THz. Es útil para visualizar impresiones latentes tratadas con reactivos específicos que fluorescen en este rango.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 79,
    pregunta: '¿Cuál es la longitud de onda y uso de la luz roja (590-620 nm) en ALS?',
    opciones: ['Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados. Requiere gafas filtro rojo.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.'],
    correcta: 0,
    explicacion: 'La luz roja tiene una frecuencia de 484-508 THz. Es útil para visualizar impresiones latentes tratadas con reactivos específicos que fluorescen en el rango rojo del espectro.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 80,
    pregunta: '¿Qué es la reflexión difusa y cómo se aplica en criminalística?',
    opciones: ['Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es el principio de que la luz siempre se propaga en línea recta. Cuando la luz entra en contacto con una superficie que la refleje, lo hará en un ángulo de reflexión igual al ángulo de incidencia.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.'],
    correcta: 2,
    explicacion: 'La luz reflejada se ve diferente cuando se refleja desde una superficie áspera (reflexión difusa) que desde una superficie lisa (reflexión especular). Esto es importante en la documentación fotográfica forense.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 81,
    pregunta: '¿Qué es el lugar de los hechos en criminalística?',
    opciones: ['El cuerpo pudo ser arrastrado al sitio donde fue encontrado, lo que se advierte por las huellas de arrastre y marcas encontradas.', 'Es la principal fuente de indicios para la investigación criminal. Cualquier alteración, manipulación o destrucción puede traer como resultado la impunidad por inexactitud de la información recabada.', 'Los investigadores, peritos, agentes del Ministerio Público, testigos, víctimas y el presunto agresor.', 'Delimitar el perímetro en el que se advierten los elementos básicos relacionados con el acontecimiento que posiblemente sea constitutivo de delito, es decir, los indicios.'],
    correcta: 1,
    explicacion: 'El lugar de los hechos es el escenario donde ocurrió el evento delictivo. Su preservación es crítica porque cualquier alteración puede destruir indicios y comprometer la investigación.',
    nivel: 'Básico',
    tema: 'Procedimientos - Lugar de los Hechos'
  },
  {
    id: 82,
    pregunta: '¿Cuáles son las personas relacionadas con los acontecimientos en el lugar de los hechos?',
    opciones: ['Delimitar el perímetro en el que se advierten los elementos básicos relacionados con el acontecimiento que posiblemente sea constitutivo de delito, es decir, los indicios.', 'Los investigadores, peritos, agentes del Ministerio Público, testigos, víctimas y el presunto agresor.', 'El cuerpo pudo ser arrastrado al sitio donde fue encontrado, lo que se advierte por las huellas de arrastre y marcas encontradas.', 'Es la principal fuente de indicios para la investigación criminal. Cualquier alteración, manipulación o destrucción puede traer como resultado la impunidad por inexactitud de la información recabada.'],
    correcta: 1,
    explicacion: 'Todas estas personas conducen a los investigadores hacia la reconstrucción de la verdad histórica, para que sirva a la autoridad competente a determinar la acción legal correspondiente.',
    nivel: 'Básico',
    tema: 'Procedimientos - Lugar de los Hechos'
  },
  {
    id: 83,
    pregunta: '¿Qué debe hacer la autoridad al llegar al lugar de los hechos?',
    opciones: ['Es la principal fuente de indicios para la investigación criminal. Cualquier alteración, manipulación o destrucción puede traer como resultado la impunidad por inexactitud de la información recabada.', 'Delimitar el perímetro en el que se advierten los elementos básicos relacionados con el acontecimiento que posiblemente sea constitutivo de delito, es decir, los indicios.', 'El cuerpo pudo ser arrastrado al sitio donde fue encontrado, lo que se advierte por las huellas de arrastre y marcas encontradas.', 'Los investigadores, peritos, agentes del Ministerio Público, testigos, víctimas y el presunto agresor.'],
    correcta: 1,
    explicacion: 'El acordonamiento del perímetro es el primer paso para preservar la escena y evitar la contaminación o pérdida de evidencia.',
    nivel: 'Básico',
    tema: 'Procedimientos - Lugar de los Hechos'
  },
  {
    id: 84,
    pregunta: '¿Qué puede ocurrir cuando un homicidio acontece en un lugar distinto a aquel en que ha sido encontrado el cadáver?',
    opciones: ['Es la principal fuente de indicios para la investigación criminal. Cualquier alteración, manipulación o destrucción puede traer como resultado la impunidad por inexactitud de la información recabada.', 'Delimitar el perímetro en el que se advierten los elementos básicos relacionados con el acontecimiento que posiblemente sea constitutivo de delito, es decir, los indicios.', 'El cuerpo pudo ser arrastrado al sitio donde fue encontrado, lo que se advierte por las huellas de arrastre y marcas encontradas.', 'Los investigadores, peritos, agentes del Ministerio Público, testigos, víctimas y el presunto agresor.'],
    correcta: 2,
    explicacion: 'En ocasiones el cuerpo de la víctima es desmembrado para transportarlo y ocultarlo con mayor facilidad, y sus partes son arrojadas en distintos lugares para dificultar su plena identificación.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Lugar de los Hechos'
  },
  {
    id: 85,
    pregunta: '¿Cuál es el rol del Agente del Ministerio Público o Fiscal como asesor jurídico?',
    opciones: ['Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.', 'Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.'],
    correcta: 0,
    explicacion: 'El fiscal asesora legalmente al investigador, asegurando que los actos de investigación se realicen dentro del marco legal y que la evidencia recolectada sea admisible en juicio.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 86,
    pregunta: '¿Cuál es el rol del Agente del Ministerio Público como procurador de justicia?',
    opciones: ['Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.'],
    correcta: 1,
    explicacion: 'El fiscal evalúa la evidencia para decidir si presenta acusación, busca mecanismos alternativos de solución de controversias o formas anticipadas de terminación del proceso penal.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 87,
    pregunta: '¿Cuál es el rol del Agente del Ministerio Público como parte acusadora en el juicio oral?',
    opciones: ['Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.', 'Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.'],
    correcta: 2,
    explicacion: 'El fiscal comunica al juez y al imputado los hechos, solicita medidas cautelares y promueve mecanismos alternos de solución de controversias cuando corresponde.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 88,
    pregunta: '¿Cuál es el rol del Policía Investigador como investigador?',
    opciones: ['Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.'],
    correcta: 1,
    explicacion: 'El policía investigador es el encargado de la investigación en campo, coordinando todas las actividades necesarias para recolectar evidencia y esclarecer los hechos.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 89,
    pregunta: '¿Cuál es el rol del Policía Investigador como asesor probatorio?',
    opciones: ['Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'En coordinación con el Ministerio Público, realiza las actividades necesarias para la delimitación del plan de investigación.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.'],
    correcta: 1,
    explicacion: 'El policía investigador asesora al fiscal en materia probatoria, asegurando que la evidencia recolectada sea útil y pertinente para la teoría del caso.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 90,
    pregunta: '¿Cuál es el rol del Policía Investigador como testigo en juicio?',
    opciones: ['Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Da testimonio ante el tribunal sobre los actos de investigación realizados y la evidencia recolectada durante la investigación.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.'],
    correcta: 2,
    explicacion: 'El policía investigador debe estar preparado para testificar en juicio oral sobre sus hallazgos, procedimientos y la cadena de custodia de la evidencia.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 91,
    pregunta: '¿Cuál es el rol del Perito como especialista?',
    opciones: ['Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.', 'Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Desarrolla su pericia en campo o en el laboratorio, aportando los elementos técnicos científicos que le sirvan al policía para la investigación y al Ministerio Público para su teoría del caso.'],
    correcta: 3,
    explicacion: 'El perito aplica sus conocimientos científicos y técnicos para analizar la evidencia y proporcionar conclusiones objetivas que apoyen la investigación.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 92,
    pregunta: '¿Cuál es el rol del Perito como asesor técnico en el proceso?',
    opciones: ['Expone ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, tendiente a obtener la sentencia condenatoria para el o los acusados.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.', 'Desde la audiencia inicial hasta la etapa intermedia, brinda asesoría de los aspectos técnicos-científicos al Agente del Ministerio Público o Fiscal y al Policía de Investigación.'],
    correcta: 3,
    explicacion: 'El perito asesora técnicamente durante todo el proceso penal, asegurando que los aspectos científicos de la evidencia sean correctamente interpretados y presentados.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Roles de Intervinientes'
  },
  {
    id: 93,
    pregunta: '¿Cuáles son las etapas del procesamiento de la escena?',
    opciones: ['Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.'],
    correcta: 1,
    explicacion: 'El procesamiento de la escena sigue un protocolo estructurado en tres fases: preparación (antes), ejecución (durante) y cierre (después), cada una con actividades específicas.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 94,
    pregunta: '¿Qué actividades se realizan en la fase "Antes" del procesamiento de la escena?',
    opciones: ['Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.'],
    correcta: 0,
    explicacion: 'Antes de llegar a la escena, el equipo debe asegurarse de tener todo el equipo necesario, recibir la información del caso y trasladarse al lugar de manera organizada.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 95,
    pregunta: '¿Qué actividades se realizan en la fase "Durante" del procesamiento de la escena?',
    opciones: ['Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.'],
    correcta: 1,
    explicacion: 'La fase "Durante" es la más extensa e incluye todas las actividades de documentación, búsqueda y procesamiento de la evidencia en la escena del crimen.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 96,
    pregunta: '¿Qué actividades se realizan en la fase "Después" del procesamiento de la escena?',
    opciones: ['Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.'],
    correcta: 3,
    explicacion: 'La fase "Después" asegura que no se haya pasado por alto ninguna evidencia y que todos los indicios sean correctamente trasladados y enviados para su análisis.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 97,
    pregunta: '¿Cuáles son los pasos del método científico aplicado a la criminalística?',
    opciones: ['1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.', 'En la observación de hechos, fenómenos e indicios, se utilizan los 5 sentidos para obtener información indiciaria útil para buscar la razón de lo que se quiere.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.', '¿Qué?, ¿Quién?, ¿Cómo?, ¿Cuándo?, ¿Dónde?, ¿Con qué? y ¿Por qué? sucedieron los hechos.'],
    correcta: 0,
    explicacion: 'El método científico en criminalística permite comprobar o descubrir fenómenos y establecer conclusiones de un caso concreto, aplicando principios inductivos, criterios deductivos y conceptos comprobados.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Método Científico'
  },
  {
    id: 98,
    pregunta: '¿Cuáles son las preguntas básicas de toda investigación criminal?',
    opciones: ['¿Qué?, ¿Quién?, ¿Cómo?, ¿Cuándo?, ¿Dónde?, ¿Con qué? y ¿Por qué? sucedieron los hechos.', 'En la observación de hechos, fenómenos e indicios, se utilizan los 5 sentidos para obtener información indiciaria útil para buscar la razón de lo que se quiere.', '1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.'],
    correcta: 0,
    explicacion: 'Estas siete preguntas fundamentales guían la investigación criminal. El analista del lugar debe aplicar el método científico para dar respuesta a estas interrogantes y reconstruir la verdad histórica.',
    nivel: 'Básico',
    tema: 'Procedimientos - Método Científico'
  },
  {
    id: 99,
    pregunta: '¿Cómo se aplica el método científico en la criminalística?',
    opciones: ['En la observación de hechos, fenómenos e indicios, se utilizan los 5 sentidos para obtener información indiciaria útil para buscar la razón de lo que se quiere.', '¿Qué?, ¿Quién?, ¿Cómo?, ¿Cuándo?, ¿Dónde?, ¿Con qué? y ¿Por qué? sucedieron los hechos.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.', '1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.'],
    correcta: 2,
    explicacion: 'El método científico es útil para comprobar o descubrir fenómenos y establecer conclusiones de un caso concreto, aplicando los cinco pasos apoyados por principios inductivos, criterios deductivos y conceptos comprobados.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Método Científico'
  },
  {
    id: 100,
    pregunta: '¿Qué papel juega la observación en el método científico aplicado a la criminalística?',
    opciones: ['1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.', '¿Qué?, ¿Quién?, ¿Cómo?, ¿Cuándo?, ¿Dónde?, ¿Con qué? y ¿Por qué? sucedieron los hechos.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.', 'En la observación de hechos, fenómenos e indicios, se utilizan los 5 sentidos para obtener información indiciaria útil para buscar la razón de lo que se quiere.'],
    correcta: 3,
    explicacion: 'La acción de la observación puede considerarse como una información deliberada, sistemática y dirigida hacia un objetivo firme y definido, encaminado a proporcionar el conocimiento de lo que se busca.',
    nivel: 'Básico',
    tema: 'Procedimientos - Método Científico'
  },
  {
    id: 101,
    pregunta: '¿Qué es el planteamiento del problema en el método científico criminalístico?',
    opciones: ['Se circunscribe a interrogantes establecidas provenientes de los hechos, fenómenos o indicios observados, formulando preguntas encaminadas a plantear el problema en forma objetiva.', '¿Qué?, ¿Quién?, ¿Cómo?, ¿Cuándo?, ¿Dónde?, ¿Con qué? y ¿Por qué? sucedieron los hechos.', '1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.'],
    correcta: 0,
    explicacion: 'Las preguntas clave son: ¿Qué sucedió?, ¿Cómo sucedió?, ¿Dónde sucedió?, ¿Cuándo sucedió?, ¿Con qué se realizó?, ¿Por qué sucedió? y ¿Quién realizó el hecho?',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Método Científico'
  },
  {
    id: 102,
    pregunta: '¿Cuáles son los actos de investigación que NO requieren autorización del Juez de control según el CNPP?',
    opciones: ['Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Es un acto de investigación que no requiere autorización judicial, consistente en la observación y documentación del lugar donde ocurrió el evento delictivo o donde fue encontrado el cadáver.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.'],
    correcta: 3,
    explicacion: 'El CNPP artículo 251 establece estos actos como aquellos que no requieren control judicial previo por no afectar derechos fundamentales de manera significativa.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 103,
    pregunta: '¿Cuáles son los actos de investigación que requieren autorización del Juez de control según el CNPP?',
    opciones: ['Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Es un acto de investigación que no requiere autorización judicial, consistente en la observación y documentación del lugar donde ocurrió el evento delictivo o donde fue encontrado el cadáver.'],
    correcta: 0,
    explicacion: 'El CNPP artículo 252 establece estos actos como aquellos que requieren control judicial previo por afectar derechos fundamentales como la privacidad, integridad física y propiedad.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 104,
    pregunta: '¿Qué es la inspección del lugar del hecho o del hallazgo?',
    opciones: ['Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Es un acto de investigación que no requiere autorización judicial, consistente en la observación y documentación del lugar donde ocurrió el evento delictivo o donde fue encontrado el cadáver.'],
    correcta: 3,
    explicacion: 'Esta inspección es el primer acto de investigación en la escena del crimen y permite recabar información visual directa sobre las circunstancias del hecho.',
    nivel: 'Básico',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 105,
    pregunta: '¿Qué es la inspección de personas en el contexto de actos de investigación?',
    opciones: ['Es un acto de investigación que no requiere autorización judicial, consistente en el examen visual de una persona para detectar evidencias relacionadas con el hecho delictivo.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.'],
    correcta: 0,
    explicacion: 'La inspección de personas permite detectar lesiones, manchas, objetos o cualquier evidencia física en el cuerpo de una persona relacionada con la investigación.',
    nivel: 'Básico',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 106,
    pregunta: '¿Qué es la revisión corporal como acto de investigación?',
    opciones: ['Es un acto que no requiere autorización judicial, consistente en el examen minucioso del cuerpo de una persona para buscar evidencias relacionadas con el delito.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.'],
    correcta: 0,
    explicacion: 'La revisión corporal es más exhaustiva que la inspección de personas y puede incluir la revisión de vestimenta y pertenencias. No requiere autorización judicial según el CNPP.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 107,
    pregunta: '¿Qué es el levantamiento e identificación de cadáver?',
    opciones: ['Es un acto de investigación que no requiere autorización judicial, consistente en la documentación, recolección y traslado del cuerpo de la víctima para su posterior análisis forense.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.'],
    correcta: 0,
    explicacion: 'El levantamiento del cadáver incluye la documentación fotográfica, la descripción de la posición, la búsqueda de evidencias en el cuerpo y su embalaje para traslado al anfiteatro.',
    nivel: 'Básico',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 108,
    pregunta: '¿Qué es la entrega vigilada como acto de investigación?',
    opciones: ['Es un acto que no requiere autorización judicial, consistente en el monitoreo controlado del traslado de objetos ilícitos para identificar a los responsables.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.'],
    correcta: 0,
    explicacion: 'La entrega vigilada se realiza en el marco de una investigación y en los términos que establezcan los protocolos emitidos por el Procurador.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 109,
    pregunta: '¿Qué es la exhumación de cadáveres como acto de investigación?',
    opciones: ['Es un acto que requiere autorización del Juez de control, consistente en la extracción de un cadáver de su lugar de sepultura para realizar análisis forenses adicionales.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.'],
    correcta: 0,
    explicacion: 'La exhumación requiere autorización judicial porque afecta derechos fundamentales relacionados con el respeto a los muertos y la propiedad de las sepulturas.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 110,
    pregunta: '¿Qué son las órdenes de cateo?',
    opciones: ['Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Son actos de investigación que requieren autorización del Juez de control, consistentes en el ingreso y registro de un lugar cerrado para buscar evidencias relacionadas con un delito.'],
    correcta: 3,
    explicacion: 'Las órdenes de cateo requieren autorización judicial porque afectan el derecho a la inviolabilidad del domicilio. Deben estar debidamente fundamentadas y especificar el lugar y objetos a buscar.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 111,
    pregunta: '¿Qué es la intervención de comunicaciones privadas como acto de investigación?',
    opciones: ['Es un acto que requiere autorización del Juez de control, consistente en la interceptación legal de comunicaciones privadas y correspondencia.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.'],
    correcta: 0,
    explicacion: 'La intervención de comunicaciones requiere autorización judicial porque afecta el derecho fundamental a la privacidad de las comunicaciones. Solo se autoriza en delitos graves.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 112,
    pregunta: '¿Qué es la toma de muestras de fluido corporal como acto de investigación?',
    opciones: ['Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Requiere autorización judicial cuando la persona requerida se niegue a proporcionar la muestra, excepto si es la víctima u ofendido.'],
    correcta: 3,
    explicacion: 'La toma de muestras de fluido corporal, vello, cabello o extracciones de sangre afecta la integridad física de la persona, por lo que requiere control judicial si hay negativa.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 113,
    pregunta: '¿Qué es el reconocimiento o examen físico de una persona?',
    opciones: ['Requiere autorización judicial cuando la persona se niegue a ser examinada. Consiste en el examen físico detallado de una persona para buscar evidencias.', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Exhumación de cadáveres, órdenes de cateo, intervención de comunicaciones privadas y correspondencia, toma de muestras de fluido corporal cuando la persona se niega, y reconocimiento físico cuando la persona se niega a ser examinada.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.'],
    correcta: 0,
    explicacion: 'El examen físico puede incluir la revisión de lesiones, marcas, tatuajes o cualquier característica física relevante para la investigación. Si la persona se niega, se necesita orden judicial.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Actos de Investigación'
  },
  {
    id: 114,
    pregunta: '¿Cuáles son las actividades básicas de la inspección técnica al cadáver?',
    opciones: ['Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Asegurar las manos y pies de la víctima en bolsas de papel limpias, embalar el cuerpo en una bolsa para cadáver, y después de levantar el cadáver, buscar evidencia y documentar la superficie sobre la que se encontró.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.'],
    correcta: 1,
    explicacion: 'Estas actividades se realizan de manera sistemática para asegurar que toda la evidencia relacionada con el cadáver sea correctamente documentada y preservada.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 115,
    pregunta: '¿Qué actividades de documentación se realizan durante la inspección técnica al cadáver?',
    opciones: ['Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Asegurar las manos y pies de la víctima en bolsas de papel limpias, embalar el cuerpo en una bolsa para cadáver, y después de levantar el cadáver, buscar evidencia y documentar la superficie sobre la que se encontró.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.'],
    correcta: 3,
    explicacion: 'La documentación completa de la escena es esencial para la investigación. Incluye la descripción escrita, el croquis o plano, y las fotografías que capturan todos los detalles relevantes.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 116,
    pregunta: '¿Qué evidencia física debe documentarse y asegurarse en el cadáver?',
    opciones: ['Asegurar las manos y pies de la víctima en bolsas de papel limpias, embalar el cuerpo en una bolsa para cadáver, y después de levantar el cadáver, buscar evidencia y documentar la superficie sobre la que se encontró.', 'Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.'],
    correcta: 1,
    explicacion: 'Toda esta evidencia debe ser documentada y asegurada antes del levantamiento del cadáver para evitar su pérdida o contaminación.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 117,
    pregunta: '¿Cómo debe realizarse el levantamiento y embalaje del cuerpo de la víctima?',
    opciones: ['Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.', 'Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Asegurar las manos y pies de la víctima en bolsas de papel limpias, embalar el cuerpo en una bolsa para cadáver, y después de levantar el cadáver, buscar evidencia y documentar la superficie sobre la que se encontró.'],
    correcta: 3,
    explicacion: 'El embalaje correcto del cuerpo preserva la evidencia como fibras, pelos y fluidos. Las bolsas de papel en manos y pies evitan la pérdida de evidencia traza.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 118,
    pregunta: '¿Qué es el control de riesgos en la inspección técnica al cadáver?',
    opciones: ['Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.', 'Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Verificar que el lugar es seguro, verificar o implementar acordonamientos para restringir el acceso al lugar, y emplear el equipo de seguridad personal.'],
    correcta: 3,
    explicacion: 'El control de riesgos es la primera prioridad al llegar a la escena. Garantizar la seguridad del personal y la preservación de la escena es fundamental antes de iniciar cualquier otra actividad.',
    nivel: 'Básico',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 119,
    pregunta: '¿Qué es la confirmación de la muerte en la escena?',
    opciones: ['Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Verificar la muerte de la víctima preferentemente a través del personal adecuado, documentando la identidad de quien la lleva a cabo.'],
    correcta: 3,
    explicacion: 'La confirmación de la muerte debe realizarla personal médico calificado. Los signos clásicos son pérdida de función cerebral, circulatoria y respiratoria.',
    nivel: 'Básico',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 120,
    pregunta: '¿Qué es la integridad del lugar y de las evidencias durante la inspección técnica?',
    opciones: ['Minimizar el riesgo de pérdida o contaminación debida a personas, animales o condiciones ambientales, y anticipar si es necesario el levantamiento del cuerpo o la recolección de indicios.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.'],
    correcta: 0,
    explicacion: 'Preservar la integridad de la escena y la evidencia es fundamental para garantizar que la investigación sea válida y que la evidencia sea admisible en juicio.',
    nivel: 'Básico',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 121,
    pregunta: '¿Qué es la observación preliminar en la inspección técnica al cadáver?',
    opciones: ['Identificar evidencia visible y documentar y priorizar la recolección de evidencia frágil.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.', 'Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.'],
    correcta: 0,
    explicacion: 'La observación preliminar permite identificar rápidamente la evidencia más vulnerable que podría perderse o degradarse, priorizando su documentación y recolección.',
    nivel: 'Básico',
    tema: 'Procedimientos - Inspección Técnica al Cadáver'
  },
  {
    id: 122,
    pregunta: '¿Qué es la planimetría forense?',
    opciones: ['Es la representación gráfica y métrica de un espacio de terreno visto desde un lateral, que permite representar alturas de los elementos en la escena.', 'Es la representación gráfica y métrica de un espacio de terreno visto desde arriba (vista en planta), utilizada para documentar la escena del crimen.', 'Porque es la proyección más conveniente y prudente para representar la escena, mostrando todos los elementos desde arriba como si se viera desde un dron.', 'Vista en alzado (de frente), vista en planta (desde arriba) y vista de perfil (desde un lateral).'],
    correcta: 1,
    explicacion: 'La planimetría permite representar la escena en vista en planta, como si se viera desde un dron. Es la forma más conveniente y prudente de representar la escena, mostrando la distribución de los elementos.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Planimetría Forense'
  },
  {
    id: 123,
    pregunta: '¿Qué es la altimetría forense?',
    opciones: ['Es la representación gráfica y métrica de un espacio de terreno visto desde arriba (vista en planta), utilizada para documentar la escena del crimen.', 'Es la representación gráfica y métrica de un espacio de terreno visto desde un lateral, que permite representar alturas de los elementos en la escena.', 'Vista en alzado (de frente), vista en planta (desde arriba) y vista de perfil (desde un lateral).', 'Porque es la proyección más conveniente y prudente para representar la escena, mostrando todos los elementos desde arriba como si se viera desde un dron.'],
    correcta: 1,
    explicacion: 'La altimetría complementa a la planimetría cuando se necesita representar la altura de elementos como manchas de sangre en paredes. Se usa cuando la vista en planta no es suficiente para representar la escena.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Planimetría Forense'
  },
  {
    id: 124,
    pregunta: '¿Cuáles son las tres vistas para representar una escena?',
    opciones: ['Es la representación gráfica y métrica de un espacio de terreno visto desde arriba (vista en planta), utilizada para documentar la escena del crimen.', 'Vista en alzado (de frente), vista en planta (desde arriba) y vista de perfil (desde un lateral).', 'Porque es la proyección más conveniente y prudente para representar la escena, mostrando todos los elementos desde arriba como si se viera desde un dron.', 'Es la representación gráfica y métrica de un espacio de terreno visto desde un lateral, que permite representar alturas de los elementos en la escena.'],
    correcta: 1,
    explicacion: 'La vista en alzado muestra el elemento de frente. La vista de perfil muestra el elemento desde un lateral (derecho o izquierdo). La vista en planta muestra el elemento desde arriba. La altimetría se puede expresar tanto en alzado como en perfil.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Planimetría Forense'
  },
  {
    id: 125,
    pregunta: '¿Por qué se usa principalmente la vista en planta en la planimetría forense?',
    opciones: ['Vista en alzado (de frente), vista en planta (desde arriba) y vista de perfil (desde un lateral).', 'Es la representación gráfica y métrica de un espacio de terreno visto desde un lateral, que permite representar alturas de los elementos en la escena.', 'Es la representación gráfica y métrica de un espacio de terreno visto desde arriba (vista en planta), utilizada para documentar la escena del crimen.', 'Porque es la proyección más conveniente y prudente para representar la escena, mostrando todos los elementos desde arriba como si se viera desde un dron.'],
    correcta: 3,
    explicacion: 'La vista en planta permite ver la distribución espacial de todos los elementos de la escena. Sin embargo, cuando hay elementos en paredes (como manchas de sangre a cierta altura), se complementa con la altimetría.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Planimetría Forense'
  },
  {
    id: 126,
    pregunta: '¿Qué es el croquis de la escena?',
    opciones: ['Es el registro visual detallado de la escena, los indicios y el cadáver, realizado mediante fotografías que siguen un orden específico y protocolos técnicos.', 'Es el registro en video del lugar de los hechos, que complementa la documentación fotográfica y escrita, permitiendo capturar la escena en movimiento.', 'Es la disciplina que utiliza los dientes para la identificacion de personas, especialmente cuando el cuerpo esta carbonizado, esqueletizado o en avanzado estado de putrefaccion.', 'Es un dibujo a mano alzada que representa la distribución del lugar de los hechos, incluyendo la ubicación de los indicios y las medidas correspondientes.'],
    correcta: 3,
    explicacion: 'El croquis es parte de la documentación escrita de la escena y debe incluir las medidas y distancias entre los elementos para permitir la reconstrucción precisa de los hechos.',
    nivel: 'Básico',
    tema: 'Procedimientos - Documentación de Escena'
  },
  {
    id: 127,
    pregunta: '¿Qué es la documentación fotográfica en la escena del crimen?',
    opciones: ['Es el registro en video del lugar de los hechos, que complementa la documentación fotográfica y escrita, permitiendo capturar la escena en movimiento.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.', 'Es el registro visual detallado de la escena, los indicios y el cadáver, realizado mediante fotografías que siguen un orden específico y protocolos técnicos.', 'Es un dibujo a mano alzada que representa la distribución del lugar de los hechos, incluyendo la ubicación de los indicios y las medidas correspondientes.'],
    correcta: 2,
    explicacion: 'La documentación fotográfica incluye vistas generales, de conjunto, de detalle y de relación. Debe realizarse antes de cualquier manipulación de la escena y siguiendo parámetros técnicos específicos.',
    nivel: 'Básico',
    tema: 'Procedimientos - Documentación de Escena'
  },
  {
    id: 128,
    pregunta: '¿Qué es la documentación videográfica en la escena del crimen?',
    opciones: ['Es un dibujo a mano alzada que representa la distribución del lugar de los hechos, incluyendo la ubicación de los indicios y las medidas correspondientes.', 'Es el registro en video del lugar de los hechos, que complementa la documentación fotográfica y escrita, permitiendo capturar la escena en movimiento.', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.', 'Es el registro visual detallado de la escena, los indicios y el cadáver, realizado mediante fotografías que siguen un orden específico y protocolos técnicos.'],
    correcta: 1,
    explicacion: 'La videografía forense permite documentar la escena de manera dinámica, mostrando las relaciones espaciales entre los elementos y el contexto general del lugar.',
    nivel: 'Básico',
    tema: 'Procedimientos - Documentación de Escena'
  },
  {
    id: 129,
    pregunta: '¿Qué es el acordonamiento en la escena del crimen?',
    opciones: ['Es la delimitación física del perímetro del lugar de los hechos para restringir el acceso y preservar la integridad de la escena y las evidencias.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.'],
    correcta: 0,
    explicacion: 'El acordonamiento es el primer paso al llegar a la escena. Debe ser lo suficientemente amplio para incluir todas las áreas potencialmente relevantes y evitar la contaminación.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 130,
    pregunta: '¿Qué es el puesto de mando en la escena del crimen?',
    opciones: ['Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Es un área designada fuera del perímetro acordonado donde se coordinan las actividades de investigación y se reúne el personal interviniente.'],
    correcta: 3,
    explicacion: 'El puesto de mando sirve como centro de coordinación para la investigación, donde se toman decisiones, se asignan tareas y se documenta el progreso del procesamiento de la escena.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 131,
    pregunta: '¿Qué es el manejo de testigos en la escena del crimen?',
    opciones: ['Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Es el proceso de identificar, entrevistar y separar a los testigos presentes en la escena para obtener información sin contaminación entre testimonios.', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.'],
    correcta: 1,
    explicacion: 'Los testigos deben ser separados para evitar que coordinen sus versiones. Se debe obtener su información de contacto y una declaración inicial de lo que vieron u oyeron.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 132,
    pregunta: '¿Qué es la evaluación inicial en el procesamiento de la escena?',
    opciones: ['Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Es la valoración preliminar de la escena para determinar la naturaleza del evento, los recursos necesarios y las prioridades de la investigación.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).'],
    correcta: 2,
    explicacion: 'La evaluación inicial permite al investigador principal determinar el alcance de la investigación, los peritos necesarios y las prioridades para el procesamiento de la escena.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 133,
    pregunta: '¿Qué es la reunión final de evaluación en el procesamiento de la escena?',
    opciones: ['Es la reunión que se realiza después de completar el procesamiento de la escena para evaluar el trabajo realizado y asegurar que no se haya omitido ninguna evidencia.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.'],
    correcta: 0,
    explicacion: 'En la reunión final se revisa todo el trabajo realizado, se confirma que toda la evidencia ha sido recolectada y documentada, y se planifica el traslado de personal e indicios.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 134,
    pregunta: '¿Qué es el recorrido final del lugar de los hechos?',
    opciones: ['Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Es la inspección final del lugar después de completar el procesamiento, para verificar que no se haya dejado ninguna evidencia o equipo en la escena.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).'],
    correcta: 1,
    explicacion: 'El recorrido final es el último paso antes de abandonar la escena. Permite asegurar que todo el personal y equipo ha sido retirado y que no quedan evidencias sin recolectar.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 135,
    pregunta: '¿Qué es el traslado de personal e indicios después del procesamiento?',
    opciones: ['Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.', 'Es el proceso de transportar de manera segura al personal y los indicios recolectados desde la escena hasta las instalaciones adecuadas para su análisis.'],
    correcta: 3,
    explicacion: 'El traslado debe realizarse manteniendo la cadena de custodia y asegurando que los indicios no se contaminen, dañen o pierdan durante el transporte.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 136,
    pregunta: '¿Qué es el envío de indicios y solicitudes al laboratorio?',
    opciones: ['Antes (verificación de equipos, aviso, transporte), Durante (acordonamiento, control de accesos, manejo de testigos, puesto de mando, documentación escrita, fotográfica y videográfica, búsqueda de indicios, procesamiento, entrega de indicios), y Después (reunión final, recorrido final, traslado, envío de indicios).', 'Acordonamiento, documentación escrita, croquis de escena, documentación fotográfica, documentación videográfica, búsqueda de indicios, procesamiento de indicios, control de accesos, manejo de testigos, puesto de mando, evaluación inicial y entrega de indicios.', 'Es el proceso de remitir los indicios recolectados al laboratorio forense junto con las solicitudes de análisis específicas para cada tipo de evidencia.', 'Verificación de equipos y suministros, aviso y recepción de la información, y transporte al lugar.'],
    correcta: 2,
    explicacion: 'Cada indicio debe ser enviado con una solicitud clara del tipo de análisis requerido, manteniendo la cadena de custodia y asegurando que el laboratorio reciba la evidencia en condiciones óptimas.',
    nivel: 'Básico',
    tema: 'Procedimientos - Procesamiento de Escena'
  },
  {
    id: 137,
    pregunta: '¿Qué es el informe pericial vehicular?',
    opciones: ['Procedimiento General de Criminalística de Campo, Procedimiento de Inspección a Vehículo y Procedimiento de Documentación Fotográfica.', 'Es la disciplina que estudia los efectos de las sustancias toxicas en el organismo humano, con fines de investigacion judicial.', 'Es el documento técnico que describe los resultados de la inspección realizada a un vehículo relacionado con un hecho delictivo, incluyendo documentación descriptiva y fotográfica.', 'Indica que la victima recibio el disparo de frente mientras estaba de pie o sentada. La sangre salio hacia atras (backspatter) impactando la pared, y luego la victima cayo hacia atras en posicion dorsal.'],
    correcta: 2,
    explicacion: 'El informe pericial vehicular sigue un formato específico que incluye datos del cliente, motivación de la inspección, método utilizado, detalles de la inspección, declaración de resultados, observaciones y disposición final de indicios.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Informe Pericial Vehicular'
  },
  {
    id: 138,
    pregunta: '¿Qué datos debe contener la leyenda o formato de información de caso en una inspección?',
    opciones: ['Número único de caso, número interno de caso, fecha de emisión, nombre del cliente, dirección del cliente y motivación de la inspección.', 'Numero de caso, perito actuante, solicitante, motivacion, metodologia, descripcion de la evidencia, resultados, discusion, conclusiones, fecha y firma.', 'Es el documento tecnico-cientifico donde el perito expone los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia.', 'Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.'],
    correcta: 0,
    explicacion: 'La leyenda es el primer documento que se fotografía al iniciar la diligencia. Contiene la información básica del caso y establece el registro oficial del inicio de la pericia.',
    nivel: 'Básico',
    tema: 'Procedimientos - Informe Pericial'
  },
  {
    id: 139,
    pregunta: '¿Qué métodos se utilizan en una inspección pericial vehicular?',
    opciones: ['Procedimiento General de Criminalística de Campo, Procedimiento de Inspección a Vehículo y Procedimiento de Documentación Fotográfica.', 'Es un acto de investigación que no requiere autorización judicial, consistente en la documentación, recolección y traslado del cuerpo de la víctima para su posterior análisis forense.', 'Es un sistema de escaneo láser 3D que captura la escena del crimen con alta precisión milimétrica, permitiendo la reconstrucción virtual y el análisis de patrones de manchas de sangre.', 'Es el documento técnico que describe los resultados de la inspección realizada a un vehículo relacionado con un hecho delictivo, incluyendo documentación descriptiva y fotográfica.'],
    correcta: 0,
    explicacion: 'Estos métodos estandarizados aseguran que la inspección vehicular sea completa, sistemática y documentada adecuadamente para su uso en el proceso judicial.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Informe Pericial Vehicular'
  },
  {
    id: 140,
    pregunta: '¿Cómo se realiza la documentación fotográfica de un vehículo en una inspección?',
    opciones: ['Se toman fotografías siguiendo las manecillas del reloj: parte frontal, lateral izquierdo, parte trasera, lateral derecho, interior delantero e interior trasero, con acercamientos a detalles relevantes.', 'Se compone de WMI (Identificador Mundial de Fabricante), VDS (Características del Vehículo) y VIS (Identificación del Vehículo), incluyendo marca, modelo, color, planta de ensamblaje, año del modelo, dígito de control, motor, sistema de restricción y tipo de carrocería.', 'Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.', 'Es un objeto de dimensiones conocidas (generalmente una regla o escala) que se coloca junto al indicio para permitir la medicion precisa en la fotografia.'],
    correcta: 0,
    explicacion: 'La documentación fotográfica sistemática del vehículo permite registrar su estado completo y cualquier evidencia relevante. Se inicia con la parte frontal y se continúa alrededor del vehículo en sentido horario.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Inspección Vehicular'
  },
  {
    id: 141,
    pregunta: '¿Qué es la estructura de un número de serie de vehículo (VIN)?',
    opciones: ['Se toman fotografías siguiendo las manecillas del reloj: parte frontal, lateral izquierdo, parte trasera, lateral derecho, interior delantero e interior trasero, con acercamientos a detalles relevantes.', 'Enfriamiento del cuerpo (algor mortis), rigidez (rigor mortis), livideces (livor mortis) y deshidratacion.', 'Se compone de WMI (Identificador Mundial de Fabricante), VDS (Características del Vehículo) y VIS (Identificación del Vehículo), incluyendo marca, modelo, color, planta de ensamblaje, año del modelo, dígito de control, motor, sistema de restricción y tipo de carrocería.', 'Es el patrón de manchas de sangre resultado del movimiento de una fuente de sangrado activo.'],
    correcta: 2,
    explicacion: 'El VIN es un código único de 17 caracteres que identifica cada vehículo. Su estructura permite conocer el fabricante, características, año y planta de ensamblaje del vehículo.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Inspección Vehicular'
  },
  {
    id: 142,
    pregunta: '¿Qué es la IABPA y cuál es su función?',
    opciones: ['El cadáver se encuentra totalmente suspendido, sin contacto con el suelo.', 'Es el Grupo de Científicos de Trabajo en Análisis de Patrones de Manchas de Sangre, creado en marzo de 2002 en la Academia del FBI, Virginia.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.', 'Es la Asociación Internacional de Analistas de Patrones de Manchas de Sangre, formada el 18 de noviembre de 1983 en Nueva York, bajo la dirección de Herbert MacDonell.'],
    correcta: 3,
    explicacion: 'La IABPA es el máximo organismo a nivel mundial en análisis reconstructivo de rastro de sangre. Se dedica a investigar, capacitar y profundizar en los análisis reconstructivos de rastro de sangre.',
    nivel: 'Intermedio',
    tema: 'Sangre - Asociaciones Internacionales'
  },
  {
    id: 143,
    pregunta: '¿Qué es el SWGSTAIN?',
    opciones: ['Es la fotografia que muestra una vision general de toda la escena, capturando el contexto completo del lugar de los hechos.', 'Es la fotografia que muestra la relacion entre un indicio y su entorno, ubicandolo en el contexto de la escena.', 'Es la Asociación Internacional de Analistas de Patrones de Manchas de Sangre, formada el 18 de noviembre de 1983 en Nueva York, bajo la dirección de Herbert MacDonell.', 'Es el Grupo de Científicos de Trabajo en Análisis de Patrones de Manchas de Sangre, creado en marzo de 2002 en la Academia del FBI, Virginia.'],
    correcta: 3,
    explicacion: 'El SWGSTAIN (Scientific Working Group on Bloodstain Pattern Analysis) es un grupo de científicos que establece estándares y mejores prácticas para el análisis de patrones de manchas de sangre.',
    nivel: 'Intermedio',
    tema: 'Sangre - Asociaciones Internacionales'
  },
  {
    id: 144,
    pregunta: '¿Qué software forense se utiliza para el análisis de patrones de manchas de sangre?',
    opciones: ['HemoSpat, Amped FIVE, FAROZONE y BPA PLATFORM son los principales software forenses para el análisis reconstructivo de patrones de manchas de sangre.', 'Es un sistema de escaneo láser 3D que captura la escena del crimen con alta precisión milimétrica, permitiendo la reconstrucción virtual y el análisis de patrones de manchas de sangre.', 'Es una plataforma de software diseñada específicamente para el análisis automatizado de patrones de manchas de sangre, permitiendo el cálculo de ángulos de impacto, trayectorias y áreas de origen.', 'Es la variante del método espiral que va de adentro hacia afuera, desde el centro del lugar hacia la periferia.'],
    correcta: 0,
    explicacion: 'Estos programas permiten calcular ángulos de impacto, trayectorias y puntos de origen de manera más precisa y rápida que los métodos manuales, facilitando la reconstrucción de la escena. Amped FIVE se especializa en mejora y autenticación de imágenes forenses, FAROZONE es una plataforma de escaneo 3D que captura la escena del crimen con alta precisión, mientras que BPA PLATFORM automatiza el cálculo de patrones de manchas de sangre.',
    nivel: 'Intermedio',
    tema: 'Sangre - Software Forense'
  },
  {
    id: 145,
    pregunta: '¿Qué es el Bluestar en criminalística?',
    opciones: ['Es un reactivo químico utilizado para la detección de sangre latente (no visible) en la escena del crimen, que produce quimioluminiscencia al contacto con la hemoglobina.', 'Se adapta colocando a los investigadores en linea recta a lo ancho de la habitacion, avanzando sistematicamente de un extremo a otro.', 'Es la disciplina que utiliza los dientes para la identificacion de personas, especialmente cuando el cuerpo esta carbonizado, esqueletizado o en avanzado estado de putrefaccion.', 'Producción, intercambio, correspondencia, reconstrucción, probabilidad y certeza.'],
    correcta: 0,
    explicacion: 'El Bluestar es un reactivo costoso (arriba de 100 dólares por dos tabletas en Amazon) que permite detectar sangre que ha sido limpiada o que no es visible a simple vista. Es una prueba de orientación.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Reactivos Forenses'
  },
  {
    id: 146,
    pregunta: '¿Qué son los ejes temáticos de Criminalística Avanzada?',
    opciones: ['Son filamentos textiles que pueden transferirse entre personas, objetos y escenas durante un delito (principio de Locard).', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados. Requiere gafas filtro naranja.', 'Análisis de patrones de manchas de sangre (BPA), procesamiento de vehículos, patrones de marcha, luces alternas (ALS), procesamiento de la escena, cadena de custodia, y juicio oral en el sistema penal acusatorio.'],
    correcta: 3,
    explicacion: 'La Criminalística Avanzada incluye técnicas especializadas como BPA, procesamiento vehicular, luces forenses ALS, y la preparación para el juicio oral, combinando teoría y práctica.',
    nivel: 'Intermedio',
    tema: 'Identificación - Criminalística Avanzada'
  },
  {
    id: 147,
    pregunta: '¿Qué es el juicio oral en el sistema penal acusatorio?',
    opciones: ['Es el interrogatorio realizado por la parte que presento al perito, donde este explica sus calificaciones, los procedimientos realizados, los resultados y las conclusiones.', 'Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.', 'Es la etapa del proceso penal donde se exponen ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, para obtener una sentencia.', 'Es el interrogatorio realizado por la parte contraria despues del directo, con el objetivo de cuestionar la credibilidad del perito, sus metodos o sus conclusiones.'],
    correcta: 2,
    explicacion: 'En el juicio oral, los peritos y policías investigadores deben testificar sobre sus hallazgos y procedimientos. Es la culminación del proceso de investigación criminal.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Juicio Oral'
  },
  {
    id: 148,
    pregunta: '¿Qué es la cadena de custodia?',
    opciones: ['Es el paso 9 del análisis BPA, donde se correlacionan los hallazgos del análisis de sangre con otras evidencias de la escena para una valoración multidisciplinaria.', 'La tension superficial mantiene las moleculas de sangre unidas en forma esferica mientras viaja por el aire, independientemente de la fuerza que la impulse.', 'Es el procedimiento documentado que garantiza la integridad, preservación y trazabilidad de los indicios desde su recolección en la escena hasta su presentación en juicio.', 'Cabello sin raiz (sin bulbo piloso), sangre hemolizada por calor, muestras contaminadas con reactivos quimicos y muestras muy degradadas por el tiempo.'],
    correcta: 2,
    explicacion: 'La cadena de custodia asegura que la evidencia no ha sido alterada, contaminada o manipulada. Cada persona que maneja el indicio debe documentar su nombre, fecha, hora y motivo del manejo.',
    nivel: 'Básico',
    tema: 'Procedimientos - Cadena de Custodia'
  },
  {
    id: 149,
    pregunta: '¿Qué es el principio de que "la parte más redonda es donde empieza la gota"?',
    opciones: ['Es la proyeccion alargada y puntiaguda que se forma en un extremo de la mancha de sangre, indicando la direccion del movimiento de la gota al impactar.', 'La dirección de la trayectoria de la gota. La cola apunta hacia donde se dirigía la gota.', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.', 'Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.'],
    correcta: 2,
    explicacion: 'Cuando una gota impacta una superficie en ángulo, la parte más redonda corresponde al área de contacto inicial, mientras que la parte más alargada (cola) indica la dirección del movimiento.',
    nivel: 'Intermedio',
    tema: 'Sangre - Determinación de Trayectoria'
  },
  {
    id: 150,
    pregunta: '¿Qué ocurre cuando la sangre cae sobre una superficie no absorbente?',
    opciones: ['Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Lo último que se seca es el centro de la gota y la periferia es lo primero que se seca.'],
    correcta: 3,
    explicacion: 'Este fenómeno de secado diferencial es importante para determinar la antigüedad relativa de las manchas de sangre en la escena.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 151,
    pregunta: '¿Qué es el espectro electromagnético?',
    opciones: ['Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Es la distribución energética del conjunto de las ondas electromagnéticas con diferentes longitudes y frecuencias, que se extiende desde rayos Gamma hasta ondas de radio.'],
    correcta: 3,
    explicacion: 'El espectro incluye rayos Gamma (<0.01 nm), rayos X (0.01-10 nm), UV (10-400 nm), luz visible (400-750 nm), infrarrojos (750 nm-1 mm), microondas (1 mm-187 mm) y ondas de radio (>187 mm).',
    nivel: 'Básico',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 152,
    pregunta: '¿Qué es la reflexión especular?',
    opciones: ['Es la reflexión de la luz desde una superficie lisa, donde el ángulo de reflexión es igual al ángulo de incidencia y la luz se refleja de manera uniforme.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.'],
    correcta: 0,
    explicacion: 'La reflexión especular ocurre en superficies pulidas como espejos o vidrio. Es diferente de la reflexión difusa que ocurre en superficies ásperas. Ambos tipos son importantes en la documentación fotográfica forense.',
    nivel: 'Intermedio',
    tema: 'Luces Alternas - ALS'
  },
  {
    id: 153,
    pregunta: '¿Qué es el principio de que "la evidencia física no puede ser intimidada"?',
    opciones: ['El principio de intercambio o de Locard. Establece que todo contacto deja un rastro: el agresor lleva consigo algo de la escena y deja algo suyo en ella.', 'Es un pensamiento de Paul L. Kirk que establece que la evidencia física no olvida, no se sienta intimidada, solo espera ser detectada, conservada, evaluada y explicada.', 'Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'Estipula que ante un crimen, el agente del mismo siempre deja un rastro de evidencias materiales para probar su participación.'],
    correcta: 1,
    explicacion: 'Este principio resalta la objetividad de la evidencia física. A diferencia de los testigos, la evidencia física no miente, no olvida y no puede ser intimidada, lo que la hace especialmente valiosa en la investigación criminal.',
    nivel: 'Básico',
    tema: 'Identificación - Principios de Criminalística'
  },
  {
    id: 154,
    pregunta: '¿Cuáles son las dos funciones principales de la sangre en la investigación criminal?',
    opciones: ['La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Porque la sangre es el indicio más frecuente en escenas violentas, es ampliamente predecible y reproducible bajo condiciones similares, y permite estudiar el desplazamiento de víctima y victimario.', 'Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.'],
    correcta: 0,
    explicacion: 'La sangre tiene una doble utilidad forense: permite identificar a personas a través del ADN y también permite reconstruir los eventos violentos mediante el análisis de patrones de manchas de sangre.',
    nivel: 'Básico',
    tema: 'Sangre - BPA General'
  },
  {
    id: 155,
    pregunta: '¿Qué porcentaje de investigaciones criminales relacionadas con sucesos violentos producen derramamiento de sangre?',
    opciones: ['4.5 a 6 litros (hombre: 5-6L, mujer: 4-5L). La pérdida del 30-40% (1.5-2.5 litros) puede causar shock hipovolémico severo o la muerte.', 'Un gran porcentaje de las investigaciones criminales relacionadas con sucesos violentos se producen derramamiento de sangre originado por la dinámica producida por los actos vinculados al evento.', 'Es el estudio de la victima del delito, analizando sus caracteristicas personales, estilo de vida, relaciones y comportamiento para comprender su rol en el evento criminal.', 'Es el estudio de los insectos y otros artropodos asociados con un cadaver para estimar el tiempo de muerte y determinar si el cuerpo fue movido.'],
    correcta: 1,
    explicacion: 'La sangre es el indicio más frecuente en escenas de violencia. Su análisis permite no solo identificar al donante sino también realizar un estudio objetivo, metódico y verificable del escenario del suceso.',
    nivel: 'Básico',
    tema: 'Sangre - Relevancia Forense'
  },
  {
    id: 156,
    pregunta: '¿Qué información proporciona el análisis de patrones de manchas de sangre para la reconstrucción?',
    opciones: ['Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Porque la sangre es el indicio más frecuente en escenas violentas, es ampliamente predecible y reproducible bajo condiciones similares, y permite estudiar el desplazamiento de víctima y victimario.', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.'],
    correcta: 3,
    explicacion: 'El BPA no solo reconstruye los eventos, sino que también permite descartar hipótesis. Desde una perspectiva cuantitativa, es el indicio más frecuente y puede ser ampliamente predecible y reproducible bajo condiciones similares.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 157,
    pregunta: '¿Por qué el BPA es una de las herramientas más útiles para el estudio del desplazamiento víctima-victimario?',
    opciones: ['Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Porque la sangre es el indicio más frecuente en escenas violentas, es ampliamente predecible y reproducible bajo condiciones similares, y permite estudiar el desplazamiento de víctima y victimario.'],
    correcta: 3,
    explicacion: 'La reproducibilidad de los patrones de sangre bajo condiciones controladas permite a los analistas recrear escenarios y validar sus conclusiones, haciendo del BPA una herramienta científica confiable.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 158,
    pregunta: '¿Qué es el paso a paso del análisis BPA?',
    opciones: ['La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', '1. Asegurar y preservar la escena, 2. Observación preliminar, 3. Documentación fotográfica y fijación escrita y métrica, 4. Marcaje y clasificación inicial de patrones, 5. Medición de manchas seleccionadas, 6. Cálculo de ángulos y trayectorias, 7. Reconstrucción del evento, 8. Control de calidad y análisis crítico, 9. Integración con otras evidencias, 10. Elaboración de informe técnico.', 'Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.'],
    correcta: 2,
    explicacion: 'Este protocolo de 10 pasos asegura un análisis sistemático y científico de los patrones de manchas de sangre, desde la preservación de la escena hasta la elaboración del informe técnico final.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 159,
    pregunta: '¿Qué es el marcaje y clasificación inicial de patrones en BPA?',
    opciones: ['Es el paso 4 del análisis BPA, donde se identifican y etiquetan los diferentes patrones de manchas de sangre en la escena para su posterior análisis.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.'],
    correcta: 0,
    explicacion: 'El marcaje permite organizar el análisis, asignando identificadores únicos a cada patrón o mancha significativa para facilitar su medición, documentación y referencia cruzada.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 160,
    pregunta: '¿Qué es la medición de manchas seleccionadas en BPA?',
    opciones: ['Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Es el paso 5 del análisis BPA, donde se miden las dimensiones (ancho y largo) de las manchas de sangre seleccionadas para calcular los ángulos de impacto.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).'],
    correcta: 2,
    explicacion: 'Las mediciones precisas son fundamentales para el cálculo de ángulos. Se seleccionan manchas con formas elípticas definidas, preferiblemente con ángulos entre 5° y 40° para mayor precisión.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 161,
    pregunta: '¿Qué es el control de calidad y análisis crítico en BPA?',
    opciones: ['Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Es el paso 8 del análisis BPA, donde se revisan y validan los cálculos, mediciones y conclusiones para asegurar la precisión y confiabilidad del análisis.', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).'],
    correcta: 1,
    explicacion: 'El control de calidad incluye la verificación de mediciones, la revisión de cálculos y la validación de las conclusiones por parte de otro analista o mediante métodos alternativos.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 162,
    pregunta: '¿Qué es la integración con otras evidencias en BPA?',
    opciones: ['Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Es el paso 9 del análisis BPA, donde se correlacionan los hallazgos del análisis de sangre con otras evidencias de la escena para una valoración multidisciplinaria.'],
    correcta: 3,
    explicacion: 'El BPA no debe analizarse de forma aislada. Debe integrarse con otras evidencias como balística, huellas, ADN y testimonios para obtener una reconstrucción completa y coherente de los hechos.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 163,
    pregunta: '¿Qué es la elaboración del informe técnico en BPA?',
    opciones: ['Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'La función identificadora (extraer perfil genético para comparar) y la función reconstructora (analizar patrones para reconstruir los eventos).', 'Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.', 'Es el paso final del análisis BPA, donde se documentan todos los hallazgos, cálculos, conclusiones y la metodología utilizada en un informe técnico formal.'],
    correcta: 3,
    explicacion: 'El informe técnico debe ser claro, objetivo y comprensible para personas no especializadas, ya que será presentado como prueba en el proceso judicial.',
    nivel: 'Intermedio',
    tema: 'Sangre - BPA General'
  },
  {
    id: 164,
    pregunta: '¿Qué es el principio de que "no todas las manchas nos permiten hacer un estudio reconstructivo"?',
    opciones: ['Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.', 'Que solo las manchas con forma elíptica definida y ángulo de impacto entre 5° y 40° son útiles para el análisis reconstructivo. Las manchas circulares (90°) no sirven.', 'Porque la relación ancho/largo es aproximadamente 1, y al aplicar la función seno (sen⁻¹(1) = 90°), no es posible determinar la dirección de la trayectoria.'],
    correcta: 2,
    explicacion: 'Las manchas circulares (ángulo de 90°) tienen una relación ancho/largo de 1, lo que no permite determinar dirección. Las manchas muy alargadas (ángulo menor a 5°) son difíciles de medir con precisión.',
    nivel: 'Intermedio',
    tema: 'Sangre - Cálculo de Ángulos'
  },
  {
    id: 165,
    pregunta: '¿Qué es el principio de que "las manchas siempre van a corresponder fundamentalmente a la fuerza que la origina"?',
    opciones: ['Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Que el tipo, tamaño y distribución de las manchas de sangre están determinados por la cantidad de energía o fuerza aplicada durante el evento que las produjo.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.'],
    correcta: 1,
    explicacion: 'La fuerza aplicada determina las características de las manchas. Impactos de alta energía (disparos, golpes contundentes) producen gotas pequeñas y finas. Goteo pasivo produce gotas grandes y uniformes.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 166,
    pregunta: '¿Qué es el principio de que "las gotas de sangre se desplazan en forma de esfera"?',
    opciones: ['Que cuando la sangre viaja por el aire, la tensión superficial hace que adopte una forma esférica, independientemente de la fuerza que la impulse.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.'],
    correcta: 0,
    explicacion: 'La forma esférica es la más estable energéticamente para un líquido en caída libre. Esta propiedad es fundamental para calcular trayectorias y ángulos de impacto.',
    nivel: 'Básico',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 167,
    pregunta: '¿Qué ocurre aproximadamente entre los 20 y 39 minutos después de que la sangre abandona el cuerpo?',
    opciones: ['7.65 m/s aproximadamente.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'El plasma se separa del suero y el componente sanguíneo, formando un anillo claro alrededor de la mancha (mancha de suero).'],
    correcta: 3,
    explicacion: 'Este proceso de separación del suero es un indicador temporal que puede ayudar a estimar el tiempo transcurrido desde el derramamiento de sangre.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 168,
    pregunta: '¿Qué es el principio de que "la sangre de las venas sale burbujeando y la sangre de las arterias sale a presión"?',
    opciones: ['La sangre venosa sale burbujeando (flujo continuo y pasivo), mientras que la sangre arterial sale a presión en forma de chorro (proyectado).', 'La sangre de venas sale burbujeando (flujo continuo), mientras que la sangre de arterias sale a presión en forma de chorro (proyectado).', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.', 'La tension superficial mantiene las moleculas de sangre unidas en forma esferica mientras viaja por el aire, independientemente de la fuerza que la impulse.'],
    correcta: 0,
    explicacion: 'Las arterias transportan sangre a alta presión desde el corazón, por lo que una herida arterial produce un patrón proyectado. Las venas tienen menor presión, produciendo un flujo más pasivo.',
    nivel: 'Básico',
    tema: 'Sangre - Arterial vs Venoso'
  },
  {
    id: 169,
    pregunta: '¿Qué es el principio de que "cuando la gota cae sobre una superficie no absorbente, lo último que se seca es el centro"?',
    opciones: ['Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Que en superficies no absorbentes, la periferia de la gota se seca primero y el centro es lo último en secarse.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.'],
    correcta: 1,
    explicacion: 'Este fenómeno de secado diferencial es útil para determinar la antigüedad relativa de las manchas y puede indicar si múltiples eventos de sangrado ocurrieron en diferentes momentos.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 170,
    pregunta: '¿Qué es el principio de que "la sangre es uniforme en cuanto a su carácter, por lo tanto produce patrones específicos"?',
    opciones: ['Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', 'Que la sangre, al tener propiedades físicas consistentes, produce patrones reproducibles bajo las mismas condiciones, permitiendo su estudio científico.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', '7.65 m/s aproximadamente.'],
    correcta: 1,
    explicacion: 'Esta característica permite que los patrones de manchas de sangre sean ampliamente reproducibles bajo condiciones similares, lo que hace del BPA una herramienta científica confiable.',
    nivel: 'Intermedio',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 171,
    pregunta: '¿Qué es el principio de que "la saliente de una mancha de sangre apunta a la dirección de su recorrido"?',
    opciones: ['Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.', 'La dirección de la trayectoria de la gota. La cola apunta hacia donde se dirigía la gota.', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.', 'Es la proyeccion alargada y puntiaguda que se forma en un extremo de la mancha de sangre, indicando la direccion del movimiento de la gota al impactar.'],
    correcta: 0,
    explicacion: 'Cuando una gota impacta una superficie en ángulo, la parte más redonda es donde comenzó el contacto y la parte puntiaguda (cola) señala hacia dónde se dirigía.',
    nivel: 'Básico',
    tema: 'Sangre - Determinación de Trayectoria'
  },
  {
    id: 172,
    pregunta: '¿Qué es el principio de que "el ángulo de impacto de una mancha de sangre puede ser estimado de acuerdo con su geometría"?',
    opciones: ['sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'Porque la relación ancho/largo es aproximadamente 1, y al aplicar la función seno (sen⁻¹(1) = 90°), no es posible determinar la dirección de la trayectoria.', 'Que solo las manchas con forma elíptica definida y ángulo de impacto entre 5° y 40° son útiles para el análisis reconstructivo. Las manchas circulares (90°) no sirven.'],
    correcta: 1,
    explicacion: 'La fórmula es sen(θ) = ancho/largo. A menor ángulo, más alargada es la mancha. A 90°, la mancha es circular (ancho/largo = 1). Esta relación permite reconstruir trayectorias.',
    nivel: 'Intermedio',
    tema: 'Sangre - Cálculo de Ángulos'
  },
  {
    id: 173,
    pregunta: 'Que son las huellas lofoscopicas?',
    opciones: ['Son las impresiones formadas por las crestas papilares de los dedos, palmas de las manos y plantas de los pies, utilizadas para identificacion de personas.', 'El cadáver se encuentra parcialmente suspendido, con alguna parte del cuerpo en contacto con el suelo.', 'El Dr. Edmond Locard, medico y criminalista frances (1877-1966), quien establecio que todo contacto deja un rastro.', 'Es el metodo manual donde se estiran hilos desde cada mancha de sangre a lo largo del eje mayor, siguiendo el angulo de impacto, hasta que convergen en el punto de origen.'],
    correcta: 0,
    explicacion: 'Las crestas papilares son unicas en cada persona, incluso en gemelos identicos. No cambian a lo largo de la vida, solo se alteran por cicatrices profundas.',
    nivel: 'Basico',
    tema: 'Lofoscopia - General'
  },
  {
    id: 174,
    pregunta: 'Cuales son los principios fundamentales de la lofoscopia?',
    opciones: ['Es un reactivo quimico que produce quimioluminiscencia al oxidarse en presencia de hemoglobina, permitiendo detectar sangre lavada o diluida.', 'Perennidad (no cambian), inmutabilidad (no se modifican) y variabilidad (son unicas en cada individuo).', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.', 'Es la distribución energética del conjunto de ondas electromagnéticas con diferentes longitudes y frecuencias. Las ALS operan en diferentes rangos de este espectro.'],
    correcta: 1,
    explicacion: 'Estos tres principios son la base cientifica de la identificacion dactiloscopica. La perennidad se refiere a que las crestas papilares duran toda la vida. La inmutabilidad a que no cambian de forma. La variabilidad a que no hay dos personas con las mismas huellas.',
    nivel: 'Basico',
    tema: 'Lofoscopia - Principios'
  },
  {
    id: 175,
    pregunta: 'Cuantos tipos de huellas lofoscopicas existen segun su visibilidad?',
    opciones: ['Es la rama que analiza los indicios recolectados en la escena mediante tecnicas cientificas como microscopia, espectrometria, cromatografia y analisis de ADN.', 'Es la representación gráfica y métrica de un espacio de terreno visto desde un lateral, que permite representar alturas de los elementos en la escena.', 'Huellas visibles (positivas, con sangre, tinta, etc.), huellas plasticas (en superficies blandas como masilla, jabon) y huellas latentes (invisibles, requieren revelado).', 'Es un pensamiento de Paul L. Kirk que establece que la evidencia física no olvida, no se sienta intimidada, solo espera ser detectada, conservada, evaluada y explicada.'],
    correcta: 2,
    explicacion: 'Las huellas visibles se forman cuando el dedo esta manchado con alguna sustancia. Las plasticas quedan en superficies moldeables. Las latentes son las mas comunes en escenas del crimen y requieren reactivos quimicos o polvos para ser visualizadas.',
    nivel: 'Intermedio',
    tema: 'Lofoscopia - Tipos'
  },
  {
    id: 176,
    pregunta: 'Cuales son los reactivos mas comunes para revelar huellas latentes?',
    opciones: ['Polvos (negro, blanco, magnetico), cianoacrilato (vapor de super glue), ninhidrina, DFO, nitrato de plata y ardrox.', 'Es un adhesivo que en estado de vapor se adhiere a los residuos de las huellas latentes, formando un deposito solido blanco que revela la huella.', 'Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Es la disciplina que investiga delitos financieros como fraude, lavado de dinero, malversacion y corrupcion mediante el analisis de registros contables.'],
    correcta: 0,
    explicacion: 'Cada reactivo funciona mejor en diferentes superficies: polvos en superficies lisas no porosas, cianoacrilato en plasticos y metales, ninhidrina en papel y superficies porosas, DFO para papel con fluorescencia.',
    nivel: 'Intermedio',
    tema: 'Lofoscopia - Reactivos'
  },
  {
    id: 177,
    pregunta: 'Que es el sistema de clasificacion de Vucetich?',
    opciones: ['Es un pensamiento de Paul L. Kirk que establece que la evidencia física no olvida, no se sienta intimidada, solo espera ser detectada, conservada, evaluada y explicada.', 'Es un sistema de clasificacion dactiloscopica que categoriza las huellas dactilares en cuatro tipos: arco, presilla interna, presilla externa y verticilo.', 'Es un acto que requiere autorización del Juez de control, consistente en la interceptación legal de comunicaciones privadas y correspondencia.', 'Que en superficies no absorbentes, la periferia de la gota se seca primero y el centro es lo último en secarse.'],
    correcta: 1,
    explicacion: 'El sistema de Vucetich es uno de los mas utilizados en Latinoamerica. Clasifica el dibujo dactilar segun la forma de las crestas papilares. Permite organizar y buscar huellas en archivos dactiloscopicos.',
    nivel: 'Intermedio',
    tema: 'Lofoscopia - Clasificación'
  },
  {
    id: 178,
    pregunta: 'Que es la balistica forense?',
    opciones: ['Es la disciplina que estudia las armas de fuego, los proyectiles y los fenomenos relacionados con su funcionamiento, con fines de investigacion criminal.', 'Es la disciplina que determina el origen y causa de un incendio, distinguiendo entre accidentes, fallas electricas e incendios intencionales.', 'Se fotografia con testigo metrico en posicion ortogonal (90 grados), se mide su distancia al piso y a las paredes adyacentes, y se describe su forma, tamano y color.', 'Numero de caso, perito actuante, solicitante, motivacion, metodologia, descripcion de la evidencia, resultados, discusion, conclusiones, fecha y firma.'],
    correcta: 0,
    explicacion: 'La balistica forense se divide en balistica interior (dentro del arma), balistica exterior (trayectoria del proyectil) y balistica de efectos (sobre el cuerpo y objetos).',
    nivel: 'Basico',
    tema: 'Balística - General'
  },
  {
    id: 179,
    pregunta: 'Que es el rayado del canon de un arma de fuego?',
    opciones: ['Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.', 'La conciliacion, la mediacion y la justicia restaurativa.', 'Es el analisis de muestras biologicas para identificar personas mediante perfiles geneticos, basado en la variabilidad de marcadores de ADN.', 'Son las estrías en espiral en el interior del canon que imprimen un giro al proyectil para estabilizarlo. Estas marcas son unicas por arma.'],
    correcta: 3,
    explicacion: 'El numero, direccion, profundidad y angulo de las estrías son caracteristicas individualizantes del arma. Al disparar, el canon deja marcas unicas en el proyectil que permiten vincularlo con el arma.',
    nivel: 'Intermedio',
    tema: 'Balística - Armas'
  },
  {
    id: 180,
    pregunta: 'Que son los residuos de disparo (GSR)?',
    opciones: ['Es el patrón de mancha de sangre resultado de la eyección de un volumen de sangre bajo presión.', 'Es la tecnica analitica que detecta y cuantifica la presencia de plomo, bario y antimonio (elementos caracteristicos de residuos de disparo) en las manos del sospechoso.', 'Son partículas microscopicas de plomo, bario y antimonio que se expulsan al disparar un arma de fuego y se depositan en las manos y ropa del tirador.', 'Arco (las crestas van de un lado a otro formando arco), presilla interna (crestas en forma de lazo abierto hacia la derecha), presilla externa (lazo abierto hacia la izquierda) y verticilo (forma circular o espiral).'],
    correcta: 2,
    explicacion: 'Los GSR (Gun Shot Residue) se analizan mediante microscopia electronica de barrido (SEM-EDX). Su presencia en las manos de una persona indica que disparo un arma de fuego recientemente.',
    nivel: 'Intermedio',
    tema: 'Balística - GSR'
  },
  {
    id: 181,
    pregunta: 'Que es la distancia de disparo y como se determina?',
    opciones: ['El cadáver se encuentra en posición de rodillas con el pecho apoyado en el suelo.', 'Pueden identificar la marca y modelo del zapato, estimar la altura y peso de la persona, determinar la direccion del movimiento y vincular a un sospechoso con la escena.', 'Son partículas microscopicas de plomo, bario y antimonio que se expulsan al disparar un arma de fuego y se depositan en las manos y ropa del tirador.', 'Es la distancia entre el arma y el blanco al momento del disparo. Se determina analizando el patron de tatuaje, quemadura y halo de contorno en la herida.'],
    correcta: 3,
    explicacion: 'Las distancias se clasifican en: contacto (el canon toca el cuerpo), corta distancia (menos de 30 cm), media distancia (30 cm a 1 m) y larga distancia (mas de 1 m). Cada una produce un patron caracteristico.',
    nivel: 'Intermedio',
    tema: 'Balística - Distancia'
  },
  {
    id: 182,
    pregunta: 'Que es la medicina legal forense?',
    opciones: ['En el arrastre, un objeto se mueve a través de una mancha de sangre ya existente y húmeda. En el deslizamiento, una superficie con sangre se transfiere a otra superficie, indicando movimiento relativo entre ambas.', 'Es la especialidad medica que aplica los conocimientos de la medicina al derecho, auxiliando a la administracion de justicia.', 'Es la fotografia que muestra una vision general de toda la escena, capturando el contexto completo del lugar de los hechos.', 'Se toman fotografías siguiendo las manecillas del reloj: parte frontal, lateral izquierdo, parte trasera, lateral derecho, interior delantero e interior trasero, con acercamientos a detalles relevantes.'],
    correcta: 1,
    explicacion: 'La medicina legal forense abarca la determinacion de causa de muerte, estimacion de tiempo de muerte, analisis de lesiones, identificacion de personas y evaluacion de dano corporal.',
    nivel: 'Basico',
    tema: 'Medicina Legal - General'
  },
  {
    id: 183,
    pregunta: 'Cuales son los fenomenos cadavericos tempranos?',
    opciones: ['Enfriamiento del cuerpo (algor mortis), rigidez (rigor mortis), livideces (livor mortis) y deshidratacion.', 'Putrefaccion (cromatica, enfisematosa, colicuativa, reductiva), saponificacion (adipocira) y momificacion.', 'Son sustancias inflamables como gasolina, keroseno, alcohol o solventes que se usan para iniciar o propagar un incendio intencional.', 'Es el patrón de mancha de sangre resultado del movimiento de un volumen de sangre sobre una superficie debido a la gravedad o al movimiento del objeto.'],
    correcta: 0,
    explicacion: 'El algor mortis es el enfriamiento gradual del cuerpo hasta alcanzar la temperatura ambiente. El rigor mortis aparece 2-4 horas post mortem. El livor mortis son manchas violaceas en las partes declives del cuerpo.',
    nivel: 'Intermedio',
    tema: 'Medicina Legal - Fenómenos Cadavéricos'
  },
  {
    id: 184,
    pregunta: 'Cuales son los fenomenos cadavericos tardios?',
    opciones: ['Es un reactivo químico utilizado para la detección de sangre latente (no visible) en la escena del crimen, que produce quimioluminiscencia al contacto con la hemoglobina.', 'Es la tecnologia que utiliza escaner laser para crear modelos tridimensionales precisos de la escena del crimen, capturando millones de puntos de medicion.', 'Putrefaccion (cromatica, enfisematosa, colicuativa, reductiva), saponificacion (adipocira) y momificacion.', 'Enfriamiento del cuerpo (algor mortis), rigidez (rigor mortis), livideces (livor mortis) y deshidratacion.'],
    correcta: 2,
    explicacion: 'La putrefaccion pasa por cuatro fases: cromatica (color verdoso), enfisematosa (gases), colicuativa (licuefaccion) y reductiva (esqueletizacion). La saponificacion convierte la grasa en jabon. La momificacion deseca los tejidos.',
    nivel: 'Intermedio',
    tema: 'Medicina Legal - Fenómenos Cadavéricos'
  },
  {
    id: 185,
    pregunta: 'Como se estima el tiempo de muerte?',
    opciones: ['Es la delimitación física del perímetro del lugar de los hechos para restringir el acceso y preservar la integridad de la escena y las evidencias.', 'Lo último que se seca es el centro de la gota y la periferia es lo primero que se seca.', 'Es un acto que requiere autorización del Juez de control, consistente en la extracción de un cadáver de su lugar de sepultura para realizar análisis forenses adicionales.', 'Mediante la evaluacion de la temperatura corporal, rigidez, livideces, contenido gastrico, estado de putrefaccion y entomologia forense.'],
    correcta: 3,
    explicacion: 'Ningun metodo es exacto por si solo. Se deben combinar multiples indicadores para estimar el intervalo post mortem (IPM). La entomologia forense estudia los insectos que colonizan el cadaver.',
    nivel: 'Avanzado',
    tema: 'Medicina Legal - Tiempo de Muerte'
  },
  {
    id: 186,
    pregunta: 'Que es la entomologia forense?',
    opciones: ['Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.', 'Es el estudio de los insectos y otros artropodos asociados con un cadaver para estimar el tiempo de muerte y determinar si el cuerpo fue movido.', 'Documentación por escrito, planimétrica y con fotografías a color de: ubicación, características y condiciones ambientales del lugar, naturaleza y nivel de investigación, ruta de acceso y puesto de mando.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.'],
    correcta: 1,
    explicacion: 'Los insectos colonizan el cadaver en un orden predecible (sucesion entomologica). Conociendo las especies y su estado de desarrollo, se puede estimar el intervalo post mortem con precision.',
    nivel: 'Avanzado',
    tema: 'Entomología Forense - General'
  },
  {
    id: 187,
    pregunta: 'Que es la toxicologia forense?',
    opciones: ['Es la tecnica para determinar el punto de origen de un incendio analizando el patron de carbonización: la madera se carboniza mas profundamente donde el fuego ardid por mas tiempo.', 'Son las elevaciones de la dermis que forman los dibujos caracteristicos en las yemas de los dedos, palmas y plantas de los pies.', 'Se compone de WMI (Identificador Mundial de Fabricante), VDS (Características del Vehículo) y VIS (Identificación del Vehículo), incluyendo marca, modelo, color, planta de ensamblaje, año del modelo, dígito de control, motor, sistema de restricción y tipo de carrocería.', 'Es la disciplina que estudia los efectos de las sustancias toxicas en el organismo humano, con fines de investigacion judicial.'],
    correcta: 3,
    explicacion: 'La toxicologia forense analiza muestras biologicas (sangre, orina, contenido gastrico) para detectar y cuantificar drogas, alcohol, venenos y otras sustancias toxicas.',
    nivel: 'Intermedio',
    tema: 'Toxicología Forense - General'
  },
  {
    id: 188,
    pregunta: 'Que es la alcoholemia y como se mide?',
    opciones: ['Es la concentracion de alcohol en sangre. Se mide en gramos por litro (g/L) o miligramos por litro de aire espirado.', 'Recoleccion, embalaje, rotulacion, transporte, almacenamiento, analisis y disposicion final del indicio.', 'Requiere autorización judicial cuando la persona se niegue a ser examinada. Consiste en el examen físico detallado de una persona para buscar evidencias.', 'Enfriamiento del cuerpo (algor mortis), rigidez (rigor mortis), livideces (livor mortis) y deshidratacion.'],
    correcta: 0,
    explicacion: 'La alcoholemia depende de la cantidad de alcohol ingerido, el peso corporal, el sexo y la velocidad de absorcion. En Panama, el limite legal es 0.08 g/100ml para conductores.',
    nivel: 'Intermedio',
    tema: 'Toxicología Forense - Alcohol'
  },
  {
    id: 189,
    pregunta: 'Que es la documentoscopia?',
    opciones: ['Es el paso 5 del análisis BPA, donde se miden las dimensiones (ancho y largo) de las manchas de sangre seleccionadas para calcular los ángulos de impacto.', 'En coordinación con el Ministerio Público, realiza las actividades necesarias para la delimitación del plan de investigación.', 'Los investigadores, peritos, agentes del Ministerio Público, testigos, víctimas y el presunto agresor.', 'Es la disciplina forense que estudia los documentos para determinar su autenticidad, detectar falsificaciones y establecer su origen.'],
    correcta: 3,
    explicacion: 'La documentoscopia analiza tintas, papeles, sellos, firmas, mecanografia y cualquier elemento de un documento para detectar alteraciones o falsificaciones.',
    nivel: 'Intermedio',
    tema: 'Documentoscopia - General'
  },
  {
    id: 190,
    pregunta: 'Que es la grafoscopia?',
    opciones: ['1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.', 'Son las impresiones formadas por las crestas papilares de los dedos, palmas de las manos y plantas de los pies, utilizadas para identificacion de personas.', 'La investigación finaliza con la valoración cualitativa y cuantitativa de los indicios encontrados en el lugar de los hechos y su relación con el hecho investigado, para determinar una certeza indiscutible.', 'Es la disciplina que estudia la escritura manual para determinar la autoria de un texto o firma.'],
    correcta: 3,
    explicacion: 'La grafoscopia analiza los gestos graficos, presion, velocidad, inclinacion, tamaño y forma de las letras. Ninguna persona puede falsificar perfectamente la escritura de otra.',
    nivel: 'Intermedio',
    tema: 'Documentoscopia - Grafoscopia'
  },
  {
    id: 191,
    pregunta: 'Que es la fotografia de relacion en la escena?',
    opciones: ['Es la fotografia que muestra la relacion entre un indicio y su entorno, ubicandolo en el contexto de la escena.', 'Es un objeto de dimensiones conocidas (generalmente una regla o escala) que se coloca junto al indicio para permitir la medicion precisa en la fotografia.', 'Es la disciplina que estudia los efectos de las sustancias toxicas en el organismo humano, con fines de investigacion judicial.', 'Es la variante del método espiral que va de adentro hacia afuera, desde el centro del lugar hacia la periferia.'],
    correcta: 0,
    explicacion: 'Las fotografias de relacion se toman despues de las vistas generales y antes de los detalles. Muestran el indicio con referencia a elementos cercanos para establecer su posicion exacta.',
    nivel: 'Intermedio',
    tema: 'Fotografía Forense - Técnica'
  },
  {
    id: 192,
    pregunta: 'Que es el testigo metrico en fotografia forense?',
    opciones: ['Es la delimitación física del perímetro del lugar de los hechos para restringir el acceso y preservar la integridad de la escena y las evidencias.', 'Es un objeto de dimensiones conocidas (generalmente una regla o escala) que se coloca junto al indicio para permitir la medicion precisa en la fotografia.', 'Es la fotografia que muestra la relacion entre un indicio y su entorno, ubicandolo en el contexto de la escena.', 'Es la mancha formada por acumulacion de sangre en un material poroso como tela, alfombra o tierra. La sangre es absorbida y se extiende formando una mancha irregular.'],
    correcta: 1,
    explicacion: 'El testigo metrico debe colocarse al mismo nivel que el indicio y en el mismo plano focal. Permite escalar la fotografia para realizar mediciones precisas durante el analisis.',
    nivel: 'Basico',
    tema: 'Fotografía Forense - Técnica'
  },
  {
    id: 193,
    pregunta: 'Cuales son las etapas de la cadena de custodia?',
    opciones: ['Procedimiento General de Criminalística de Campo, Procedimiento de Inspección a Vehículo y Procedimiento de Documentación Fotográfica.', 'Recoleccion, embalaje, rotulacion, transporte, almacenamiento, analisis y disposicion final del indicio.', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.', 'La sangre venosa sale burbujeando (flujo continuo y pasivo), mientras que la sangre arterial sale a presión en forma de chorro (proyectado).'],
    correcta: 1,
    explicacion: 'Cada etapa debe ser documentada con el nombre y firma de la persona responsable, fecha, hora y motivo del manejo. Cualquier interrupcion en la cadena puede invalidar la evidencia.',
    nivel: 'Intermedio',
    tema: 'Cadena de Custodia - Etapas'
  },
  {
    id: 194,
    pregunta: 'Que informacion debe contener el rotulo de embalaje?',
    opciones: ['Numero de caso, numero de indicio, descripcion del contenido, fecha y hora de recoleccion, nombre del recolector, tipo de analisis solicitado y destino del indicio.', 'Es la disciplina que estudia la escritura manual para determinar la autoria de un texto o firma.', 'Porque es la proyección más conveniente y prudente para representar la escena, mostrando todos los elementos desde arriba como si se viera desde un dron.', 'Bolsas de papel (para evidencias secas), bolsas de plastico (para evidencias humedas), frascos de vidrio (para liquidos), cajas de carton (para objetos grandes) y sobres de papel (para documentos).'],
    correcta: 0,
    explicacion: 'El rotulo debe ser claro, legible y resistente a la humedad. Se coloca en el exterior del embalaje sin obstruir otras marcas. La informacion permite la trazabilidad del indicio.',
    nivel: 'Intermedio',
    tema: 'Cadena de Custodia - Embalaje'
  },
  {
    id: 195,
    pregunta: 'Cuales son los tipos de embalaje segun el indicio?',
    opciones: ['Numero de caso, numero de indicio, descripcion del contenido, fecha y hora de recoleccion, nombre del recolector, tipo de analisis solicitado y destino del indicio.', 'Bolsas de papel (para evidencias secas), bolsas de plastico (para evidencias humedas), frascos de vidrio (para liquidos), cajas de carton (para objetos grandes) y sobres de papel (para documentos).', 'Es la disciplina que estudia la escritura manual para determinar la autoria de un texto o firma.', 'La fotografía de la leyenda (formato de información de caso) con la hora de inicio de la diligencia.'],
    correcta: 1,
    explicacion: 'Cada tipo de evidencia requiere un embalaje especifico para preservar su integridad. Las bolsas de papel permiten la respiracion de la evidencia y evitan la condensacion.',
    nivel: 'Intermedio',
    tema: 'Cadena de Custodia - Embalaje'
  },
  {
    id: 196,
    pregunta: 'Cuales son los mecanismos alternos de solucion de controversias en materia penal?',
    opciones: ['La tension superficial mantiene las moleculas de sangre unidas en forma esferica mientras viaja por el aire, independientemente de la fuerza que la impulse.', 'Es la mancha de sangre resultado de la acumulación de sangre líquida en una superficie.', 'La conciliacion, la mediacion y la justicia restaurativa.', 'Putrefaccion (cromatica, enfisematosa, colicuativa, reductiva), saponificacion (adipocira) y momificacion.'],
    correcta: 2,
    explicacion: 'Estos mecanismos buscan resolver el conflicto penal sin llegar a juicio oral, privilegiando la reparacion del dano a la victima y la reinsercion social del imputado.',
    nivel: 'Intermedio',
    tema: 'Proceso Penal - MASC'
  },
  {
    id: 197,
    pregunta: 'Que son las fibras como evidencia forense?',
    opciones: ['Son filamentos textiles que pueden transferirse entre personas, objetos y escenas durante un delito (principio de Locard).', 'Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'Perennidad (no cambian), inmutabilidad (no se modifican) y variabilidad (son unicas en cada individuo).'],
    correcta: 0,
    explicacion: 'Las fibras pueden ser naturales (algodon, lana, seda) o sinteticas (poliester, nylon, acrilico). Su analisis comparativo permite vincular a un sospechoso con la escena o la victima.',
    nivel: 'Intermedio',
    tema: 'Evidencia Traza - Fibras'
  },
  {
    id: 198,
    pregunta: 'Que es la evidencia traza?',
    opciones: ['Polvos (negro, blanco, magnetico), cianoacrilato (vapor de super glue), ninhidrina, DFO, nitrato de plata y ardrox.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Es la ausencia de sangre en una mancha o patrón de sangre por lo demás continuo, causada por un objeto que bloqueó la superficie y luego fue retirado.', 'Son elementos microscopicos como fibras, cabellos, polvos, vidrios y pinturas que se transfieren durante un delito y pueden analizarse para vincular personas, objetos y lugares.'],
    correcta: 3,
    explicacion: 'La evidencia traza es fundamental en criminalistica porque se transfiere involuntariamente (principio de intercambio de Locard). Su analisis requiere instrumental especializado como microscopio y espectrometro.',
    nivel: 'Intermedio',
    tema: 'Evidencia Traza - General'
  },
  {
    id: 199,
    pregunta: 'Como se documenta un vehiculo en la inspeccion pericial?',
    opciones: ['Es la expansion de los vasos sanguineos en las partes declives del cuerpo, causada por la acumulacion de sangre por gravedad, produciendo manchas violaceas.', 'La leyenda o formato de informacion del caso, la solicitud de pericia, el protocolo de inspeccion vehicular, el formato de cadena de custodia y el formato de informe pericial.', 'Se toman fotografias siguiendo las manecillas del reloj: frontal, lateral izquierdo, trasero, lateral derecho, interior delantero, interior trasero, maletero y motor.', 'Es la representación gráfica y métrica de un espacio de terreno visto desde un lateral, que permite representar alturas de los elementos en la escena.'],
    correcta: 2,
    explicacion: 'La documentacion fotografica sistematica permite registrar el estado completo del vehiculo. Se deben incluir acercamientos a detalles relevantes como numeros de serie, abolladuras o manchas.',
    nivel: 'Intermedio',
    tema: 'Inspección Vehicular - Documentación'
  },
  {
    id: 200,
    pregunta: 'Que es el VIN y donde se encuentra?',
    opciones: ['Es la delimitación física del perímetro del lugar de los hechos para restringir el acceso y preservar la integridad de la escena y las evidencias.', 'Son las impresiones formadas por las crestas papilares de los dedos, palmas de las manos y plantas de los pies, utilizadas para identificacion de personas.', 'El Vehicle Identification Number (VIN) es un codigo unico de 17 caracteres. Se encuentra en el tablero (visible desde el parabrisas), la puerta del conductor y el bloque del motor.', 'Es el registro en video del lugar de los hechos, que complementa la documentación fotográfica y escrita, permitiendo capturar la escena en movimiento.'],
    correcta: 2,
    explicacion: 'El VIN identifica de manera unica cada vehiculo. Su estructura incluye: WMI (3 caracteres, fabricante y pais), VDS (5 caracteres, descripcion del vehiculo) y VIS (9 caracteres, identificacion del vehiculo).',
    nivel: 'Intermedio',
    tema: 'Inspección Vehicular - VIN'
  },
  {
    id: 201,
    pregunta: 'Que es la investigacion de incendios forense?',
    opciones: ['Es la disciplina que determina el origen y causa de un incendio, distinguiendo entre accidentes, fallas electricas e incendios intencionales.', 'Es la tecnica para determinar el punto de origen de un incendio analizando el patron de carbonización: la madera se carboniza mas profundamente donde el fuego ardid por mas tiempo.', 'Es la reflexión de la luz desde una superficie lisa, donde el ángulo de reflexión es igual al ángulo de incidencia y la luz se refleja de manera uniforme.', '94% acuosa (plasma) y 6% de eritrocitos (globulos rojos). El plasma contiene proteinas, electrolitos y factores de coagulacion. Los eritrocitos contienen hemoglobina.'],
    correcta: 0,
    explicacion: 'El investigador de incendios busca el punto de origen, analiza patrones de quemadura, identifica acelerantes (gasolina, solventes) y determina la causa mas probable del fuego.',
    nivel: 'Avanzado',
    tema: 'Incendios - Investigación'
  },
  {
    id: 202,
    pregunta: 'Que es el ADN forense?',
    opciones: ['Es el analisis de muestras biologicas para identificar personas mediante perfiles geneticos, basado en la variabilidad de marcadores de ADN.', 'Es la concentracion de alcohol en sangre. Se mide en gramos por litro (g/L) o miligramos por litro de aire espirado.', 'Indica que el martillo fue utilizado como arma contundente para golpear a la victima, causando salpicadura de sangre por impacto, y luego fue depositado sobre una superficie con sangre (transferencia).', 'Es el paso 8 del análisis BPA, donde se revisan y validan los cálculos, mediciones y conclusiones para asegurar la precisión y confiabilidad del análisis.'],
    correcta: 0,
    explicacion: 'El ADN se encuentra en sangre, semen, saliva, cabello (con raiz), piel y otros tejidos. La probabilidad de coincidencia entre dos personas no relacionadas es extremadamente baja (1 en miles de millones).',
    nivel: 'Intermedio',
    tema: 'ADN - General'
  },
  {
    id: 203,
    pregunta: 'Que muestras biologicas son utiles para el analisis de ADN?',
    opciones: ['Fluidos (especialmente relacionados con violencia sexual), patrones de manchas de sangre, elementos filamentosos, vehículos relacionados, moldes de yeso de evidencias de calzado y neumáticos, armas, residuos de disparo y huellas latentes lofoscópicas.', 'Es el principio de que la luz siempre se propaga en línea recta. Cuando la luz entra en contacto con una superficie que la refleje, lo hará en un ángulo de reflexión igual al ángulo de incidencia.', 'Sangre, semen, saliva, cabello con raiz, hisopados bucales, huesos, dientes y cualquier tejido humano.', 'La investigación finaliza con la valoración cualitativa y cuantitativa de los indicios encontrados en el lugar de los hechos y su relación con el hecho investigado, para determinar una certeza indiscutible.'],
    correcta: 2,
    explicacion: 'La calidad y cantidad de ADN varian segun la muestra. Los huesos y dientes pueden proporcionar ADN incluso despues de muchos anos. La contaminacion de la muestra puede impedir el analisis.',
    nivel: 'Intermedio',
    tema: 'ADN - Muestras'
  },
  {
    id: 204,
    pregunta: 'Que es la antropologia forense?',
    opciones: ['Es la disminucion gradual de la temperatura corporal hasta alcanzar la temperatura ambiente, perdiendo aproximadamente 1 grado Celsius por hora.', 'Es la disciplina que estudia restos oseos humanos para determinar sexo, edad, estatura, origen racial y posibles causas de muerte.', 'En coordinación con el Ministerio Público, realiza las actividades necesarias para la delimitación del plan de investigación.', 'Son las particularidades de las crestas papilares como bifurcaciones, terminaciones, ojos, puentes, ganchos, islotes y puntos.'],
    correcta: 1,
    explicacion: 'El antropologo forense analiza el esqueleto para construir el perfil biologico del individuo. Tambien puede identificar traumas antemortem, perimortem y postmortem en los huesos.',
    nivel: 'Avanzado',
    tema: 'Antropología Forense - General'
  },
  {
    id: 205,
    pregunta: 'Como se determina el sexo a partir del esqueleto?',
    opciones: ['Son los bordes irregulares y ondulados que se forman alrededor de una mancha de sangre cuando la gota impacta a alta velocidad o con gran fuerza.', 'Es la ausencia de sangre en una mancha o patrón de sangre por lo demás continuo, causada por un objeto que bloqueó la superficie y luego fue retirado.', 'Principalmente por la morfologia de la pelvis (mas ancha en mujeres) y el craneo (mas robusto en hombres).', 'El perito oficial es designado por el estado (Instituto de Medicina Legal, laboratorios forenses). El perito de parte es contratado por la defensa o la acusacion particular.'],
    correcta: 2,
    explicacion: 'La pelvis es el hueso mas dimorfico: el arco subpubico es angulo agudo en hombres y obtuso en mujeres. El craneo masculino tiene rebordes supraorbitarios mas pronunciados y menton mas cuadrado.',
    nivel: 'Avanzado',
    tema: 'Antropología Forense - Determinación Sexual'
  },
  {
    id: 206,
    pregunta: 'Que es la odontologia forense?',
    opciones: ['El cadáver se encuentra apoyado sobre su lado izquierdo.', 'Es un reactivo quimico que produce quimioluminiscencia al oxidarse en presencia de hemoglobina, permitiendo detectar sangre lavada o diluida.', 'Es la disciplina que utiliza los dientes para la identificacion de personas, especialmente cuando el cuerpo esta carbonizado, esqueletizado o en avanzado estado de putrefaccion.', 'Porque la sangre tiene una viscosidad 4 veces mayor que el agua, lo que determina su resistencia al desplazamiento y afecta la forma y tamaño de las manchas.'],
    correcta: 2,
    explicacion: 'Los dientes son resistentes a altas temperaturas y a la descomposicion. Las radiografias dentales y las características de las piezas dentales permiten la identificacion positiva por comparacion con registros previos.',
    nivel: 'Avanzado',
    tema: 'Odontología Forense - Identificación'
  },
  {
    id: 207,
    pregunta: 'Que es la psicologia forense?',
    opciones: ['El backspatter se desplaza en dirección opuesta a la fuerza aplicada (hacia atrás), mientras que el forward spatter se desplaza en la misma dirección de la fuerza (hacia adelante).', 'Es la aplicacion de la psicologia al sistema judicial, evaluando la credibilidad de testigos, la competencia mental de imputados y el dano psicologico en victimas.', 'El Vehicle Identification Number (VIN) es un codigo unico de 17 caracteres. Se encuentra en el tablero (visible desde el parabrisas), la puerta del conductor y el bloque del motor.', 'Es el paso 9 del análisis BPA, donde se correlacionan los hallazgos del análisis de sangre con otras evidencias de la escena para una valoración multidisciplinaria.'],
    correcta: 1,
    explicacion: 'El psicologo forense realiza evaluaciones, emite peritajes y puede testificar en juicio sobre el estado mental de las personas involucradas en el proceso.',
    nivel: 'Avanzado',
    tema: 'Psicología Forense - General'
  },
  {
    id: 208,
    pregunta: 'Que es la contabilidad forense?',
    opciones: ['Es la disciplina que investiga delitos financieros como fraude, lavado de dinero, malversacion y corrupcion mediante el analisis de registros contables.', 'Es la mancha de sangre resultado del contacto entre una superficie que contiene sangre y otra superficie.', 'HemoSpat, Amped FIVE, FAROZONE y BPA PLATFORM son los principales software forenses para el análisis reconstructivo de patrones de manchas de sangre.', 'Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.'],
    correcta: 0,
    explicacion: 'El contador forense analiza transacciones financieras, rastrea flujos de dinero, identifica anomalias contables y prepara informes para ser presentados como evidencia en juicio.',
    nivel: 'Avanzado',
    tema: 'Contabilidad Forense - General'
  },
  {
    id: 209,
    pregunta: 'En una escena, se encuentra un charco de sangre de 50 cm de diametro junto a un cuerpo. No hay manchas de salpicadura alrededor. La sangre esta coagulada. Que indica esto?',
    opciones: ['En el arrastre, un objeto se mueve a través de una mancha de sangre ya existente y húmeda. En el deslizamiento, una superficie con sangre se transfiere a otra superficie, indicando movimiento relativo entre ambas.', 'Es el principio que garantiza a las partes (acusacion y defensa) el derecho a controvertir la prueba de la contraparte, incluyendo el interrogatorio de peritos y testigos.', 'Indica que la sangre fluyo pasivamente (por gravedad) desde el cuerpo, probablemente de una herida que sangro abundantemente. La coagulacion indica vitalidad (el corazon bombeaba cuando ocurrio).', 'Indica que el cuerpo fue arrastrado desde su posicion original hasta la puerta. La dilucion de la sangre en los extremos sugiere que el arrastre ocurrio cuando la sangre aun estaba humeda.'],
    correcta: 2,
    explicacion: 'La ausencia de salpicaduras sugiere que no hubo violencia activa durante el sangrado. El charco grande indica que la victima permanecio en esa posicion durante un tiempo prolongado despues de la herida.',
    nivel: 'Avanzado',
    tema: 'Casos Prácticos - Sangre'
  },
  {
    id: 210,
    pregunta: 'Se encuentra un martillo ensangrentado en la escena. La sangre en el martillo presenta patrones de transferencia y salpicadura por impacto. Que indica esto?',
    opciones: ['Es un reactivo quimico que reacciona con los aminoacidos presentes en las huellas latentes sobre papel, produciendo fluorescencia bajo luz azul.', 'Son las elevaciones de la dermis que forman los dibujos caracteristicos en las yemas de los dedos, palmas y plantas de los pies.', 'Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados, Ardrox y Amarillo Básico. Requiere gafas filtro amarillo o naranja.', 'Indica que el martillo fue utilizado como arma contundente para golpear a la victima, causando salpicadura de sangre por impacto, y luego fue depositado sobre una superficie con sangre (transferencia).'],
    correcta: 3,
    explicacion: 'Las marcas de transferencia en el martillo pueden contener fibras de la ropa de la victima o pelos. El analisis de la salpicadura puede indicar la posicion relativa del agresor y la victima durante el ataque.',
    nivel: 'Avanzado',
    tema: 'Casos Prácticos - Armas'
  },
  {
    id: 211,
    pregunta: 'Se encuentra un cuerpo en posicion de decubito dorsal con una herida de bala en el torax. Hay un patron de backspatter en la pared detras del cuerpo. Que indica la ubicacion del backspatter?',
    opciones: ['Es el paso 8 del análisis BPA, donde se revisan y validan los cálculos, mediciones y conclusiones para asegurar la precisión y confiabilidad del análisis.', 'Un gran porcentaje de las investigaciones criminales relacionadas con sucesos violentos se producen derramamiento de sangre originado por la dinámica producida por los actos vinculados al evento.', 'Tienen forma de media luna debido a la mezcla de sangre con los gases de respiración cuando el pulmón está perforado.', 'Indica que la victima recibio el disparo de frente mientras estaba de pie o sentada. La sangre salio hacia atras (backspatter) impactando la pared, y luego la victima cayo hacia atras en posicion dorsal.'],
    correcta: 3,
    explicacion: 'La distancia del backspatter a la pared y su altura pueden indicar la posicion exacta de la victima al momento del disparo. El analisis de la forma de las gotas puede determinar la distancia de disparo.',
    nivel: 'Avanzado',
    tema: 'Casos Prácticos - Balística'
  },
  {
    id: 212,
    pregunta: 'Se encuentra un patron de arrastre (wipe pattern) en el piso desde la posicion donde yacia el cuerpo hasta la puerta. La sangre en el arrastre esta mas diluida en los extremos. Que indica?',
    opciones: ['Vista en alzado (de frente), vista en planta (desde arriba) y vista de perfil (desde un lateral).', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'Indica que la sangre fluyo pasivamente (por gravedad) desde el cuerpo, probablemente de una herida que sangro abundantemente. La coagulacion indica vitalidad (el corazon bombeaba cuando ocurrio).', 'Indica que el cuerpo fue arrastrado desde su posicion original hasta la puerta. La dilucion de la sangre en los extremos sugiere que el arrastre ocurrio cuando la sangre aun estaba humeda.'],
    correcta: 3,
    explicacion: 'La direccion del arrastre indica hacia donde fue movido el cuerpo. La longitud del rastro puede indicar el tamano del victimario o si hubo mas de una persona arrastrando. Se deben buscar huellas de calzado asociadas.',
    nivel: 'Avanzado',
    tema: 'Casos Prácticos - Sangre'
  },
  {
    id: 213,
    pregunta: 'Quien formulo el principio de intercambio en criminalistica?',
    opciones: ['El investigador busca evidencia transferida entre la victima, el victimario y la escena: fibras, pelos, sangre, huellas, polvo, pintura, etc.', 'Es la mancha de sangre resultado del contacto entre una superficie que contiene sangre y otra superficie.', 'El Dr. Edmond Locard, medico y criminalista frances (1877-1966), quien establecio que todo contacto deja un rastro.', 'Es el conjunto de lesiones fisicas y psicologicas causadas intencionalmente a un menor por sus cuidadores. Incluye hematomas en diferentes estadios, quemaduras, fracturas y lesiones internas.'],
    correcta: 2,
    explicacion: 'Locard fundo el primer laboratorio de criminalistica en Lyon, Francia, en 1910. Su principio es la base de la investigacion criminal moderna: cada contacto entre dos objetos deja una marca o transferencia de material.',
    nivel: 'Basico',
    tema: 'Identificación - Locard'
  },
  {
    id: 214,
    pregunta: 'Como se aplica el principio de intercambio en la practica?',
    opciones: ['Que la sangre, al tener propiedades físicas consistentes, produce patrones reproducibles bajo las mismas condiciones, permitiendo su estudio científico.', 'El Dr. Edmond Locard, medico y criminalista frances (1877-1966), quien establecio que todo contacto deja un rastro.', 'El investigador busca evidencia transferida entre la victima, el victimario y la escena: fibras, pelos, sangre, huellas, polvo, pintura, etc.', 'Es el patrón de mancha de sangre resultado de la sangre forzada por un flujo de aire fuera de la nariz, la boca o una herida.'],
    correcta: 2,
    explicacion: 'Por ejemplo, si un agresor toca a su victima, puede transferir fibras de su ropa a la victima y viceversa. Si pisa el suelo de la escena, sus zapatos recogen polvo o tierra caracteristicos del lugar.',
    nivel: 'Intermedio',
    tema: 'Identificación - Locard'
  },
  {
    id: 215,
    pregunta: 'Que informacion proporcionan las huellas de calzado en la escena?',
    opciones: ['Pueden identificar la marca y modelo del zapato, estimar la altura y peso de la persona, determinar la direccion del movimiento y vincular a un sospechoso con la escena.', 'Enfriamiento del cuerpo (algor mortis), rigidez (rigor mortis), livideces (livor mortis) y deshidratacion.', 'Es el examen sistematico de un vehiculo relacionado con un delito, incluyendo su exterior, interior, maletero, motor y parte inferior.', 'Verificar que el lugar es seguro, verificar o implementar acordonamientos para restringir el acceso al lugar, y emplear el equipo de seguridad personal.'],
    correcta: 0,
    explicacion: 'Las huellas de calzado se documentan fotograficamente con testigo metrico, se toman moldes de yeso cuando estan en tierra, y se comparan con los zapatos del sospechoso buscando patrones de desgaste unicos.',
    nivel: 'Intermedio',
    tema: 'Evidencia Traza - Calzado'
  },
  {
    id: 216,
    pregunta: 'Que informacion proporcionan las huellas de neumaticos?',
    opciones: ['Una vez recopilados los indicios, se inicia la reconstrucción de hechos paso a paso, en orden y forma como fueron producidos.', 'En coordinación con el Ministerio Público, realiza las actividades necesarias para la delimitación del plan de investigación.', 'Pueden identificar la marca y modelo del neumatico, el tipo de vehiculo, las caracteristicas de desgaste unicas y la direccion del desplazamiento.', 'Es el patrón de mancha de sangre resultado de la eyección de un volumen de sangre bajo presión.'],
    correcta: 2,
    explicacion: 'Las huellas de neumaticos se documentan con fotografias, moldes de yeso y se comparan con neumaticos sospechosos. El patron de desgaste y cortes especificos pueden individualizar un neumatico.',
    nivel: 'Intermedio',
    tema: 'Evidencia Traza - Neumaticos'
  },
  {
    id: 217,
    pregunta: 'Que es la pericia de violencia de genero?',
    opciones: ['En el arrastre, un objeto se mueve a través de una mancha de sangre ya existente y húmeda. En el deslizamiento, una superficie con sangre se transfiere a otra superficie, indicando movimiento relativo entre ambas.', 'Es el patrón de mancha de sangre sometido a la actividad de insectos.', 'Cámara profesional o semiprofesional réflex, modo manual, ISO no mayor a 400, uso de trípode, objetivo macro si es posible, ortogonalidad a 90°, testigo métrico, y encuadre manteniendo el patrón en el tercio medio.', 'Es la evaluacion forense integral de la victima que incluye examen fisico, psicologico y social para documentar evidencias de violencia domestica o de genero.'],
    correcta: 3,
    explicacion: 'La pericia debe realizarse con enfoque de genero y derechos humanos, documentando lesiones fisicas, estado emocional y contexto social. Incluye la aplicacion de protocolos especificos de actuacion.',
    nivel: 'Avanzado',
    tema: 'Violencia de Género - Pericia'
  },
  {
    id: 218,
    pregunta: 'Que es el Luminol y como funciona?',
    opciones: ['Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Es un reactivo quimico que produce quimioluminiscencia al oxidarse en presencia de hemoglobina, permitiendo detectar sangre lavada o diluida.', 'Es el conjunto de marcadores geneticos (STRs) que permiten identificar a una persona de manera unica. Se analizan 13-20 loci de ADN para obtener un perfil.', 'Porque la sangre es el indicio más frecuente en escenas violentas, es ampliamente predecible y reproducible bajo condiciones similares, y permite estudiar el desplazamiento de víctima y victimario.'],
    correcta: 1,
    explicacion: 'El Luminol se aplica en spray en areas oscuras y produce una luz azulada visible en la oscuridad. Es util para detectar sangre que ha sido limpiada, aunque puede dar falsos positivos con ciertos oxidantes.',
    nivel: 'Avanzado',
    tema: 'Reactivos Forenses - Luminol'
  },
  {
    id: 219,
    pregunta: 'Que es el Azul de Bromofenol?',
    opciones: ['Es un reactivo utilizado para la deteccion de proteinas en血液 (sangre), produciendo una coloracion azul en presencia de proteinas sanguineas.', 'Es la disciplina que estudia restos oseos humanos para determinar sexo, edad, estatura, origen racial y posibles causas de muerte.', 'Es una prueba presuntiva para sangre que utiliza fenolftaleina y peroxido de hidrogeno. En presencia de hemoglobina, produce una coloracion rosa brillante.', 'El plasma se separa del suero y el componente sanguíneo, formando un anillo claro alrededor de la mancha (mancha de suero).'],
    correcta: 0,
    explicacion: 'Es una prueba de orientacion (presuntiva) para sangre. No es especifica para sangre humana, por lo que requiere confirmacion con pruebas de identificacion como la prueba de precipitina.',
    nivel: 'Intermedio',
    tema: 'Reactivos Forenses - Sangre'
  },
  {
    id: 220,
    pregunta: 'Que es la prueba de Kastle-Meyer?',
    opciones: ['Es la disminucion gradual de la temperatura corporal hasta alcanzar la temperatura ambiente, perdiendo aproximadamente 1 grado Celsius por hora.', 'Es un reactivo utilizado para la deteccion de proteinas en血液 (sangre), produciendo una coloracion azul en presencia de proteinas sanguineas.', 'Es una prueba presuntiva para sangre que utiliza fenolftaleina y peroxido de hidrogeno. En presencia de hemoglobina, produce una coloracion rosa brillante.', 'Es la disciplina forense que estudia los documentos para determinar su autenticidad, detectar falsificaciones y establecer su origen.'],
    correcta: 2,
    explicacion: 'La prueba de Kastle-Meyer es rapida, sensible y facil de usar en campo. La hemoglobina (presente en los globulos rojos) cataliza la oxidacion de la fenolftaleina, produciendo el color rosa.',
    nivel: 'Intermedio',
    tema: 'Reactivos Forenses - Sangre'
  },
  {
    id: 221,
    pregunta: 'Quien fue Herbert MacDonell?',
    opciones: ['Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.', 'Fue un pionero en el analisis de patrones de manchas de sangre y fundador de la IABPA (Asociacion Internacional de Analistas de Patrones de Manchas de Sangre) en 1983.', 'Perennidad (no cambian), inmutabilidad (no se modifican) y variabilidad (son unicas en cada individuo).', 'Es el paso 9 del análisis BPA, donde se correlacionan los hallazgos del análisis de sangre con otras evidencias de la escena para una valoración multidisciplinaria.'],
    correcta: 1,
    explicacion: 'MacDonell realizo investigaciones fundamentales sobre el comportamiento de la sangre en escenas criminales. Sus trabajos establecieron las bases cientificas del BPA moderno y la metodologia de analisis.',
    nivel: 'Intermedio',
    tema: 'Historia - MacDonell'
  },
  {
    id: 222,
    pregunta: 'Quien fue Paul L. Kirk?',
    opciones: ['El cadáver se encuentra en posición de rodillas con el pecho apoyado en el suelo.', 'Es la fotografia que muestra una vision general de toda la escena, capturando el contexto completo del lugar de los hechos.', 'Fue un criminalista estadounidense pionero en criminalistica, conocido por su frase "la evidencia fisica no puede ser intimidada" y por sus contribuciones al analisis de sangre.', 'Es el conjunto de lesiones fisicas y psicologicas causadas intencionalmente a un menor por sus cuidadores. Incluye hematomas en diferentes estadios, quemaduras, fracturas y lesiones internas.'],
    correcta: 2,
    explicacion: 'Kirk fue profesor de bioquimica y criminalistica en la Universidad de California. Escribio "Crime Investigation" (1953), un texto fundamental en criminalistica. Desarrollo metodos para el analisis de manchas de sangre.',
    nivel: 'Intermedio',
    tema: 'Historia - Kirk'
  },
  {
    id: 223,
    pregunta: 'Cual es la composicion de la sangre?',
    opciones: ['Fue un criminalista estadounidense pionero en criminalistica, conocido por su frase "la evidencia fisica no puede ser intimidada" y por sus contribuciones al analisis de sangre.', '1. Observación, 2. Planteamiento del problema, 3. Formulación de hipótesis, 4. Clasificación y organización de información, 5. Ponderación de hipótesis y definición de conclusión.', 'Es la parte liquida de la sangre (94% agua) que contiene proteinas, nutrientes, hormonas y factores de coagulacion.', '94% acuosa (plasma) y 6% de eritrocitos (globulos rojos). El plasma contiene proteinas, electrolitos y factores de coagulacion. Los eritrocitos contienen hemoglobina.'],
    correcta: 3,
    explicacion: 'La hemoglobina es la proteina que da el color rojo a la sangre y transporta oxigeno. La composicion de la sangre es relevante forense porque determina su comportamiento fisico y las reacciones con reactivos.',
    nivel: 'Intermedio',
    tema: 'Sangre - Composición'
  },
  {
    id: 224,
    pregunta: 'Que es el plasma sanguineo?',
    opciones: ['Desarrolla su pericia en campo o en el laboratorio, aportando los elementos técnicos científicos que le sirvan al policía para la investigación y al Ministerio Público para su teoría del caso.', 'Es la parte liquida de la sangre (94% agua) que contiene proteinas, nutrientes, hormonas y factores de coagulacion.', 'Es el paso 4 del análisis BPA, donde se identifican y etiquetan los diferentes patrones de manchas de sangre en la escena para su posterior análisis.', '94% acuosa (plasma) y 6% de eritrocitos (globulos rojos). El plasma contiene proteinas, electrolitos y factores de coagulacion. Los eritrocitos contienen hemoglobina.'],
    correcta: 1,
    explicacion: 'El plasma constituye aproximadamente el 55% del volumen total de sangre. Cuando la sangre coagula, el plasma se separa formando el suero. La separacion ocurre entre 20 y 39 minutos despues del derramamiento.',
    nivel: 'Intermedio',
    tema: 'Sangre - Composición'
  },
  {
    id: 225,
    pregunta: 'Que es la intoxicacion por cianuro?',
    opciones: ['Es el analisis de muestras biologicas para identificar personas mediante perfiles geneticos, basado en la variabilidad de marcadores de ADN.', 'Enfriamiento del cuerpo (algor mortis), rigidez (rigor mortis), livideces (livor mortis) y deshidratacion.', 'El cianuro es un veneno de accion rapida que inhibe la respiracion celular, causando muerte por asfixia interna. El olor a almendras amargas es caracteristico.', 'Verificar la muerte de la víctima preferentemente a través del personal adecuado, documentando la identidad de quien la lleva a cabo.'],
    correcta: 2,
    explicacion: 'El cianuro puede ser ingerido, inhalado o absorbido por la piel. La victima presenta coloracion rosada de la piel (no cianosis), convulsiones y paro respiratorio. La dosis letal es de 50-200 mg.',
    nivel: 'Avanzado',
    tema: 'Toxicología - Cianuro'
  },
  {
    id: 226,
    pregunta: 'Cual es la primera prioridad al llegar a una escena del crimen?',
    opciones: ['Minimizar el riesgo de pérdida o contaminación debida a personas, animales o condiciones ambientales, y anticipar si es necesario el levantamiento del cuerpo o la recolección de indicios.', 'Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.', 'La seguridad de los intervinientes y la preservacion de la escena. Se debe verificar que el lugar sea seguro antes de iniciar cualquier actividad.', 'Es la disciplina que estudia los efectos de las sustancias toxicas en el organismo humano, con fines de investigacion judicial.'],
    correcta: 2,
    explicacion: 'La seguridad incluye riesgos biologicos (sangre, fluidos), quimicos (derrames), fisicos (estructuras inestables, trafico) y criminales (el agresor podria estar cerca). La preservacion evita la contaminacion de evidencia.',
    nivel: 'Basico',
    tema: 'Procedimientos - Preservación de Escena'
  },
  {
    id: 227,
    pregunta: 'Cuales son los metodos de fijacion de la escena?',
    opciones: ['Fijacion escrita (descripcion narrativa), fijacion fotografica, fijacion videografica y fijacion planimetrica (croquis y planos).', 'Es el acto procesal donde el perito comparece ante el tribunal para ratificar y explicar el contenido de su informe pericial.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.', 'El cianuro es un veneno de accion rapida que inhibe la respiracion celular, causando muerte por asfixia interna. El olor a almendras amargas es caracteristico.'],
    correcta: 0,
    explicacion: 'La fijacion debe realizarse antes de cualquier manipulacion de la escena. Cada metodo complementa a los otros: la descripcion escrita detalla lo que no se ve en fotos, y el plano proporciona medidas precisas.',
    nivel: 'Basico',
    tema: 'Procedimientos - Fijación de Escena'
  },
  {
    id: 228,
    pregunta: 'Que es la vista en alzado en planimetria forense?',
    opciones: ['Establece que todo contacto entre dos objetos deja un rastro: el delincuente lleva consigo algo de la escena y deja algo suyo en ella. Es el fundamento de la criminalistica moderna.', 'Se divide el terreno en cuadrantes usando cuerdas o marcadores, y cada cuadrante se inspecciona sistematicamente.', 'Es la representacion grafica de un elemento visto de frente, utilizada para documentar la altura y distribucion vertical de los indicios en una pared o superficie vertical.', 'Reconstruir los eventos que produjeron el derramamiento de sangre en un escenario violento, estimando valores métricos, angulares y tangenciales.'],
    correcta: 2,
    explicacion: 'La vista en alzado es util para documentar manchas de sangre en paredes, impactos de bala, o cualquier evidencia que requiera registrar su posicion vertical. Complementa la vista en planta.',
    nivel: 'Intermedio',
    tema: 'Planimetría - Alzado'
  },
  {
    id: 229,
    pregunta: 'Que son las muestras de referencia en criminalistica?',
    opciones: ['Puede generarse sugestión involuntaria hacia el reconocedor.', 'Son muestras conocidas tomadas de la victima, sospechoso o escena para comparar con las evidencias cuestionadas (sangre, cabellos, fibras, etc.).', 'El cadáver se encuentra apoyado sobre su lado izquierdo.', 'Es la proyeccion alargada y puntiaguda que se forma en un extremo de la mancha de sangre, indicando la direccion del movimiento de la gota al impactar.'],
    correcta: 1,
    explicacion: 'Las muestras de referencia son esenciales para el analisis comparativo. Por ejemplo, el ADN del sospechoso se compara con el ADN encontrado en la escena. Sin muestras de referencia, no se puede establecer vinculacion.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Muestras de Referencia'
  },
  {
    id: 230,
    pregunta: 'Que es el metodo de búsqueda en franjas en interiores?',
    opciones: ['Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.', 'Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Se adapta colocando a los investigadores en linea recta a lo ancho de la habitacion, avanzando sistematicamente de un extremo a otro.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.'],
    correcta: 2,
    explicacion: 'Aunque el metodo de franjas es tipico de exteriores, puede adaptarse a interiores amplios como galpones o fabricas. La separacion entre investigadores depende del tamano de los indicios a buscar.',
    nivel: 'Basico',
    tema: 'Procedimientos - Métodos de Búsqueda'
  },
  {
    id: 231,
    pregunta: 'Que es el metodo de búsqueda por cuadrantes en exterior?',
    opciones: ['Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.', 'Se divide el terreno en cuadrantes usando cuerdas o marcadores, y cada cuadrante se inspecciona sistematicamente.', 'Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.'],
    correcta: 1,
    explicacion: 'Este metodo es ideal para escenarios extensos como campos abiertos o areas boscosas. Permite asignar equipos a cuadrantes especificos y documentar la ubicacion exacta de cada indicio.',
    nivel: 'Basico',
    tema: 'Procedimientos - Métodos de Búsqueda'
  },
  {
    id: 232,
    pregunta: 'Como se documenta una mancha de sangre en una pared?',
    opciones: ['Es la distribución energética del conjunto de las ondas electromagnéticas con diferentes longitudes y frecuencias, que se extiende desde rayos Gamma hasta ondas de radio.', 'Es el interrogatorio realizado por la parte contraria despues del directo, con el objetivo de cuestionar la credibilidad del perito, sus metodos o sus conclusiones.', 'Es el mecanismo procesal mediante el cual una parte solicita al juez que excluya una prueba obtenida ilegalmente o que vulnera derechos fundamentales.', 'Se fotografia con testigo metrico en posicion ortogonal (90 grados), se mide su distancia al piso y a las paredes adyacentes, y se describe su forma, tamano y color.'],
    correcta: 3,
    explicacion: 'La documentacion debe incluir la posicion exacta de la mancha en tres dimensiones (x,y,z). La fotografia ortogonal evita distorsiones de perspectiva. La descripcion incluye si la sangre esta seca o humeda.',
    nivel: 'Intermedio',
    tema: 'Sangre - Documentación'
  },
  {
    id: 233,
    pregunta: 'Que es la dilatacion capilar en las livideces cadavéricas?',
    opciones: ['Es el proceso de transportar de manera segura al personal y los indicios recolectados desde la escena hasta las instalaciones adecuadas para su análisis.', 'Es el conjunto de lesiones fisicas y psicologicas causadas intencionalmente a un menor por sus cuidadores. Incluye hematomas en diferentes estadios, quemaduras, fracturas y lesiones internas.', 'Es la expansion de los vasos sanguineos en las partes declives del cuerpo, causada por la acumulacion de sangre por gravedad, produciendo manchas violaceas.', 'Son los bordes irregulares y ondulados que se forman alrededor de una mancha de sangre cuando la gota impacta a alta velocidad o con gran fuerza.'],
    correcta: 2,
    explicacion: 'Las livideces aparecen 2-4 horas post mortem y son utiles para determinar si el cuerpo fue movido. Si el cuerpo se mueve antes de 6-8 horas, las livideces pueden cambiar de posicion.',
    nivel: 'Intermedio',
    tema: 'Medicina Legal - Livideces'
  },
  {
    id: 234,
    pregunta: 'Que es la rigidez cadaverica (rigor mortis)?',
    opciones: ['Pueden identificar la marca y modelo del neumatico, el tipo de vehiculo, las caracteristicas de desgaste unicas y la direccion del desplazamiento.', 'Es la fotografia de objetos muy pequenos (como huellas dactilares, pelos o fibras) utilizando lentes de aumento o microscopio.', 'Técnica utilizada para rastrear indicios desde un punto central, generalmente el epicentro de un suceso, hacia la periferia en líneas rectas, formando una rueda.', 'Es la contraccion muscular progresiva que endurece el cuerpo, comenzando 2-4 horas post mortem, maxima a las 12 horas y desapareciendo a las 24-36 horas.'],
    correcta: 3,
    explicacion: 'El rigor mortis sigue la ley de Nysten: aparece primero en musculos de la cabeza y cuello, luego tronco y extremidades. Desaparece en el mismo orden. El frio retrasa y el calor acelera el proceso.',
    nivel: 'Intermedio',
    tema: 'Medicina Legal - Rigor Mortis'
  },
  {
    id: 235,
    pregunta: 'Que es el enfriamiento del cuerpo (algor mortis)?',
    opciones: ['Son los bordes irregulares y ondulados que se forman alrededor de una mancha de sangre cuando la gota impacta a alta velocidad o con gran fuerza.', 'Son las impresiones formadas por las crestas papilares de los dedos, palmas de las manos y plantas de los pies, utilizadas para identificacion de personas.', 'Son elementos microscopicos como fibras, cabellos, polvos, vidrios y pinturas que se transfieren durante un delito y pueden analizarse para vincular personas, objetos y lugares.', 'Es la disminucion gradual de la temperatura corporal hasta alcanzar la temperatura ambiente, perdiendo aproximadamente 1 grado Celsius por hora.'],
    correcta: 3,
    explicacion: 'El algor mortis sigue una curva en meseta: las primeras horas la perdida es mas lenta (0.5°C/h) y luego se acelera (1°C/h). Factores como ropa, grasa corporal, temperatura ambiental y corrientes de aire afectan la tasa.',
    nivel: 'Intermedio',
    tema: 'Medicina Legal - Algor Mortis'
  },
  {
    id: 236,
    pregunta: 'Que son las crestas papilares?',
    opciones: ['Es un acto que requiere autorización del Juez de control, consistente en la extracción de un cadáver de su lugar de sepultura para realizar análisis forenses adicionales.', 'Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.', 'Son las elevaciones de la dermis que forman los dibujos caracteristicos en las yemas de los dedos, palmas y plantas de los pies.', 'Es el patrón de manchas de sangre resultante de gotas que se desplazan en dirección opuesta a la fuerza externa aplicada, asociado con heridas de entrada de proyectil de arma de fuego.'],
    correcta: 2,
    explicacion: 'Las crestas papilares contienen poros sudoriparos que secretan sudor, el cual forma las huellas latentes. Los surcos (valles) separan las crestas. El conjunto forma patrones unicos e inmutables.',
    nivel: 'Basico',
    tema: 'Lofoscopia - Crestas Papilares'
  },
  {
    id: 237,
    pregunta: 'Cuantos tipos de dibujos dactilares existen segun Vucetich?',
    opciones: ['Es el patrón de manchas de sangre resultado del movimiento de una fuente de sangrado activo.', 'Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'Son gotas pequeñas que se separan de la gota principal cuando impacta una superficie, formando pequenas manchas alrededor de la mancha principal.', 'Arco (las crestas van de un lado a otro formando arco), presilla interna (crestas en forma de lazo abierto hacia la derecha), presilla externa (lazo abierto hacia la izquierda) y verticilo (forma circular o espiral).'],
    correcta: 3,
    explicacion: 'El sistema de Vucetich, creado por el criminalista argentino Juan Vucetich en 1891, fue el primer sistema eficaz de clasificacion dactiloscopica. Se utiliza en toda Latinoamerica y Espana.',
    nivel: 'Intermedio',
    tema: 'Lofoscopia - Vucetich'
  },
  {
    id: 238,
    pregunta: 'Que son los puntos caracteristicos en una huella dactilar?',
    opciones: ['Es el acto de investigacion mediante el cual el perito observa, documenta y analiza el lugar de los hechos o el lugar del hallazgo.', 'Es la fotografia de objetos muy pequenos (como huellas dactilares, pelos o fibras) utilizando lentes de aumento o microscopio.', 'Son las particularidades de las crestas papilares como bifurcaciones, terminaciones, ojos, puentes, ganchos, islotes y puntos.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.'],
    correcta: 2,
    explicacion: 'Para identificar a una persona, se requieren entre 8 y 12 puntos caracteristicos coincidentes (el numero varia segun la legislacion de cada pais). Es extremadamente improbable que dos personas tengan los mismos puntos.',
    nivel: 'Intermedio',
    tema: 'Lofoscopia - Puntos Característicos'
  },
  {
    id: 239,
    pregunta: 'Que es el cianoacrilato (super glue) en la revelacion de huellas?',
    opciones: ['El investigador busca evidencia transferida entre la victima, el victimario y la escena: fibras, pelos, sangre, huellas, polvo, pintura, etc.', 'Polvos (negro, blanco, magnetico), cianoacrilato (vapor de super glue), ninhidrina, DFO, nitrato de plata y ardrox.', 'Es un adhesivo que en estado de vapor se adhiere a los residuos de las huellas latentes, formando un deposito solido blanco que revela la huella.', 'Es la reunión que se realiza después de completar el procesamiento de la escena para evaluar el trabajo realizado y asegurar que no se haya omitido ninguna evidencia.'],
    correcta: 2,
    explicacion: 'El cianoacrilato se usa en una camara de vapor (fuming chamber) donde se calienta el adhesivo. Es efectivo en superficies no porosas como plasticos, metales y vidrio. La huella revelada puede teirse con tintes fluorescentes.',
    nivel: 'Intermedio',
    tema: 'Lofoscopia - Reactivos'
  },
  {
    id: 240,
    pregunta: 'Que es el DFO (1,8-diazafluoren-9-ona)?',
    opciones: ['Lo último que se seca es el centro de la gota y la periferia es lo primero que se seca.', 'Proporciona aspectos fundamentales para la investigación: cuenta lo que sucedió, cómo sucedió y, igualmente importante, lo que no pudo haber sucedido.', 'Pueden identificar la marca y modelo del neumatico, el tipo de vehiculo, las caracteristicas de desgaste unicas y la direccion del desplazamiento.', 'Es un reactivo quimico que reacciona con los aminoacidos presentes en las huellas latentes sobre papel, produciendo fluorescencia bajo luz azul.'],
    correcta: 3,
    explicacion: 'El DFO es mas sensible que la ninhidrina para revelar huellas en papel. Las huellas reveladas con DFO fluorescen bajo luz de 450-550 nm. Es el metodo preferido para documentos y superficies porosas.',
    nivel: 'Avanzado',
    tema: 'Lofoscopia - DFO'
  },
  {
    id: 241,
    pregunta: 'Que es la automutilacion en el contexto forense?',
    opciones: ['Es el documento técnico que describe los resultados de la inspección realizada a un vehículo relacionado con un hecho delictivo, incluyendo documentación descriptiva y fotográfica.', 'Es la accion de causarse lesiones a uno mismo, que debe diferenciarse de las lesiones producidas por terceros. Las lesiones autoprovocadas suelen ser superficiales, paralelas y en zonas accesibles.', 'Es útil en espacios abiertos para la búsqueda de indicios pequeños. Se realiza colocando a los investigadores formando un frente común y avanzando en línea recta.', 'Requiere autorización judicial cuando la persona se niegue a ser examinada. Consiste en el examen físico detallado de una persona para buscar evidencias.'],
    correcta: 1,
    explicacion: 'Las lesiones de automutilacion suelen localizarse en brazos, antebrazos y muslos. Son paralelas entre si, de profundidad uniforme y a menudo en forma de "arañazos de gato". No presentan lesiones de defensa.',
    nivel: 'Avanzado',
    tema: 'Medicina Legal - Automutilación'
  },
  {
    id: 242,
    pregunta: 'Que son las lesiones de defensa?',
    opciones: ['Es la reconstruccion de multiples trayectorias de sangre desde diferentes puntos de impacto para determinar la dinamica completa del evento.', 'Son heridas en antebrazos, manos y dedos causadas cuando la victima intenta protegerse de un ataque con arma blanca u objeto contundente.', 'Son gotas pequeñas que se separan de la gota principal cuando impacta una superficie, formando pequenas manchas alrededor de la mancha principal.', 'Fijacion escrita (descripcion narrativa), fijacion fotografica, fijacion videografica y fijacion planimetrica (croquis y planos).'],
    correcta: 1,
    explicacion: 'Las lesiones de defensa son caracteristicas de homicidios con arma blanca. Se producen al levantar los brazos para proteger la cara y el torax. Su presencia indica que la victima estaba consciente y trato de defenderse.',
    nivel: 'Avanzado',
    tema: 'Medicina Legal - Lesiones'
  },
  {
    id: 243,
    pregunta: 'Que es un hematoma y como se diferencia de una equimosis?',
    opciones: ['Es la mancha de sangre resultado de una gota caída que se formó por la gravedad.', 'Un hematoma es la acumulacion de sangre en los tejidos por rotura de vasos sanguineos, formando un bulto. Una equimosis es la infiltracion sanguinea difusa sin abultamiento, como un moreton.', 'Recoleccion, embalaje, rotulacion, transporte, almacenamiento, analisis y disposicion final del indicio.', 'Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.'],
    correcta: 1,
    explicacion: 'Los hematomas pueden ser superficiales o profundos. La equimosis cambia de color con el tiempo: rojo-violaceo (reciente), azul-verdoso (3-5 dias), amarillo (7-10 dias). Esto ayuda a datar la lesion.',
    nivel: 'Intermedio',
    tema: 'Medicina Legal - Hematomas'
  },
  {
    id: 244,
    pregunta: 'Que es el sindrome del nino maltratado?',
    opciones: ['Verificar que el lugar es seguro, verificar o implementar acordonamientos para restringir el acceso al lugar, y emplear el equipo de seguridad personal.', 'Es el conjunto de lesiones fisicas y psicologicas causadas intencionalmente a un menor por sus cuidadores. Incluye hematomas en diferentes estadios, quemaduras, fracturas y lesiones internas.', 'La conciliacion, la mediacion y la justicia restaurativa.', 'Es el acto de investigacion mediante el cual el perito observa, documenta y analiza el lugar de los hechos o el lugar del hallazgo.'],
    correcta: 1,
    explicacion: 'El sindrome fue descrito por el Dr. C. Henry Kempe en 1962. Las lesiones en diferentes etapas de curacion indican abuso cronico. Las fracturas en espiral de huesos largos son caracteristicas de torsion violenta.',
    nivel: 'Avanzado',
    tema: 'Medicina Legal - Maltrato Infantil'
  },
  {
    id: 245,
    pregunta: 'Que es el perfil de ADN?',
    opciones: ['Porque a medida que el ángulo es menor, la gota se alarga más, permitiendo calcular con mayor precisión el ángulo de impacto mediante la relación ancho/largo.', 'Es el registro en video del lugar de los hechos, que complementa la documentación fotográfica y escrita, permitiendo capturar la escena en movimiento.', 'Es el conjunto de marcadores geneticos (STRs) que permiten identificar a una persona de manera unica. Se analizan 13-20 loci de ADN para obtener un perfil.', 'Es el patrón de mancha de sangre resultado del movimiento de un volumen de sangre sobre una superficie debido a la gravedad o al movimiento del objeto.'],
    correcta: 2,
    explicacion: 'La probabilidad de que dos personas no relacionadas compartan el mismo perfil de ADN es extremadamente baja (1 en billones). El CODIS (FBI) utiliza 20 loci STR para la busqueda en bases de datos.',
    nivel: 'Intermedio',
    tema: 'ADN - Perfil'
  },
  {
    id: 246,
    pregunta: 'Que muestras no son adecuadas para analisis de ADN?',
    opciones: ['Detección de fluidos corporales (sangre, semen, orina, saliva), visualización de evidencia traza (fibras, cabellos, polvos), y optimización de huellas lofoscópicas reveladas con reactivos.', 'Cabello sin raiz (sin bulbo piloso), sangre hemolizada por calor, muestras contaminadas con reactivos quimicos y muestras muy degradadas por el tiempo.', 'Es la disciplina que estudia los efectos de las sustancias toxicas en el organismo humano, con fines de investigacion judicial.', 'Es la distancia entre el arma y el blanco al momento del disparo. Se determina analizando el patron de tatuaje, quemadura y halo de contorno en la herida.'],
    correcta: 1,
    explicacion: 'El cabello sin raiz no contiene ADN nuclear, solo ADN mitocondrial que es menos discriminatorio. La sangre expuesta a altas temperaturas puede degradar el ADN. La contaminacion con tierra o moho tambien afecta.',
    nivel: 'Intermedio',
    tema: 'ADN - Limitaciones'
  },
  {
    id: 247,
    pregunta: 'Que es el principio de intercambio de Locard?',
    opciones: ['Establece que todo contacto entre dos objetos deja un rastro: el delincuente lleva consigo algo de la escena y deja algo suyo en ella. Es el fundamento de la criminalistica moderna.', 'En el arrastre, un objeto se mueve a través de una mancha de sangre ya existente y húmeda. En el deslizamiento, una superficie con sangre se transfiere a otra superficie, indicando movimiento relativo entre ambas.', 'Que en el cuerpo de la víctima pueden aparecer marcas o impresiones que delatan al agente empleado en el hecho, permitiendo asociar un objeto con las lesiones producidas.', 'Es la mancha de sangre resultado de la acumulación de sangre líquida en una superficie.'],
    correcta: 0,
    explicacion: 'Locard formulo este principio a principios del siglo XX. Por ejemplo: al tocar una superficie se dejan huellas dactilares, al caminar se dejan fibras de la ropa, al pisar tierra se recoge polvo. Este intercambio permite vincular sospechosos con la escena.',
    nivel: 'Basico',
    tema: 'Identificación - Principios'
  },
  {
    id: 248,
    pregunta: 'Que es la criminalistica de campo?',
    opciones: ['Que en superficies no absorbentes, la periferia de la gota se seca primero y el centro es lo último en secarse.', 'Es el patrón de mancha de sangre resultado de la eyección de un volumen de sangre bajo presión.', 'Es la representacion grafica de un elemento visto de frente, utilizada para documentar la altura y distribucion vertical de los indicios en una pared o superficie vertical.', 'Es la rama de la criminalistica que se encarga del procesamiento de la escena del crimen, incluyendo la busqueda, documentacion y recoleccion de indicios.'],
    correcta: 3,
    explicacion: 'El criminalista de campo es el primer perito en llegar a la escena. Debe asegurar el lugar, documentar todo antes de tocar nada, buscar sistematicamente los indicios y recolectarlos siguiendo la cadena de custodia.',
    nivel: 'Basico',
    tema: 'Criminalística - Campo'
  },
  {
    id: 249,
    pregunta: 'Que es la criminalistica de laboratorio?',
    opciones: ['Es el procedimiento documentado que garantiza la integridad, preservación y trazabilidad de los indicios desde su recolección en la escena hasta su presentación en juicio.', 'Es la rama que analiza los indicios recolectados en la escena mediante tecnicas cientificas como microscopia, espectrometria, cromatografia y analisis de ADN.', 'Es la representacion grafica de un elemento visto de frente, utilizada para documentar la altura y distribucion vertical de los indicios en una pared o superficie vertical.', 'Es un método que va de afuera hacia adentro, propio para lugares cerrados. Se parte desde la puerta de la calle hasta el interior de la residencia.'],
    correcta: 1,
    explicacion: 'Los laboratorios forenses estan organizados por especialidades: biologia (ADN), quimica (drogas, toxicos), balistica, documentoscopia, huellas y otras. Cada area cuenta con equipos especializados.',
    nivel: 'Intermedio',
    tema: 'Criminalística - Laboratorio'
  },
  {
    id: 250,
    pregunta: 'Que son los indicios asociativos y exonerativos?',
    opciones: ['Es la Asociación Internacional de Analistas de Patrones de Manchas de Sangre, formada el 18 de noviembre de 1983 en Nueva York, bajo la dirección de Herbert MacDonell.', 'Es el paso 9 del análisis BPA, donde se correlacionan los hallazgos del análisis de sangre con otras evidencias de la escena para una valoración multidisciplinaria.', 'Es un dibujo a mano alzada que representa la distribución del lugar de los hechos, incluyendo la ubicación de los indicios y las medidas correspondientes.', 'Los indicios asociativos vinculan a una persona con la escena del delito. Los exonerativos excluyen a una persona de la participacion en el delito.'],
    correcta: 3,
    explicacion: 'Por ejemplo, el ADN del sospechoso en la escena es asociativo. Las huellas dactilares del sospechoso que NO coinciden con las encontradas son exonerativas. Ambos tipos son importantes para la investigacion.',
    nivel: 'Intermedio',
    tema: 'Identificación - Indicios'
  },
  {
    id: 251,
    pregunta: 'Que es el testimonio pericial en juicio oral?',
    opciones: ['Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.', 'Es el interrogatorio realizado por la parte que presento al perito, donde este explica sus calificaciones, los procedimientos realizados, los resultados y las conclusiones.', 'Es la etapa del proceso penal donde se exponen ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, para obtener una sentencia.', 'Es el interrogatorio realizado por la parte contraria despues del directo, con el objetivo de cuestionar la credibilidad del perito, sus metodos o sus conclusiones.'],
    correcta: 0,
    explicacion: 'El perito debe exponer con claridad y objetividad, usando lenguaje comprensible para el juez y el jurado. Debe estar preparado para defender sus conclusiones y reconocer las limitaciones de sus metodos.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Juicio Oral'
  },
  {
    id: 252,
    pregunta: 'Que es la sana critica en la valoracion de la prueba pericial?',
    opciones: ['Huellas visibles (positivas, con sangre, tinta, etc.), huellas plasticas (en superficies blandas como masilla, jabon) y huellas latentes (invisibles, requieren revelado).', 'Es el sistema de valoracion de la prueba donde el juez evalua la pericia segun la logica, la ciencia y la experiencia, sin estar obligado a aceptar ciegamente las conclusiones del perito.', 'Es el proceso de identificar, entrevistar y separar a los testigos presentes en la escena para obtener información sin contaminación entre testimonios.', 'Es la disciplina forense que estudia los documentos para determinar su autenticidad, detectar falsificaciones y establecer su origen.'],
    correcta: 1,
    explicacion: 'La sana critica permite al juez valorar la calidad del peritaje, la competencia del perito, la solidez de los fundamentos cientificos y la consistencia de las conclusiones. Es el sistema mas utilizado en Latinoamerica.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Valoración de la Prueba'
  },
  {
    id: 253,
    pregunta: 'Que es el principio de inmediacion en el juicio oral?',
    opciones: ['Es la evaluacion forense integral de la victima que incluye examen fisico, psicologico y social para documentar evidencias de violencia domestica o de genero.', 'Es la facultad del Ministerio Publico de no ejercer la accion penal en ciertos casos de menor gravedad, cuando el interes social no lo justifica o existen mecanismos alternativos de solucion.', 'Es el principio procesal que exige que el juez que dicta la sentencia haya presenciado directamente la practica de las pruebas, incluyendo el testimonio del perito.', 'Es el principio que garantiza a las partes (acusacion y defensa) el derecho a controvertir la prueba de la contraparte, incluyendo el interrogatorio de peritos y testigos.'],
    correcta: 2,
    explicacion: 'La inmediacion garantiza que el juez pueda apreciar directamente la credibilidad de los testigos y peritos, observando su comportamiento, lenguaje corporal y seguridad al declarar.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Principios Procesales'
  },
  {
    id: 254,
    pregunta: 'Que es el contradictorio en el proceso penal?',
    opciones: ['Es la facultad del Ministerio Publico de no ejercer la accion penal en ciertos casos de menor gravedad, cuando el interes social no lo justifica o existen mecanismos alternativos de solucion.', 'Es el principio que garantiza a las partes (acusacion y defensa) el derecho a controvertir la prueba de la contraparte, incluyendo el interrogatorio de peritos y testigos.', 'Producción, intercambio, correspondencia, reconstrucción, probabilidad y certeza.', 'Es el principio procesal que exige que el juez que dicta la sentencia haya presenciado directamente la practica de las pruebas, incluyendo el testimonio del perito.'],
    correcta: 1,
    explicacion: 'El contradictorio asegura un juicio justo. La defensa puede interrogar al perito de la acusacion y presentar sus propios peritos. Este principio es fundamental en el sistema penal acusatorio.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Principios Procesales'
  },
  {
    id: 255,
    pregunta: 'Que diferencia hay entre peligro de fuga y riesgo de obstaculizacion?',
    opciones: ['Es la mancha de sangre resultado de una gota caída que se formó por la gravedad.', 'El peligro de fuga se refiere a la probabilidad de que el imputado huya del proceso. El riesgo de obstaculizacion se refiere a la probabilidad de que destruya u oculte pruebas.', 'Es un acto que requiere autorización del Juez de control, consistente en la extracción de un cadáver de su lugar de sepultura para realizar análisis forenses adicionales.', 'Un gran porcentaje de las investigaciones criminales relacionadas con sucesos violentos se producen derramamiento de sangre originado por la dinámica producida por los actos vinculados al evento.'],
    correcta: 1,
    explicacion: 'Ambos son criterios para imponer medidas cautelares como la prision preventiva. Se evaluan segun la gravedad del delito, la pena probable, los arraigos del imputado y su comportamiento durante la investigacion.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Medidas Cautelares'
  },
  {
    id: 256,
    pregunta: 'Que es el principio de oportunidad reglada?',
    opciones: ['Es el principio que garantiza a las partes (acusacion y defensa) el derecho a controvertir la prueba de la contraparte, incluyendo el interrogatorio de peritos y testigos.', 'Es el patrón resultante cuando un objeto impacta sangre líquida, creando gotas que se dispersan en múltiples direcciones.', 'Es la facultad del Ministerio Publico de no ejercer la accion penal en ciertos casos de menor gravedad, cuando el interes social no lo justifica o existen mecanismos alternativos de solucion.', 'Es el principio procesal que exige que el juez que dicta la sentencia haya presenciado directamente la practica de las pruebas, incluyendo el testimonio del perito.'],
    correcta: 2,
    explicacion: 'El principio de oportunidad permite descongestionar el sistema judicial, priorizando los casos mas graves. Se aplica en delitos de bagatela, cuando el imputado ha reparado el dano o cuando existe conciliacion.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Principios Procesales'
  },
  {
    id: 257,
    pregunta: 'Que es el incidente de exclusion de prueba?',
    opciones: ['Que en el cuerpo de la víctima pueden aparecer marcas o impresiones que delatan al agente empleado en el hecho, permitiendo asociar un objeto con las lesiones producidas.', 'Es el mecanismo procesal mediante el cual una parte solicita al juez que excluya una prueba obtenida ilegalmente o que vulnera derechos fundamentales.', 'Después de la reconstrucción de los hechos, se procede al cálculo de la probabilidad del resultado con un grado de aproximación a la verdad, siendo baja, mediana o nula.', 'Analiza si los elementos obtenidos en la investigación le permiten sustentar o no una acusación y, en su caso, privilegiar la aplicación de mecanismos alternativos de solución de controversias.'],
    correcta: 1,
    explicacion: 'La exclusion de prueba es una garantia del debido proceso. Las pruebas obtenidas mediante tortura, coaccion, violacion de domicilio sin orden judicial o intervencion ilegal de comunicaciones deben ser excluidas.',
    nivel: 'Avanzado',
    tema: 'Procedimientos - Exclusión de Prueba'
  },
  {
    id: 258,
    pregunta: 'Que es el recurso de apelacion en el proceso penal?',
    opciones: ['Son las particularidades de las crestas papilares como bifurcaciones, terminaciones, ojos, puentes, ganchos, islotes y puntos.', 'Es la contraccion muscular progresiva que endurece el cuerpo, comenzando 2-4 horas post mortem, maxima a las 12 horas y desapareciendo a las 24-36 horas.', 'El cadáver se encuentra parcialmente suspendido, con alguna parte del cuerpo en contacto con el suelo.', 'Es el medio de impugnacion contra resoluciones judiciales, permitiendo que un tribunal superior revise la decision del juez de primera instancia.'],
    correcta: 3,
    explicacion: 'La apelacion puede interponerse contra sentencias condenatorias, autos que resuelven medidas cautelares y otras resoluciones importantes. El tribunal revisor puede confirmar, modificar o anular la resolucion recurrida.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Recursos Procesales'
  },
  {
    id: 259,
    pregunta: 'Que es el patron de gotas de sangre por salpicadura de impacto de alta velocidad?',
    opciones: ['Son gotas muy pequenas (menos de 1 mm) producidas por impactos de alta energia como disparos de arma de fuego o maquinaria industrial.', 'Son gotas de tamano medio (1-4 mm) producidas por impacto de objetos contundentes como martillos, bates o punos.', 'Procedimiento General de Criminalística de Campo, Procedimiento de Inspección a Vehículo y Procedimiento de Documentación Fotográfica.', 'Es el estudio de la victima del delito, analizando sus caracteristicas personales, estilo de vida, relaciones y comportamiento para comprender su rol en el evento criminal.'],
    correcta: 0,
    explicacion: 'Las gotas de alta velocidad son tan finas que pueden permanecer suspendidas en el aire (aerosol). Su tamano uniforme permite estimar la velocidad del impacto. Cuanto menor el tamano, mayor la velocidad.',
    nivel: 'Avanzado',
    tema: 'Sangre - Velocidad de Impacto'
  },
  {
    id: 260,
    pregunta: 'Que es el patron de gotas de sangre por salpicadura de impacto de media velocidad?',
    opciones: ['Son gotas muy pequenas (menos de 1 mm) producidas por impactos de alta energia como disparos de arma de fuego o maquinaria industrial.', 'Son gotas de tamano medio (1-4 mm) producidas por impacto de objetos contundentes como martillos, bates o punos.', 'Que cuando la sangre viaja por el aire, la tensión superficial hace que adopte una forma esférica, independientemente de la fuerza que la impulse.', 'Se divide el terreno en cuadrantes usando cuerdas o marcadores, y cada cuadrante se inspecciona sistematicamente.'],
    correcta: 1,
    explicacion: 'Las gotas de media velocidad son caracteristicas de agresiones con armas contundentes. Su tamano y distribucion pueden indicar el tipo de arma y la fuerza del impacto.',
    nivel: 'Avanzado',
    tema: 'Sangre - Velocidad de Impacto'
  },
  {
    id: 261,
    pregunta: 'Que es el patron de gotas de sangre por goteo pasivo?',
    opciones: ['Es la fotografia que muestra la relacion entre un indicio y su entorno, ubicandolo en el contexto de la escena.', 'Porque la sangre es el indicio más frecuente en escenas violentas, es ampliamente predecible y reproducible bajo condiciones similares, y permite estudiar el desplazamiento de víctima y victimario.', 'Es la disciplina que utiliza los dientes para la identificacion de personas, especialmente cuando el cuerpo esta carbonizado, esqueletizado o en avanzado estado de putrefaccion.', 'Son gotas grandes (4-6 mm o mas) producidas por la gravedad sin fuerza externa, como cuando la sangre gotea de una herida.'],
    correcta: 3,
    explicacion: 'Las gotas de goteo pasivo son uniformes en tamano y generalmente circulares si caen perpendicularmente. Su tamano depende de la altura de caida y la superficie de impacto.',
    nivel: 'Basico',
    tema: 'Sangre - Goteo Pasivo'
  },
  {
    id: 262,
    pregunta: 'Que es el patron de sangre por proyeccion arterial?',
    opciones: ['sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.', 'Que en condiciones ideales, cuando la sangre cae o viaja en el aire, se mantiene unida como una sola gota a menos que una fuerza externa la fragmenta.', 'Es el patron producido cuando una arteria es cortada y la sangre sale a presion en forma de chorro pulsante, creando un patron ondulado o en forma de arco.', 'Pueden identificar la marca y modelo del neumatico, el tipo de vehiculo, las caracteristicas de desgaste unicas y la direccion del desplazamiento.'],
    correcta: 2,
    explicacion: 'La sangre arterial es oxigenada (color rojo brillante) y sale a presion sincronizada con los latidos del corazon. El patron resultante muestra ondas o picos que corresponden a los pulsos cardiacos.',
    nivel: 'Avanzado',
    tema: 'Sangre - Patrón Arterial'
  },
  {
    id: 263,
    pregunta: 'Que es el patron de charco de sangre en material absorbente?',
    opciones: ['El PC es una estimación bidimensional (2D) de la ubicación de la fuente de sangre, mientras que el AO es tridimensional (3D) e incluye el eje Z (altura).', 'El cadáver se encuentra apoyado sobre su lado izquierdo.', 'La seguridad de los intervinientes y la preservacion de la escena. Se debe verificar que el lugar sea seguro antes de iniciar cualquier actividad.', 'Es la mancha formada por acumulacion de sangre en un material poroso como tela, alfombra o tierra. La sangre es absorbida y se extiende formando una mancha irregular.'],
    correcta: 3,
    explicacion: 'Los charcos en material absorbente tienen bordes irregulares y pueden mostrar saturacion completa del material. El tamano del charco no refleja directamente el volumen de sangre perdido porque parte se absorbe.',
    nivel: 'Intermedio',
    tema: 'Sangre - Charco'
  },
  {
    id: 264,
    pregunta: 'Que diferencia hay entre perito oficial y perito de parte?',
    opciones: ['El perito oficial es designado por el estado (Instituto de Medicina Legal, laboratorios forenses). El perito de parte es contratado por la defensa o la acusacion particular.', 'Son dispositivos que emiten un haz de luz visible de cualquier color distinto a la luz blanca, utilizados para optimizar la visualización de huellas lofoscópicas y fluidos corporales.', 'Es el metodo manual donde se estiran hilos desde cada mancha de sangre a lo largo del eje mayor, siguiendo el angulo de impacto, hasta que convergen en el punto de origen.', 'Un hematoma es la acumulacion de sangre en los tejidos por rotura de vasos sanguineos, formando un bulto. Una equimosis es la infiltracion sanguinea difusa sin abultamiento, como un moreton.'],
    correcta: 0,
    explicacion: 'Ambos tipos de peritos deben ser imparciales y basar sus conclusiones en la ciencia. La diferencia es quien los designa y paga. El perito oficial suele tener mayor credibilidad por su independencia institucional.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Peritos'
  },
  {
    id: 265,
    pregunta: 'Que es el interrogatorio directo del perito?',
    opciones: ['Es la etapa del proceso penal donde se exponen ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, para obtener una sentencia.', 'Es el interrogatorio realizado por la parte contraria despues del directo, con el objetivo de cuestionar la credibilidad del perito, sus metodos o sus conclusiones.', 'Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.', 'Es el interrogatorio realizado por la parte que presento al perito, donde este explica sus calificaciones, los procedimientos realizados, los resultados y las conclusiones.'],
    correcta: 3,
    explicacion: 'El interrogatorio directo sigue una estructura: presentacion del perito (curriculum), fundamentos de la pericia, procedimientos realizados, resultados obtenidos y conclusiones. Debe ser claro y didactico.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Juicio Oral'
  },
  {
    id: 266,
    pregunta: 'Que es el contra interrogatorio del perito?',
    opciones: ['Es el interrogatorio realizado por la parte contraria despues del directo, con el objetivo de cuestionar la credibilidad del perito, sus metodos o sus conclusiones.', 'Es la etapa del proceso penal donde se exponen ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, para obtener una sentencia.', 'Es el interrogatorio realizado por la parte que presento al perito, donde este explica sus calificaciones, los procedimientos realizados, los resultados y las conclusiones.', 'Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.'],
    correcta: 0,
    explicacion: 'El contra interrogatorio busca debilitar la prueba pericial. Puede atacar: la falta de experiencia del perito, errores en los procedimientos, interpretaciones alternativas de los resultados o contradicciones internas.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Juicio Oral'
  },
  {
    id: 267,
    pregunta: 'Que es el metodo de carbonización en incendios?',
    opciones: ['Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'Es la disciplina que determina el origen y causa de un incendio, distinguiendo entre accidentes, fallas electricas e incendios intencionales.', 'Fijacion escrita (descripcion narrativa), fijacion fotografica, fijacion videografica y fijacion planimetrica (croquis y planos).', 'Es la tecnica para determinar el punto de origen de un incendio analizando el patron de carbonización: la madera se carboniza mas profundamente donde el fuego ardid por mas tiempo.'],
    correcta: 3,
    explicacion: 'El patron de carbonización permite rastrear el origen del fuego. Los conos de carbonización apuntan hacia la fuente del calor. La profundidad de la carbonización indica la duracion de la exposicion al fuego.',
    nivel: 'Avanzado',
    tema: 'Incendios - Investigación'
  },
  {
    id: 268,
    pregunta: 'Que son los acelerantes en incendios intencionales?',
    opciones: ['Los que no requieren: inspección del lugar, revisión corporal, inspección de vehículos, levantamiento de cadáver. Los que sí: exhumaciones, órdenes de cateo, intervención de comunicaciones y toma de muestras cuando la persona se niega.', 'sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.', 'Son sustancias inflamables como gasolina, keroseno, alcohol o solventes que se usan para iniciar o propagar un incendio intencional.', 'Es el paso 4 del análisis BPA, donde se identifican y etiquetan los diferentes patrones de manchas de sangre en la escena para su posterior análisis.'],
    correcta: 2,
    explicacion: 'Los acelerantes dejan residuos detectables mediante cromatografia de gases. Se recolectan muestras de escombros y se analizan en laboratorio. Su presencia indica intencionalidad.',
    nivel: 'Avanzado',
    tema: 'Incendios - Acelerantes'
  },
  {
    id: 269,
    pregunta: 'Que es la prueba de la llama en un incendio?',
    opciones: ['Es el acto de investigacion mediante el cual el perito observa, documenta y analiza el lugar de los hechos o el lugar del hallazgo.', 'Es la reconstruccion de multiples trayectorias de sangre desde diferentes puntos de impacto para determinar la dinamica completa del evento.', 'Es el paso 8 del análisis BPA, donde se revisan y validan los cálculos, mediciones y conclusiones para asegurar la precisión y confiabilidad del análisis.', 'Es la visualizacion del patron de las llamas: las llamas se elevan en forma de "V" invertida desde el punto de origen, siendo mas anchas en la parte superior.'],
    correcta: 3,
    explicacion: 'El patron de "V" invertida es caracteristico de incendios. El punto mas bajo de la "V" senala el origen del fuego. Las paredes y objetos muestran este patron que guia al investigador.',
    nivel: 'Avanzado',
    tema: 'Incendios - Patrones de Llama'
  },
  {
    id: 270,
    pregunta: 'Que es el patron de quemadura por cebo en incendios?',
    opciones: ['Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.', 'Es el metodo manual donde se estiran hilos desde cada mancha de sangre a lo largo del eje mayor, siguiendo el angulo de impacto, hasta que convergen en el punto de origen.', 'Recoleccion, embalaje, rotulacion, transporte, almacenamiento, analisis y disposicion final del indicio.', 'Es un patron de quemadura intensa y localizada que indica el uso de un acelerante o material de cebo para iniciar el fuego.'],
    correcta: 3,
    explicacion: 'El cebo puede ser un trapo con gasolina, un periodico, o cualquier material que facilite la ignicion. La quemadura en ese punto es mas intensa que en areas circundantes.',
    nivel: 'Avanzado',
    tema: 'Incendios - Patrones de Quemadura'
  },
  {
    id: 271,
    pregunta: 'Que es la inspeccion tecnica ocular?',
    opciones: ['Es el documento tecnico-cientifico donde el perito expone los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia.', 'La dirección de la trayectoria de la gota. La cola apunta hacia donde se dirigía la gota.', 'Son las elevaciones de la dermis que forman los dibujos caracteristicos en las yemas de los dedos, palmas y plantas de los pies.', 'Es el acto de investigacion mediante el cual el perito observa, documenta y analiza el lugar de los hechos o el lugar del hallazgo.'],
    correcta: 3,
    explicacion: 'La inspeccion tecnica ocular es el primer contacto del perito con la escena. Incluye la observacion directa, la busqueda de indicios, la documentacion fotografica y la elaboracion del croquis.',
    nivel: 'Basico',
    tema: 'Procedimientos - Inspección Ocular'
  },
  {
    id: 272,
    pregunta: 'Que es el croquis planimetrico?',
    opciones: ['Es la representacion grafica a escala del lugar de los hechos, mostrando la distribucion de los indicios y las distancias entre ellos.', '1. Asegurar y preservar la escena, 2. Observación preliminar, 3. Documentación fotográfica y fijación escrita y métrica, 4. Marcaje y clasificación inicial de patrones, 5. Medición de manchas seleccionadas, 6. Cálculo de ángulos y trayectorias, 7. Reconstrucción del evento, 8. Control de calidad y análisis crítico, 9. Integración con otras evidencias, 10. Elaboración de informe técnico.', 'Cabello sin raiz (sin bulbo piloso), sangre hemolizada por calor, muestras contaminadas con reactivos quimicos y muestras muy degradadas por el tiempo.', 'Que la sangre, al tener propiedades físicas consistentes, produce patrones reproducibles bajo las mismas condiciones, permitiendo su estudio científico.'],
    correcta: 0,
    explicacion: 'El croquis planimetrico puede ser simple (a mano alzada con medidas) o a escala (con instrumentos de medicion). Debe incluir orientacion (norte), referencias fijas y leyenda de indicios.',
    nivel: 'Intermedio',
    tema: 'Planimetría - Croquis'
  },
  {
    id: 273,
    pregunta: 'Que es la fotografia de conjunto en la escena?',
    opciones: ['Es la fotografia que muestra una vision general de toda la escena, capturando el contexto completo del lugar de los hechos.', 'Inspección del lugar del hecho, inspección de lugar distinto, inspección de personas, revisión corporal, inspección de vehículos, levantamiento e identificación de cadáver, aportación de comunicaciones entre particulares, reconocimiento de personas, entrega vigilada, entrevista de testigos y recompensas.', 'El Dr. Edmond Locard, medico y criminalista frances (1877-1966), quien establecio que todo contacto deja un rastro.', 'Es un reactivo utilizado para la deteccion de proteinas en血液 (sangre), produciendo una coloracion azul en presencia de proteinas sanguineas.'],
    correcta: 0,
    explicacion: 'Las fotografias de conjunto se toman desde los cuatro puntos cardinales (norte, sur, este, oeste) para mostrar la escena desde todas las perspectivas. Permiten entender la distribucion espacial.',
    nivel: 'Basico',
    tema: 'Fotografía Forense - Conjunto'
  },
  {
    id: 274,
    pregunta: 'Que es la fotografia de detalle en la escena?',
    opciones: ['94% acuosa (plasma) y 6% de eritrocitos (globulos rojos). El plasma contiene proteinas, electrolitos y factores de coagulacion. Los eritrocitos contienen hemoglobina.', 'Es la fotografia que muestra un indicio especifico con maximo detalle, incluyendo testigo metrico para permitir mediciones.', 'Que cuando la sangre viaja por el aire, la tensión superficial hace que adopte una forma esférica, independientemente de la fuerza que la impulse.', 'Es un acto de investigación que no requiere autorización judicial, consistente en la observación y documentación del lugar donde ocurrió el evento delictivo o donde fue encontrado el cadáver.'],
    correcta: 1,
    explicacion: 'Las fotografias de detalle se toman despues de las de conjunto y relacion. Muestran cada indicio individualmente, con testigo metrico y numero de evidencia visible.',
    nivel: 'Basico',
    tema: 'Fotografía Forense - Detalle'
  },
  {
    id: 275,
    pregunta: 'Que es la fotografia macro en criminalistica?',
    opciones: ['Requiere autorización judicial cuando la persona requerida se niegue a proporcionar la muestra, excepto si es la víctima u ofendido.', 'Es la fotografia de objetos muy pequenos (como huellas dactilares, pelos o fibras) utilizando lentes de aumento o microscopio.', 'Son muestras conocidas tomadas de la victima, sospechoso o escena para comparar con las evidencias cuestionadas (sangre, cabellos, fibras, etc.).', 'Es la representación gráfica y métrica de un espacio de terreno visto desde arriba (vista en planta), utilizada para documentar la escena del crimen.'],
    correcta: 1,
    explicacion: 'La fotografia macro requiere equipos especializados como lentes macro o microscopios con camara incorporada. Permite documentar detalles microscopicos no visibles a simple vista.',
    nivel: 'Avanzado',
    tema: 'Fotografía Forense - Macro'
  },
  {
    id: 276,
    pregunta: 'Que es la fotografia con luz ultravioleta?',
    opciones: ['Emplea actos y técnicas de investigación para llegar a la verdad histórica de un hecho presuntamente delictuoso. Coordina actividades de campo, realiza entrevistas, coordina con peritos, brinda atención a víctimas, preserva el lugar e implementa cadena de custodia.', 'Es la fotografia de objetos muy pequenos (como huellas dactilares, pelos o fibras) utilizando lentes de aumento o microscopio.', '7.65 m/s aproximadamente.', 'Es la tecnica fotografica que utiliza luz UV para revelar evidencias no visibles a simple vista, como fluidos corporales, huellas latentes o alteraciones en documentos.'],
    correcta: 3,
    explicacion: 'Muchas sustancias biologicas y quimicas fluorescen bajo luz UV. La fotografia UV requiere filtros especiales en la camara y fuentes de luz UV. Es util para detectar sangre lavada o semen.',
    nivel: 'Avanzado',
    tema: 'Fotografía Forense - UV'
  },
  {
    id: 277,
    pregunta: 'Que es la fotografia con infrarrojo en criminalistica?',
    opciones: ['La fotografía de la leyenda (formato de información de caso) con la hora de inicio de la diligencia.', 'Es la tecnica fotografica que utiliza luz infrarroja para revelar evidencias ocultas, como tatuajes en cuerpos carbonizados, escrituras borradas o manchas en telas oscuras.', 'Lo último que se seca es el centro de la gota y la periferia es lo primero que se seca.', 'Es el principio procesal que exige que el juez que dicta la sentencia haya presenciado directamente la practica de las pruebas, incluyendo el testimonio del perito.'],
    correcta: 1,
    explicacion: 'La luz infrarroja penetra capas superficiales y puede revelar lo que esta debajo. Es util para leer documentos quemados, detectar fraudes en obras de arte y visualizar lesiones en piel oscura.',
    nivel: 'Avanzado',
    tema: 'Fotografía Forense - Infrarrojo'
  },
  {
    id: 278,
    pregunta: 'Que es la inspeccion de vehiculos en criminalistica?',
    opciones: ['Es el examen sistematico de un vehiculo relacionado con un delito, incluyendo su exterior, interior, maletero, motor y parte inferior.', 'Es la evaluacion forense integral de la victima que incluye examen fisico, psicologico y social para documentar evidencias de violencia domestica o de genero.', 'Establece que todo contacto entre dos objetos deja un rastro: el delincuente lleva consigo algo de la escena y deja algo suyo en ella. Es el fundamento de la criminalistica moderna.', 'Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados. Requiere gafas filtro rojo.'],
    correcta: 0,
    explicacion: 'La inspeccion vehicular busca evidencias como sangre, huellas, fibras, proyectiles, herramientas de forzamiento, y cualquier indicio relacionado con el delito. Se sigue un orden sistematico.',
    nivel: 'Intermedio',
    tema: 'Inspección Vehicular - Procedimiento'
  },
  {
    id: 279,
    pregunta: 'Que documentos se requieren para una inspeccion vehicular?',
    opciones: ['La leyenda o formato de informacion del caso, la solicitud de pericia, el protocolo de inspeccion vehicular, el formato de cadena de custodia y el formato de informe pericial.', 'Es la mancha de sangre resultado de la acumulación de sangre líquida en una superficie.', 'Se toman fotografias siguiendo las manecillas del reloj: frontal, lateral izquierdo, trasero, lateral derecho, interior delantero, interior trasero, maletero y motor.', 'Apoya al investigador durante la etapa de investigación, dándole dirección jurídica sin usurpar el papel investigador. Coordina la práctica de diligencias pertinentes y útiles.'],
    correcta: 0,
    explicacion: 'Todos los documentos deben ser llenados correctamente para garantizar la validez legal de la pericia. La leyenda incluye numero de caso, fecha, lugar, solicitante y perito actuante.',
    nivel: 'Intermedio',
    tema: 'Inspección Vehicular - Documentación'
  },
  {
    id: 280,
    pregunta: 'Que es la prueba de absorcion atomica para GSR?',
    opciones: ['Es la tecnica analitica que detecta y cuantifica la presencia de plomo, bario y antimonio (elementos caracteristicos de residuos de disparo) en las manos del sospechoso.', 'Es un sistema de clasificacion dactiloscopica que categoriza las huellas dactilares en cuatro tipos: arco, presilla interna, presilla externa y verticilo.', 'Son partículas microscopicas de plomo, bario y antimonio que se expulsan al disparar un arma de fuego y se depositan en las manos y ropa del tirador.', 'Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.'],
    correcta: 0,
    explicacion: 'La absorcion atomica (AA) es una tecnica sensible y especifica para GSR. Se toman hisopados de las manos (dorso y palma) y se analizan en laboratorio. La presencia de los tres elementos confirma el disparo.',
    nivel: 'Avanzado',
    tema: 'Balística - GSR'
  },
  {
    id: 281,
    pregunta: 'Que es el analisis de patrones de manchas de sangre en superficies curvas?',
    opciones: ['Requiere autorización judicial cuando la persona requerida se niegue a proporcionar la muestra, excepto si es la víctima u ofendido.', 'Es el analisis de BPA en superficies no planas como cilindros o esferas, donde la geometria de la superficie afecta la forma y distribucion de las manchas.', 'Indica que el martillo fue utilizado como arma contundente para golpear a la victima, causando salpicadura de sangre por impacto, y luego fue depositado sobre una superficie con sangre (transferencia).', 'Es la reconstruccion de multiples trayectorias de sangre desde diferentes puntos de impacto para determinar la dinamica completa del evento.'],
    correcta: 1,
    explicacion: 'En superficies curvas, la gota de sangre se deforma de manera diferente que en superficies planas. El analisis debe considerar la curvatura para calcular correctamente los angulos de impacto.',
    nivel: 'Avanzado',
    tema: 'Sangre - BPA Avanzado'
  },
  {
    id: 282,
    pregunta: 'Que es el analisis de trayectorias multiples en BPA?',
    opciones: ['Es la reconstruccion de multiples trayectorias de sangre desde diferentes puntos de impacto para determinar la dinamica completa del evento.', 'Es el analisis de BPA en superficies no planas como cilindros o esferas, donde la geometria de la superficie afecta la forma y distribucion de las manchas.', 'Pueden identificar la marca y modelo del zapato, estimar la altura y peso de la persona, determinar la direccion del movimiento y vincular a un sospechoso con la escena.', 'Definiendo el problema (pregunta investigativa), recolectando información, postulando una hipótesis, clasificando y organizando la información (actos de investigación), ponderando las hipótesis y definiendo la conclusión investigativa.'],
    correcta: 0,
    explicacion: 'En eventos con multiples golpes o disparos, se analizan las trayectorias de cada conjunto de gotas para reconstruir la secuencia completa. Esto permite determinar cuantos impactos hubo y en que orden.',
    nivel: 'Avanzado',
    tema: 'Sangre - BPA Avanzado'
  },
  {
    id: 283,
    pregunta: 'Que es la tecnica de hilos para determinar el punto de origen en BPA?',
    opciones: ['Es un patron de quemadura intensa y localizada que indica el uso de un acelerante o material de cebo para iniciar el fuego.', 'Es un acto que no requiere autorización judicial, consistente en el examen minucioso del cuerpo de una persona para buscar evidencias relacionadas con el delito.', 'Es el metodo manual donde se estiran hilos desde cada mancha de sangre a lo largo del eje mayor, siguiendo el angulo de impacto, hasta que convergen en el punto de origen.', 'Fijacion escrita (descripcion narrativa), fijacion fotografica, fijacion videografica y fijacion planimetrica (croquis y planos).'],
    correcta: 2,
    explicacion: 'Esta tecnica manual es util para demostraciones visuales en juicio. Los hilos representan las trayectorias de las gotas. El punto donde convergen senala la ubicacion de la fuente de sangre en el momento del impacto.',
    nivel: 'Intermedio',
    tema: 'Sangre - Punto de Origen'
  },
  {
    id: 284,
    pregunta: 'Que es la formula para calcular el angulo de impacto?',
    opciones: ['Que mediante la relación entre el ancho y el largo de una mancha elíptica, aplicando la función seno, se puede calcular el ángulo de impacto.', 'Porque la relación ancho/largo es aproximadamente 1, y al aplicar la función seno (sen⁻¹(1) = 90°), no es posible determinar la dirección de la trayectoria.', 'Que solo las manchas con forma elíptica definida y ángulo de impacto entre 5° y 40° son útiles para el análisis reconstructivo. Las manchas circulares (90°) no sirven.', 'sen(θ) = ancho / largo. El angulo de impacto (θ) se calcula como el arcoseno de la relacion entre el ancho y el largo de la mancha de sangre.'],
    correcta: 3,
    explicacion: 'Por ejemplo, si una mancha mide 10 mm de largo y 5 mm de ancho: sen(θ) = 5/10 = 0.5. θ = sen⁻¹(0.5) = 30°. Esto significa que la gota impacto la superficie con un angulo de 30 grados.',
    nivel: 'Intermedio',
    tema: 'Sangre - Cálculo de Ángulos'
  },
  {
    id: 285,
    pregunta: 'Como se determina la altura de caida de una gota de sangre?',
    opciones: ['Se estima por el diametro de la gota: a mayor altura de caida, mayor diametro de la mancha (hasta alcanzar la velocidad terminal a ~7 metros).', 'Es la contraccion muscular progresiva que endurece el cuerpo, comenzando 2-4 horas post mortem, maxima a las 12 horas y desapareciendo a las 24-36 horas.', 'Puede generarse sugestión involuntaria hacia el reconocedor.', 'Reunión final de evaluación, recorrido final del lugar de los hechos, traslado de personal e indicios, y envío de indicios y solicitudes al laboratorio.'],
    correcta: 0,
    explicacion: 'Una gota que cae desde 1 metro produce una mancha de aproximadamente 15-20 mm. Desde 2 metros, 20-25 mm. Mas alla de 7 metros, el diametro no aumenta porque la gota alcanza su velocidad terminal (7.65 m/s).',
    nivel: 'Intermedio',
    tema: 'Sangre - Altura de Caída'
  },
  {
    id: 286,
    pregunta: 'Que son las gotas satelite en BPA?',
    opciones: ['Es la tecnica para determinar el punto de origen de un incendio analizando el patron de carbonización: la madera se carboniza mas profundamente donde el fuego ardid por mas tiempo.', 'Es la región del espectro electromagnético que el ojo humano es capaz de percibir, con longitudes de onda entre 400 y 750 nm.', 'Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.', 'Son gotas pequeñas que se separan de la gota principal cuando impacta una superficie, formando pequenas manchas alrededor de la mancha principal.'],
    correcta: 3,
    explicacion: 'Las gotas satelite se forman por la fragmentacion de la gota principal al impactar. Su cantidad y distribucion dependen de la velocidad, el angulo y la rugosidad de la superficie. Cuanto mayor la velocidad, mas satelites.',
    nivel: 'Intermedio',
    tema: 'Sangre - Satélites'
  },
  {
    id: 287,
    pregunta: 'Que es el patron de bordes festoneados en BPA?',
    opciones: ['Son los bordes irregulares y ondulados que se forman alrededor de una mancha de sangre cuando la gota impacta a alta velocidad o con gran fuerza.', 'Se usa para impresiones tratadas con cianoacrilato + tintes fluorocromados, Ardrox y Amarillo Básico. Requiere gafas filtro amarillo o naranja.', 'Es la reunión que se realiza después de completar el procesamiento de la escena para evaluar el trabajo realizado y asegurar que no se haya omitido ninguna evidencia.', 'Es un reactivo químico utilizado para la detección de sangre latente (no visible) en la escena del crimen, que produce quimioluminiscencia al contacto con la hemoglobina.'],
    correcta: 0,
    explicacion: 'Los bordes festoneados son caracteristicos de impactos de alta energia. Cuanto mas pronunciado el festoneado, mayor la fuerza del impacto. Este patron ayuda a estimar la velocidad del impacto.',
    nivel: 'Avanzado',
    tema: 'Sangre - Morfología'
  },
  {
    id: 288,
    pregunta: 'Que es el patron de espina en BPA?',
    opciones: ['Es la proyeccion alargada y puntiaguda que se forma en un extremo de la mancha de sangre, indicando la direccion del movimiento de la gota al impactar.', 'Que los extremos puntiagudos de las manchas de sangre indican la dirección en que viajaba la gota al momento del impacto.', 'La dirección de la trayectoria de la gota. La cola apunta hacia donde se dirigía la gota.', 'Que la parte más redonda de una mancha de sangre es la que primero hizo contacto con la superficie, indicando el punto de impacto inicial.'],
    correcta: 0,
    explicacion: 'La espina (o cola) apunta en la direccion del movimiento. La parte mas redonda de la mancha es el punto de impacto inicial. Cuando la espina se separa completamente, forma un satelite.',
    nivel: 'Intermedio',
    tema: 'Sangre - Determinación de Trayectoria'
  },
  {
    id: 289,
    pregunta: 'Que es el principio de que la gota de sangre mantiene forma esferica en el aire?',
    opciones: ['Viscosidad, fuerzas superficiales (cohesión y adhesión), tensión superficial, velocidad terminal y capilaridad.', 'La tension superficial mantiene las moleculas de sangre unidas en forma esferica mientras viaja por el aire, independientemente de la fuerza que la impulse.', 'Es la fuerza que mantiene las moléculas unidas, permitiendo que la sangre mantenga su forma esférica cuando está en caída libre.', '7.65 m/s aproximadamente.'],
    correcta: 1,
    explicacion: 'La forma esferica es la configuracion de menor energia superficial para un liquido. Cuando la gota impacta una superficie, la tension superficial se rompe y la gota se deforma segun el angulo y la velocidad.',
    nivel: 'Basico',
    tema: 'Sangre - Propiedades Físicas'
  },
  {
    id: 290,
    pregunta: 'Que es la planimetria con escaner laser 3D?',
    opciones: ['Son gotas grandes (4-6 mm o mas) producidas por la gravedad sin fuerza externa, como cuando la sangre gotea de una herida.', 'Es la tecnologia que utiliza escaner laser para crear modelos tridimensionales precisos de la escena del crimen, capturando millones de puntos de medicion.', 'Que la sangre, al tener propiedades físicas consistentes, produce patrones reproducibles bajo las mismas condiciones, permitiendo su estudio científico.', 'Es la disminucion gradual de la temperatura corporal hasta alcanzar la temperatura ambiente, perdiendo aproximadamente 1 grado Celsius por hora.'],
    correcta: 1,
    explicacion: 'El escaner laser 3D permite documentar la escena con precision milimetrica. Genera una nube de puntos que puede visualizarse en 3D y desde cualquier angulo. Es util para preservar virtualmente la escena.',
    nivel: 'Avanzado',
    tema: 'Planimetría - 3D'
  },
  {
    id: 291,
    pregunta: 'Que es la fotogrametria forense?',
    opciones: ['Minimizar el riesgo de pérdida o contaminación debida a personas, animales o condiciones ambientales, y anticipar si es necesario el levantamiento del cuerpo o la recolección de indicios.', 'Es la tecnica que utiliza fotografias multiples desde diferentes angulos para crear modelos 3D de la escena o de los indicios.', 'Vista en alzado (de frente), vista en planta (desde arriba) y vista de perfil (desde un lateral).', 'Es la representacion grafica a escala del lugar de los hechos, mostrando la distribucion de los indicios y las distancias entre ellos.'],
    correcta: 1,
    explicacion: 'La fotogrametria permite medir distancias y angulos a partir de fotografias. Es una alternativa economica al escaner laser. Se utilizan programas especializados que procesan las imagenes para generar el modelo 3D.',
    nivel: 'Avanzado',
    tema: 'Planimetría - Fotogrametría'
  },
  {
    id: 292,
    pregunta: 'Que es el informe pericial?',
    opciones: ['Es el documento tecnico-cientifico donde el perito expone los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia.', 'Número único de caso, número interno de caso, fecha de emisión, nombre del cliente, dirección del cliente y motivación de la inspección.', 'Es el procedimiento documentado que garantiza la integridad, preservación y trazabilidad de los indicios desde su recolección en la escena hasta su presentación en juicio.', 'Numero de caso, perito actuante, solicitante, motivacion, metodologia, descripcion de la evidencia, resultados, discusion, conclusiones, fecha y firma.'],
    correcta: 0,
    explicacion: 'El informe pericial debe ser claro, objetivo, fundamentado y comprensible para el juez. Incluye antecedentes, metodologia, resultados, discusion y conclusiones. Debe ser presentado en el plazo establecido.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Informe Pericial'
  },
  {
    id: 293,
    pregunta: 'Que elementos debe contener un informe pericial?',
    opciones: ['Número único de caso, número interno de caso, fecha de emisión, nombre del cliente, dirección del cliente y motivación de la inspección.', 'Es el documento tecnico-cientifico donde el perito expone los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia.', 'Numero de caso, perito actuante, solicitante, motivacion, metodologia, descripcion de la evidencia, resultados, discusion, conclusiones, fecha y firma.', 'Es la tecnologia que utiliza escaner laser para crear modelos tridimensionales precisos de la escena del crimen, capturando millones de puntos de medicion.'],
    correcta: 2,
    explicacion: 'El informe debe incluir tambien los anexos (fotografias, graficos, tablas) que respaldan las conclusiones. La estructura debe seguir los protocolos institucionales establecidos.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Informe Pericial'
  },
  {
    id: 294,
    pregunta: 'Que es la ratificacion del peritaje en juicio?',
    opciones: ['Es la declaracion del perito ante el tribunal, explicando los procedimientos realizados, los resultados obtenidos y las conclusiones de su pericia, sometido a interrogatorio y contra interrogatorio.', 'Es el acto procesal donde el perito comparece ante el tribunal para ratificar y explicar el contenido de su informe pericial.', 'Es la etapa del proceso penal donde se exponen ante el juez o tribunal las pruebas y alegatos que sustentan la teoría del caso, para obtener una sentencia.', 'Es el interrogatorio realizado por la parte que presento al perito, donde este explica sus calificaciones, los procedimientos realizados, los resultados y las conclusiones.'],
    correcta: 1,
    explicacion: 'La ratificacion incluye la lectura del informe, la explicacion de la metodologia y la respuesta a preguntas de las partes. El perito debe defender sus conclusiones con argumentos cientificos solidos.',
    nivel: 'Intermedio',
    tema: 'Procedimientos - Juicio Oral'
  },
  {
    id: 295,
    pregunta: 'Que es el perfil criminal?',
    opciones: ['Es el conjunto de caracteristicas psicologicas y conductuales del probable autor de un delito, elaborado a partir del analisis de la escena y el modus operandi.', 'Es un objeto de dimensiones conocidas (generalmente una regla o escala) que se coloca junto al indicio para permitir la medicion precisa en la fotografia.', 'El perito oficial es designado por el estado (Instituto de Medicina Legal, laboratorios forenses). El perito de parte es contratado por la defensa o la acusacion particular.', 'Es la mancha formada por acumulacion de sangre en un material poroso como tela, alfombra o tierra. La sangre es absorbida y se extiende formando una mancha irregular.'],
    correcta: 0,
    explicacion: 'El perfil criminal se utiliza en casos de homicidios seriales, violaciones y otros delitos violentos. Analiza la escena, la victimologia y el modus operandi para determinar caracteristicas del agresor.',
    nivel: 'Avanzado',
    tema: 'Perfil Criminal - General'
  },
  {
    id: 296,
    pregunta: 'Que es el modus operandi en criminalistica?',
    opciones: ['Es la forma particular en que un delincuente comete sus delitos, incluyendo las tecnicas, herramientas y procedimientos utilizados.', 'Es un dibujo a mano alzada que representa la distribución del lugar de los hechos, incluyendo la ubicación de los indicios y las medidas correspondientes.', 'Número único de caso, número interno de caso, fecha de emisión, nombre del cliente, dirección del cliente y motivación de la inspección.', 'Verificar la muerte de la víctima preferentemente a través del personal adecuado, documentando la identidad de quien la lleva a cabo.'],
    correcta: 0,
    explicacion: 'El modus operandi puede cambiar con el tiempo (el delincuente aprende y mejora). Incluye: seleccion de la victima, metodos de abordaje, armas utilizadas y forma de abandono de la escena.',
    nivel: 'Intermedio',
    tema: 'Identificación - Modus Operandi'
  },
  {
    id: 297,
    pregunta: 'Que es la firma del delincuente?',
    opciones: ['Tienen forma de media luna debido a la mezcla de sangre con los gases de respiración cuando el pulmón está perforado.', 'Son los actos innecesarios para la comision del delito que realiza el agresor para satisfacer necesidades psicologicas, como atar a la victima de una manera particular o dejar un objeto en la escena.', 'Identificar y documentar el rol de los presentes, obtener información de testigos, retirar personal no esencial, establecer contacto con el primer respondiente, controlar riesgos, confirmar la muerte, preservar la integridad del lugar, documentar y asegurar la evidencia física, y levantar y embalar el cuerpo.', 'Un hematoma es la acumulacion de sangre en los tejidos por rotura de vasos sanguineos, formando un bulto. Una equimosis es la infiltracion sanguinea difusa sin abultamiento, como un moreton.'],
    correcta: 1,
    explicacion: 'La firma es un patron conductual que refleja la personalidad del agresor. A diferencia del modus operandi, la firma no cambia porque responde a necesidades psicologicas profundas y estables.',
    nivel: 'Avanzado',
    tema: 'Perfil Criminal - Firma'
  },
  {
    id: 298,
    pregunta: 'Que es la victimologia forense?',
    opciones: ['Es la representacion grafica a escala del lugar de los hechos, mostrando la distribucion de los indicios y las distancias entre ellos.', 'Tienen forma de media luna debido a la mezcla de sangre con los gases de respiración cuando el pulmón está perforado.', 'Es el estudio de la victima del delito, analizando sus caracteristicas personales, estilo de vida, relaciones y comportamiento para comprender su rol en el evento criminal.', 'Es la disciplina que estudia restos oseos humanos para determinar sexo, edad, estatura, origen racial y posibles causas de muerte.'],
    correcta: 2,
    explicacion: 'La victimologia ayuda a establecer patrones de seleccion de victimas, entender la dinamica del delito y generar hipotesis investigativas. Analiza factores de riesgo y vulnerabilidad de la victima.',
    nivel: 'Avanzado',
    tema: 'Victimología - General'
  },
  {
    id: 299,
    pregunta: '¿Qué es BPA Platform y cuál es su función en el análisis de sangre?',
    opciones: ['Es un reactivo utilizado para la deteccion de proteinas en血液 (sangre), produciendo una coloracion azul en presencia de proteinas sanguineas.', 'Es una plataforma de software diseñada específicamente para el análisis automatizado de patrones de manchas de sangre, permitiendo el cálculo de ángulos de impacto, trayectorias y áreas de origen.', 'HemoSpat, Amped FIVE, FAROZONE y BPA PLATFORM son los principales software forenses para el análisis reconstructivo de patrones de manchas de sangre.', 'Es un sistema de escaneo láser 3D que captura la escena del crimen con alta precisión milimétrica, permitiendo la reconstrucción virtual y el análisis de patrones de manchas de sangre.'],
    correcta: 1,
    explicacion: 'BPA Platform integra herramientas de cálculo trigonométrico, visualización 3D y generación de informes periciales. A diferencia de software genérico de imagen, BPA Platform está optimizado exclusivamente para los protocolos de análisis BPA, reduciendo errores humanos en la reconstrucción de la escena.',
    nivel: 'Avanzado',
    tema: 'Sangre - Software Forense'
  },
  {
    id: 300,
    pregunta: '¿Qué es FAROZONE y cómo se utiliza en el análisis de la escena del crimen?',
    opciones: ['Es una plataforma de software diseñada específicamente para el análisis automatizado de patrones de manchas de sangre, permitiendo el cálculo de ángulos de impacto, trayectorias y áreas de origen.', 'HemoSpat, Amped FIVE, FAROZONE y BPA PLATFORM son los principales software forenses para el análisis reconstructivo de patrones de manchas de sangre.', 'Huellas visibles (positivas, con sangre, tinta, etc.), huellas plasticas (en superficies blandas como masilla, jabon) y huellas latentes (invisibles, requieren revelado).', 'Es un sistema de escaneo láser 3D que captura la escena del crimen con alta precisión milimétrica, permitiendo la reconstrucción virtual y el análisis de patrones de manchas de sangre.'],
    correcta: 3,
    explicacion: 'FAROZONE utiliza tecnología LiDAR para crear nubes de puntos tridimensionales de la escena. En BPA, permite medir distancias, alturas y ángulos con exactitud, facilitando el cálculo del área de origen y la documentación pericial para presentación en juicio.',
    nivel: 'Avanzado',
    tema: 'Sangre - Software Forense'
  },
];