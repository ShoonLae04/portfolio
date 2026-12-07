// =============================================================
//  content.js: ALL the content for the portfolio site is in this file.
// =============================================================

const ME = {
  name: 'Shoon Lae Zayyar',
  school: 'Temasek Polytechnic',
  course: 'Diploma in Computer Engineering (T13)',

  // About me:
  about: [
    "I'm a Computer Engineering student at Temasek Polytechnic in Singapore.I've worked on IoT, embedded systems, automation, data analytics and machine learning projects, and I enjoy building software most.",
    
  ],

  languages: ['Java', 'JavaScript', 'HTML / CSS', 'Python', 'C / C++', 'C#', 'SQL'],
};


// The filter buttons above the tracklist: [id, label on the button].
// A project shows under a filter when its cat list has that id.
const FILTERS = [
  ['all', 'all'],
  ['software', 'software'],
  ['embedded', 'embedded'],
  ['iot', 'IoT'],
  ['automation', 'automation'],
  ['ai', 'AI'],
  ['data', 'data'],
];
const EXPERIENCE ={
  role: 'Application Developer',
  company: 'CBM Pte Ltd',
  dates: 'March 2026 - October 2026',
  summary: 'I joined CBM as an Application Developer intern, then came back as a contractor. One project in each role: a robot fleet simulation, and an in-house AI meeting note-taker.',
  work: [
    {
    kind: 'Internship',
    role: 'Application Developer Intern',
    dates: 'March 2026 - August 2026',
    name: 'Open-RMF robot fleet simulation',
    about: 'With a partner, I built middleware that turns work orders from digiBASE, CBM’s maintenance system, into robot tasks. Cleaning, patrol and delivery robots share a simulated office, and Open-RMF gives each task to the best robot.',
    images: ['assets/images/open-rmf.png'],
    steps: [
        'Map: office floor plan drawn in the traffic editor, turned into a Gazebo world.',
        'Work order: digiBASE sends it to a webhook, which publishes it to EMQX over MQTT; a Python bridge picks it up and passes it through the rmf-web API to Open-RMF, which picks the robot.',
        'Status: progress and fire alarms flow back to digiBASE and the dashboard.',
    ],
    did: [
        'Set up ROS 2, Open-RMF and the rmf-web dashboard',
        'Built one-time, recurring and time-bounded scheduling',
        'Built critical-task interruption',
        'Fixed a clock bug by moving every layer to UTC',
        'Fixed work orders silently dropped at the bridge',
        'Built the real-time fire alert pipeline in the simulation',
        'Made the demo videos and slides',
    ],
    tech: ['ROS 2', 'Open-RMF', 'Gazebo', 'Python', 'MQTT', 'EMQX', 'rmf-web', 'React', 'SQLite'],
    },
    {
      kind: 'Contract',
      role: 'Application Developer (Contract)',
      dates: 'September 2026 - October 2026',
      name: 'AI meeting note-taker',
      about: 'I built an internal AI note-taker with a teammate. AI note-taker is the local desktopapp that provides live captions during a meeting, then a transcript with speakers, minutes and action items.',
      images: [],
      steps: [
        'Record: the host records with a Windows app.',
        'Live captions: audio streams to a GPU server; participants read captions in a browser.',
        'Transcript: pyannote finds who spoke;  ASR Model writes it out.',
        'Minutes: a local Qwen model writes minutes and action items.',
      ],
      did: [
        'Set up the speech server to run as a service on the GPU server, so it starts on boot and stays running',
        'Developed the ASR Model with transformers and pyannote for speaker diarisation',
        'Moved speaker detection to the GPU',
        'Added a language filter using the SpeechBrain model since they wanted only English and Mandarin',
        'Worked on summarising long meetings',
      ],
      tech: ['Python', 'FastAPI', 'WebSocket', 'PyQt6'],

    }

  ]
}


//  PROJECTS: what I have built. Each project is an object with these properties:
const PROJECTS = [
  {
    title: 'YummyVerse',
    type: 'web appplication',                         // short label on the right
    cat: ['software'],                          // which filter buttons show it
    tags: ['C#', 'Blazor', 'SQL', 'HTML', 'CSS', 'JavaScript'],   // first 3 show under the title
    summary: 'A recipe sharing web app where  my partner and I built it. People can share, browse and save recipes, and plan their week of meals on a calendar.',
    points: [
      'Anyone can browse and search recipes by name or category, and signing up lets the user post, rate, comment and save',
      'The user can change the number of servings and every ingredient amount scales with it',
      'Smart Pantry matches the recipes by adding what’s in the kitchen to My Pantry cart, and the app ranks recipes by how many ingredients that the user already has',
      'The user can pick a recipe and a date, and it goes on the meal plan calendar',
      'Notification feed tells the user when a recipe takes the #1 spot',
      'Admins get a dashboard of users, recipes, ratings and bookmarks, and can manage staff and remove recipes',
    ],
    myPart:  "I built the meal planner and its calendar, the notification feed, the Saved Recipes page, comments, login, sign-up and password reset, the profile page, My Recipes, and the admin dashboard with its pages for managing users and recipes.",
    images: [
      'assets/images/loginPage.png',
      'assets/images/savedRecipe.png',
      'assets/images/mealPlanner.png',
      'assets/images/Notification.png',
      'assets/images/adminDashboard.png',
    ],
    link: '',                                   //  demo link, or '' for none
    github: 'https://github.com/saikham1510/YummyVerse',                                 //  github link, or '' for none
  },

  {
    title: 'Smart Parking System',
    type: 'embedded system',
    cat: ['embedded'],
    tags: ['C', 'Microcontroller', 'LCD', 'IR sensors', 'Ultrasonic sensor', '7-segment display'],
    summary: 'A prototype car park controller that I built on a PIC microcontroller with my two teammates. It tracks the car park from entrance to exit, counting cars in and out, marking which lots are free, and timing each stay to calculate the parking fee.',
    points: [
      'Two IR sensors at the entrance and exit count cars in and out',
      'A 7-segment display shows how many spaces are still free',
      'An ultrasonic sensor in the lot drives an LED, red when a car is there and green when it’s empty',
      'A one-second timer interrupt keeps track of how long the car has been parked, and the LCD shows it',
      'When the car leaves, a button press shows the fee on the LCD (The fee is calculated at $1 a second for the demo)',
      'Another button turns the 7-segment display off and pauses the counting as an interrupt button for the emergency case in parking or like any faulty situations.', 
    ],
    myPart:'I built the parking timer and the LCD display. The timer runs inside the microcontroller and counts every second a car stays in the lot. The LCD shows that parking time, and the fee when the car leaves. I also helped bring the sensors, timer and displays together into one working system.',
    images: [
      'assets/images/parking-board.jpg',
      'assets/images/parking-sensors.png',
    ],
    link: '',
    github: '',
  },
  {
    title: 'Hawker Food Ordering System',
    type: 'software application',
    cat: ['software'],
    tags: ['Java', 'OOP', 'MVC'],
    summary: 'A Java desktop app my teammate and I built for a hawker stall. Customers browse the menu and place their orders, staff keep the menu up to date, and a super admin looks after the staff accounts.',
    points: [
      'Customers log in, browse food and drinks with photos, and add what they want to a cart',
      'Promotions like two-for-one come off automatically in the order summary',
      'Past orders are saved, and Reorder Last puts a previous order straight back in the cart',
      'Staff add, update and delete menu items, set promotions and view orders',
      'A super admin manages the menu and registers new staff accounts',
    ],
    myPart: 'I built the customer side of the app, covering the menu, the cart, placing orders and the order history. My teammate built the staff screens, and we built the super admin features together.',
    images: [
      'assets/images/hawker-customer.jpg',
      'assets/images/hawker-staff.jpg',
      'assets/images/superadmin.jpg',
      'assets/images/order-history.jpg',
    ],
    link: '',
    github: '',
  },
  {
    title: 'Event Monitoring & Capacity Control System',
    type: 'automation',
    cat: ['automation', 'iot'],
    tags: ['MQTT', 'LabVIEW', 'Modbus TCP', 'HMI', 'USB-6008 DAQ'],
    summary: 'A monitoring system for an outdoor event tent that holds up to 500 visitors, built in LabVIEW by a team of three. One part watches the temperature and runs the cooling fan. Another counts people coming in and going out and closes the entrance once the tent is full. Both parts report to one control screen, so staff can check the temperature and the crowd at a glance.',
    points: [
      'A temperature sensor sets the fan to off, slow, medium or fast, and raises an alarm if the tent gets too hot',
      'The average temperature, fan speed and alarm are sent out over MQTT every minute',
      'A visitor counter keeps track of people entering and leaving, and at 500 it shows Full House and lowers the barrier',
      'The control screen reads the visitor count over Modbus TCP and the temperature over MQTT, with one tab for each system',
      'Outside opening hours (10am to 10pm), the system shows Closed and the total number of visitors for the day',
    ],
    myPart: 'I was the group leader and built the control screen. It picks up the temperature, fan speed, alarm and open or closed status sent over MQTT, and reads the visitor count and full-house status from the visitor counter over Modbus TCP. It shows Full House or Welcome, whether the barrier is up or down, and the total visitors for the day, with one tab for each system.',
    images: [
      'assets/images/event-diagram.png',
      'assets/images/event-hmi.png',
      'assets/images/event-hmi-mqtt.png',
      'assets/images/event-circuit.png',
      'assets/images/event-hmi-code.png',
    ],
    link: '',
    github: '',
  },
  {
    title: 'Smart Bakery System',
    type: 'iot',
    cat: ['iot'],
    tags: ['Python', 'Raspberry Pi', 'MQTT','Grafana', 'InfluxDB', 'Telegram bot', 'Blynk'],
    summary: 'A monitoring and control system for a bakery, built by a team of three on a Raspberry Pi. Bread, dough and ingredients are sensitive to heat and humidity, so the system keeps watch over the room all day. It turns on a fan when it gets warm, sounds an alarm when it gets too hot, and lets the floor manager check on things and take control from a phone without being on the bakery floor.',
    points: [
      'Reads temperature and humidity every half second and notices when the room is heating up quickly, not just when it is already too hot',
      'Turns the fan on at 29°C and off again once the room cools, and sounds a buzzer when the temperature goes past the alarm limit',
      'A water sensor near the machines and basins warns the staff if it detects a leak',
      'A status light shows green, yellow or red, and a button lets staff snooze the alarm',
      'Staff tap an RFID card to switch between bread and cake settings, and a small servo opens the vent',
      'Managers get alerts on Telegram, can control the fan and alarm from Telegram or the Blynk app, and can look back at the readings on a Grafana dashboard',
    ],
    myPart: 'I set up the temperature and humidity sensor and wrote the alarm logic. I smoothed out the readings and worked out how fast the temperature was rising and how long the humidity had stayed high, so the system could warn people early. I also connected the Raspberry Pi to MQTT, so it sends out the readings and alerts and listens for commands from the phone apps. For the water leak sensor, the Raspberry Pi cannot read analog sensors directly, so I worked around this by timing how quickly a small capacitor charges, which changes when the sensor touches water.',
    images: [
      'assets/images/bakery-grafana-full.png',
      'assets/images/bakery-circuit.jpg',
      'assets/images/bakery-phone-apps.jpg',
      
    ],
    link: '',
    github: '',
  },
    {
    title: 'HDB Resale Price Analysis',
    type: 'data analytics',
    cat: ['data'],
    tags: ['KNIME', 'Tableau', 'Data cleaning', 'Logistic regression', 'Data visualisation'],
    summary: 'A study of about 13,500 HDB resale flat sales from a class dataset, looking at what really decides the price of a flat. The data covers town, flat type, flat model, storey, floor area and lease. The project cleans and reshapes it in KNIME, explores it through Tableau charts, and builds a model that can tell whether a flat will sell above or below the average price.',
    points: [
      'Cleaned the raw data in KNIME by turning text into numbers and removing about 600 rows with broken or missing values',
      'Created new columns such as price per square metre, remaining lease in years, lease groups and low, mid or high-rise flats',
      'Found that floor area is by far the biggest factor, with a correlation of 0.936 that explains about 88% of the differences in price',
      'Showed that bigger flat types cost more overall and slightly more per square metre, while lease, storey and town made almost no difference',
      'Built a logistic regression model that predicts whether a flat sells above or below the average price , and it got about 92% right on test data',
    ],
    myPart:'',
    images: [
      'assets/images/hdb-knime-workflow-full.png',
      'assets/images/hdb-floor-area-price.png',
      'assets/images/hdb-price-per-sqm.png',
      'assets/images/hdb-price.png',
    ],
    link: '',
    github: '',
  },
  {
    title: 'Insurance Prediction & Bird Classifier',
    type: 'machine learning',
    cat: ['ai', 'data'],
    tags: ['Python', 'scikit-learn', 'TensorFlow', 'Keras', 'MobileNetV2', 'Gradio'],
    summary: 'A solo project for my AI and Machine Learning module, made up of two parts. The first predicts how much a person pays for medical insurance from details like age, BMI and whether they smoke. The second is an image classifier that looks at a photo of a bird and names its species out of seven, from the bald eagle to the house sparrow.',
    points: [
      'Part A explored 1,337 insurance records and found that smoking matters far more than anything else, with smokers paying about $32,000 on average against about $8,400 for non-smokers',
      'Compared four models, from Linear Regression and Random Forest to Support Vector Regression and K-Nearest Neighbours, and Random Forest predicted best with an R² of 0.88',
      'Part B trained a bird classifier on about 1,500 Kaggle photos, building on MobileNetV2, a network already trained on millions of everyday images',
      'Made the training photos more varied by rotating, shifting, zooming and flipping them, so the model learns the bird and not one exact pose',
      'The classifier got 96% right on 295 photos it had never seen, and a small Gradio web page lets anyone upload a bird photo and see its top three guesses',
    ],
    myPart: '',
    images: [
      'assets/images/bird-external-test.png',
      'assets/images/insurance-smoker.png',
      'assets/images/insurance-actual-vs-predicted.png',
      'assets/images/bird-confusion-matrix.png',
     
    ],
    link: '',
    github: '',
  },

];

// =============================================================
//  CONTACT: the rows in the phone window.
// =============================================================

const CONTACT = [
  { short: '@',  label: 'Email',    value: 'zayarshoonlae@gmail.com', copy: true },
  { short: 'GH', label: 'GitHub',   value: 'github.com/ShoonLae04', href: 'https://github.com/ShoonLae04' },
  { short: 'in', label: 'LinkedIn', value: 'linkedin.com/in/shoon-lae-zayyar-2775ab346', href: 'https://www.linkedin.com/in/shoon-lae-zayyar-2775ab346/' },
];

const EDUCATION = [
  {
    school: 'Temasek Polytechnic, Singapore',
    course: 'Diploma in Computer Engineering',
    dates: '2024 – 2027 (Expected)',
  },

];

const SKILLS = [
  { group: 'Languages', items: ['C', 'C#', 'Java', 'Python', 'JavaScript', 'HTML', 'CSS', 'SQL'] },
  { group: 'Frameworks & libraries', items: ['Blazor', 'Entity Framework', 'Java Swing', 'ROS2', 'Open-RMF', 'TensorFlow', 'Keras', 'scikit-learn', 'pandas', 'Gradio'] },
  { group: 'Databases', items: ['SQL Server', 'InfluxDB'] },
  { group: 'Software', items: ['LabVIEW', 'KNIME', 'Tableau', 'Grafana', 'Blynk', 'Figma'] },
  { group: 'Tools', items: ['Visual Studio', 'Eclipse', 'MPLAB X IDE', 'Jupyter Notebook', 'Anaconda', 'Git & GitHub', 'PICkit 4'] },
  { group: 'Operating systems', items: ['Ubuntu (Linux)', 'Windows'] },
  { group: 'Protocols', items: ['MQTT', 'Modbus TCP'] },
  { group: 'Boards & controllers', items: ['PIC16F18877 microcontroller', 'Raspberry Pi', 'NI USB-6008 DAQ'] },
  { group: 'Sensors', items: ['Infrared (IR) sensor', 'Ultrasonic sensor', 'LM35 temperature sensor', 'BME280 temperature & humidity sensor', 'Water sensor', 'RFID reader'] },
  { group: 'Output devices', items: ['LCD display', '7-segment display', 'LEDs', 'RGB LED', 'Buzzer', 'Servo motor', 'Relay', 'DC fan'] },
];
const ACHIEVEMENTS = [
  {
    title: 'Director’s List Award',
    what: 'Top 10% of the Diploma in Computer Engineering, academic year 2024/2025',
    org: 'Temasek Polytechnic',
    date: 'Jul 2025',
    skills: ['Academic excellence'],
    images: ['assets/images/director-list-2025.jpg'],
  },
  {
    title: 'SIM-LSE Regional Data Analytics Challenge 2026 (Singapore Finals)',
    what: 'Top 10 Finalist',
    org: 'SIM Global Education',
    date: 'Sep 2026',
    skills: ['Data analysis'],
    images: ['assets/images/sim-lse-dataanalytics.jpg'],
  },
  {
    title: 'NTU NiCE Hack 2026',
    what: 'Participant, encoding and decoding challenge',
    org: 'NTU',
    date: '2026',
    skills: ['Encoding', 'Decoding'],
    images: ['assets/images/ntu_nice_hack.jpg'],
  },
];

const CERTS = [
  {
    title: 'Introduction to Front-End Development',
    org: 'Meta (Coursera)',
    date: 'Jun 2026',
    link: 'https://www.coursera.org/account/accomplishments/records/RUYVG73VULF9',
    images: ['assets/images/intro_to_front-end_Coursera.png'],
  },
  {
    title: 'Introduction to Artificial Intelligence',
    org: 'LinkedIn Learning',
    date: 'Nov 2025',
    link: 'https://www.linkedin.com/learning/certificates/39283c5e4aa8b69eaa605d9259ca33118311dc2d52f9dfa89e3bb93f1f884efb',
    images: ['assets/images/intro_to_AI.png'],
  },
];

const ACTIVITIES = [
  {
    role: 'Participant',
    org: 'Outward Bound Singapore',
    about: 'Took part in the Temasek Polytechnic Leadership Programme at Outward Bound Singapore in September 2025.',
    images: ['assets/images/outward_bound_sg.jpg'],
  },
  {
    role: 'Performer',
    org: 'Grand Talent Prix, TP Engineering Studies Club and Informatics and IT Studies Club',
    about: 'Performed as part of Feliq at the Grand Talent Prix in December 2025.',
    images: ['assets/images/grand_talent_prix.jpg'],
  },
];