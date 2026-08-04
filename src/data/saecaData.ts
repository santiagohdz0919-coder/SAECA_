import { ComponentSpec, ProcessStep } from '../types';

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: 1,
    title: 'Detección Inicial',
    subtitle: '1 Sensor Infrarrojo (IR) de Presencia',
    description: 'El sistema detecta la colocación de un objeto al inicio de la banda de tracción mediante el sensor infrarrojo (IR). La lectura activa el microcontrolador ESP32 y habilita el módulo puente H L298N para energizar los motores DC.',
    componentUsed: '1 Sensor Infrarrojo (IR)',
    sensorType: 'Óptico / Infrarrojo',
    actionDetail: 'Señal digital enviada al ESP32 para activar los motores DC a través del puente H L298N.',
    highlightColor: 'from-amber-500 to-orange-600'
  },
  {
    number: 2,
    title: 'Medición Volumétrica',
    subtitle: '1 Sensor Ultrasónico HC-SR04',
    description: 'Al desplazarse el paquete, pasa por debajo del sensor ultrasónico HC-SR04. El ESP32 calcula la altura exacta y clasifica la pieza en: Chica (2 cm o menos), Mediana (más de 2 cm a 3 cm) o Grande (más de 3 cm a 6.5 cm).',
    componentUsed: '1 Sensor Ultrasónico HC-SR04',
    sensorType: 'Acústico Ultrasónico 40 kHz',
    actionDetail: 'Clasificación: Chica (≤ 2.0 cm) | Mediana (2.1 cm a 3.0 cm) | Grande (3.1 cm a 6.5 cm).',
    highlightColor: 'from-blue-500 to-indigo-600'
  },
  {
    number: 3,
    title: 'Clasificación Automatizada',
    subtitle: '2 Servomotores SG90 y Desvío Lateral',
    description: 'De acuerdo al tamaño detectado, el ESP32 genera pulsos PWM a los servomotores pequeños azules SG90. El Servo 1 acciona el brazo para piezas Chicas (≤ 2 cm); el Servo 2 desvía piezas Medianas (> 2 a 3 cm); las piezas Grandes (> 3 a 6.5 cm) continúan recto.',
    componentUsed: '2 Servomotores SG90 y Módulo L298N',
    sensorType: 'Electromecánico PWM (SG90 9g)',
    actionDetail: 'Servo 1: Desvía Chica (≤ 2 cm) | Servo 2: Desvía Mediana (> 2 a 3 cm) | Recto: Grande (> 3 a 6.5 cm).',
    highlightColor: 'from-emerald-500 to-teal-600'
  }
];

export const SYSTEM_COMPONENTS: ComponentSpec[] = [
  {
    id: 'esp32',
    name: 'ESP32 (Microcontrolador Principal)',
    category: 'Control',
    shortDesc: 'Cerebro electrónico del sistema con procesador Dual Core y puertos GPIO.',
    fullDesc: 'Microcontrolador ESP32 de 32 bits que procesa en tiempo real las entradas del sensor infrarrojo (IR) y del sensor ultrasónico HC-SR04. Envía comandos de control digital al módulo L298N para los motores DC y señales PWM para posicionar los 2 servomotores SG90.',
    techSpecs: [
      { label: 'Procesador', value: 'ESP32 Dual-Core Tensilica LX6 @ 240 MHz' },
      { label: 'Voltaje de Operación', value: '3.3V / 5V DC (microUSB)' },
      { label: 'Control de Actuadores', value: 'Salidas PWM (Servos SG90) y Digitales (Puente H L298N)' },
      { label: 'Latencia Lógica', value: '< 5 ms' },
      { label: 'Conectividad', value: 'Wi-Fi 802.11 b/g/n y Bluetooth 4.2 BLE' }
    ],
    roleInSystem: 'Coordinador central que procesa las lecturas de los sensores, ejecuta el algoritmo de medición de altura y activa los servomotores SG90 y motores DC.',
    iconName: 'CircuitBoard',
    tag: 'Control Principal'
  },
  {
    id: 'l298n',
    name: 'Módulo Puente H L298N',
    category: 'Potencia',
    shortDesc: 'Driver de potencia para el manejo y control de los 4 motores DC de tracción.',
    fullDesc: 'Módulo puente H doble L298N que actúa como etapa de potencia entre las salidas lógicas del ESP32 y la alimentación de los motores de corriente directa.',
    techSpecs: [
      { label: 'Modelo', value: 'Módulo Puente H L298N' },
      { label: 'Voltaje Lógico', value: '5V DC' },
      { label: 'Voltaje de Potencia', value: '7V a 12V DC' },
      { label: 'Corriente Máxima', value: '2A por canal (Pico 3A)' },
      { label: 'Control de Salida', value: 'Tracción de los 4 Motores DC de las bandas' }
    ],
    roleInSystem: 'Suministra la corriente necesaria para encender, apagar y regular el avance de las bandas transportadoras accionadas por motores DC.',
    iconName: 'Settings',
    tag: 'Etapa Potencia'
  },
  {
    id: 'motores-dc',
    name: '4 Motores de Corriente Directa (DC)',
    category: 'Tracción',
    shortDesc: 'Motores para el desplazamiento sostenido de los objetos en las bandas.',
    fullDesc: 'Conjunto de 4 motores DC equipados con cajas reductoras que proporcionan el par necesario para mover las bandas de transporte principal y lateral.',
    techSpecs: [
      { label: 'Cantidad', value: '4 Motores DC' },
      { label: 'Voltaje de Operación', value: '3V a 12V DC' },
      { label: 'Reductores', value: 'Caja de engranajes integrada' },
      { label: 'Ubicación', value: '2 en línea principal + 2 en bandas de desvío' }
    ],
    roleInSystem: 'Proveen el movimiento mecánico continuo para desplazar las piezas a través de las zonas de medición y desvío.',
    iconName: 'Workflow',
    tag: 'Mecánica Tracción'
  },
  {
    id: 'servos-sg90',
    name: '2 Servomotores SG90',
    category: 'Actuador',
    shortDesc: 'Servomotores pequeños azules SG90 (9g) para los brazos mecánicos desviadores.',
    fullDesc: 'Servomotores micro SG90 de 9g (color azul). Funcionan con alimentación de 5V y señales de control PWM emitidas por el ESP32 para mover los brazos desviadores en un rango de 0° a 180°.',
    techSpecs: [
      { label: 'Modelo', value: 'Servomotor SG90 (Micro Servo 9g Azul)' },
      { label: 'Torque', value: '1.8 kg·cm (a 4.8V)' },
      { label: 'Ángulo de Giro', value: '0° a 180°' },
      { label: 'Voltaje de Alimentación', value: '4.8V a 6.0V DC' },
      { label: 'Acción Desvío', value: 'Servo 1: Chica (≤ 2 cm) | Servo 2: Mediana (> 2 a 3 cm)' }
    ],
    roleInSystem: 'Despliegan la paleta mecánica para desviar la pieza clasificada hacia la banda correspondiente.',
    iconName: 'Cpu',
    tag: 'Actuación Precisa'
  },
  {
    id: 'sensor-ir',
    name: '1 Sensor Infrarrojo (IR)',
    category: 'Sensor',
    shortDesc: 'Sensor de presencia para la detección inicial de objetos.',
    fullDesc: 'Sensor infrarrojo (IR) que detecta la presencia de un objeto al ser colocado al inicio de la banda y emite una señal al ESP32.',
    techSpecs: [
      { label: 'Tipo', value: 'Sensor Óptico Infrarrojo (IR)' },
      { label: 'Voltaje', value: '3.3V - 5V DC' },
      { label: 'Salida Digital', value: 'HIGH / LOW' },
      { label: 'Operación', value: 'Detección por reflexión' }
    ],
    roleInSystem: 'Detecta la entrada de piezas para activar la secuencia del sistema de manera automática.',
    iconName: 'Eye',
    tag: 'Sensor Entrada'
  },
  {
    id: 'sensor-ultrasonico',
    name: '1 Sensor Ultrasónico HC-SR04',
    category: 'Sensor',
    shortDesc: 'Sensor de ultrasonido para la medición volumétrica de altura.',
    fullDesc: 'Sensor HC-SR04 montado sobre la estructura principal. Mide la distancia de la parte superior del objeto emitiendo impulsos a 40 kHz.',
    techSpecs: [
      { label: 'Modelo', value: 'HC-SR04' },
      { label: 'Frecuencia de Operación', value: '40 kHz' },
      { label: 'Categoría Chica', value: '2 cm o menos (≤ 2.0 cm)' },
      { label: 'Categoría Mediana', value: 'Más de 2 cm a 3 cm (2.1 - 3.0 cm)' },
      { label: 'Categoría Grande', value: 'Más de 3 cm a 6.5 cm (3.1 - 6.5 cm)' }
    ],
    roleInSystem: 'Toma la lectura ultrasónica de altura y la transfiere al ESP32 para determinar el tamaño exacto del paquete.',
    iconName: 'Ruler',
    tag: 'Sensor Medición'
  }
];

export const ADVANTAGES_LIST = [
  {
    title: 'Clasificación Métrica Exacta',
    description: 'Rango de medición ultrasónica HC-SR04 ajustado para Chica (≤ 2 cm), Mediana (> 2 a 3 cm) y Grande (> 3 a 6.5 cm).',
    icon: 'CheckCircle2'
  },
  {
    title: 'Actuación Ágil con Servos SG90',
    description: 'Servomotores azules SG90 pequeños (9g) con tiempo de respuesta rápido y control PWM exacto de 0° a 180°.',
    icon: 'Zap'
  },
  {
    title: 'Controlador Potente ESP32',
    description: 'Microcontrolador Dual Core de 32 bits que procesa sensores y actuadores con latencia mínima (< 5 ms).',
    icon: 'Layers'
  },
  {
    title: 'Etapa de Potencia L298N Segura',
    description: 'Módulo puente H L298N que alimenta y protege el funcionamiento de los 4 motores DC de tracción.',
    icon: 'Leaf'
  }
];

export const TEAM_MEMBERS = [
  {
    name: 'Andrea Arena Hernández',
  },
  {
    name: 'Luis Javier Escobedo Lemus',
  },
  {
    name: 'Jose Luis Espinosa Sánchez',
  },
  {
    name: 'Santiago Hernández Rodríguez',
  }
];
