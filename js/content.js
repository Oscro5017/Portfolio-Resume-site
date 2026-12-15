window.CONTENT = {
  person: {
    name: { th: 'ณัฐพงศ์ จินะปัญญา', en: 'Nutthapong Chinapanya' },
    headline: {
      th: 'UX/UI Designer และ Web Developer',
      en: 'UX/UI Designer and Web Developer'
    },
    goal: {
      th: 'นักศึกษาปี 3 แผนกวิศวกรรมไฟฟ้า หลักสูตรวิศวกรรมซอฟต์แวร์ ออกแบบหน้าจอใน Figma และเขียนโค้ดต่อเองได้ เคยทำงานกับลูกค้าจริง (เจ้าของฟาร์ม) ในโครงงาน ERP ฟาร์มผักไฮโดรโปนิกส์',
      en: 'Third-year student in the Department of Electrical Engineering, Software Engineering program. I design screens in Figma and build them in code, and I have worked with a real client on an ERP project for a hydroponic vegetable farm.'
    },
    internship: {
      th: 'สมัครฝึกงาน/สหกิจ มิ.ย. 2570 – มี.ค. 2571',
      en: 'Seeking an internship / co-op, Jun 2027 – Mar 2028'
    },
    email: 'nutthapongchinapanya.work@gmail.com',
    line: 'pluem_5017',
    github: 'https://github.com/Oscro5017',
    // Portrait supplied by the owner (443x465). Remove these two keys to hide the photo everywhere.
    photo: 'assets/profile.jpg',
    photoAlt: { th: 'ภาพถ่ายของณัฐพงศ์ จินะปัญญา', en: 'Portrait photo of Nutthapong Chinapanya' },
    siteUrl: 'https://oscro5017.github.io/Portfolio-Resume-site/'
  },
  cases: [
    {
      id: 'erp',
      title: { th: 'ERP บ้านผักสดฟาร์ม', en: 'ERP for Baan Phak Sod Farm' },
      role: {
        th: 'ทีม 2 คน รับผิดชอบ frontend, backend, ฐานข้อมูล และชุดทดสอบ',
        en: 'Team of 2; responsible for frontend, backend, database and test suite'
      },
      summary: {
        th: 'ระบบ ERP ฟาร์มผักไฮโดรโปนิกส์ จัดการรอบการผลิต กิจกรรม คลัง ขาย รายรับรายจ่าย Dashboard และพยากรณ์อากาศพร้อมคำแนะนำ',
        en: 'An ERP for a hydroponic vegetable farm covering production cycles, activities, inventory, sales, income and expenses, a dashboard, and weather forecasts with advice.'
      },
      problem: {
        th: 'เจ้าของบ้านผักสดฟาร์มต้องการจัดการรอบการผลิต กิจกรรม คลัง การขาย และรายรับรายจ่ายจากแอปมือถือและเว็บ เราสัมภาษณ์เจ้าของฟาร์ม เขียน SRS 1.0 จนเสร็จ และเจ้าของฟาร์มร่วมทำ UAT',
        en: 'The owner of Baan Phak Sod Farm wanted to run production cycles, activities, inventory, sales and income/expenses from a mobile app and the web. We interviewed the owner and finished SRS 1.0, and the owner took part in UAT.'
      },
      design: {
        th: 'ไฟล์ Figma มีหน้าจอเว็บหลัก 00-21 (คลัง การขาย การเงิน คู่ค้า ข้อมูลเชิงลึก ตั้งค่า) และ flow ย่อย p01-p30 ทั้งธีมสว่างและมืด ในแอปที่สร้างจริง หน้า "ภาพรวมฟาร์ม" รวมสภาพอากาศ รอบปลูกตามระยะ งานที่ถึงกำหนด และกำไรเดือนนี้ไว้ในหน้าเดียว ส่วนหน้า "โต๊ะปลูก" แสดงจำนวนโต๊ะตามสถานะ (อนุบาล สร้างพุ่ม พร้อมเก็บ รอล้างโต๊ะ ว่าง) และการ์ดรายโต๊ะ',
        en: 'The Figma file has the main web screens 00-21 (inventory, sales, finance, partners, insights, settings) and sub-flows p01-p30, each in a light and a dark theme. In the built app, the farm overview puts weather, cycles by stage, tasks due and this month\'s profit on one screen, and the planting-tables screen counts tables by status (nursery, growing, ready to harvest, awaiting cleaning, empty) with a card per table.'
      },
      build: {
        th: 'เขียนด้วย React 19, Vite, Tailwind, Chart.js (เว็บ), Flutter (มือถือ), FastAPI, SQLAlchemy และ SQLite โค้ดทุกโมดูลหลักมีแล้ว มีเอกสาร SRS/RTM, OpenAPI และชุดทดสอบ pytest/Vitest',
        en: 'Built with React 19, Vite, Tailwind, Chart.js (web), Flutter (mobile), FastAPI, SQLAlchemy and SQLite. All main modules are coded, with SRS/RTM and OpenAPI documents and pytest/Vitest tests.'
      },
      result: {
        th: 'สถานะ: SRS 1.0 เสร็จ โค้ดทุกโมดูลหลักครบ ทดลองติดตั้งบน Raspberry Pi แล้ว ยังไม่เปิดใช้จริงที่ฟาร์ม และยังไม่มี CI',
        en: 'Status: SRS 1.0 complete and all main modules coded; trial-installed on a Raspberry Pi. Not yet in use at the farm, and no CI yet.'
      },
      // Short lines for the Portfolio PDF only; the full story is above.
      brief: {
        problem: { th: 'เจ้าของฟาร์มผักไฮโดรโปนิกส์ต้องการจัดการการปลูก คลัง การขาย และรายรับรายจ่ายจากมือถือและเว็บ', en: 'The farm owner wanted to manage growing, stock, sales and money from mobile and web.' },
        design: { th: 'ออกแบบใน Figma ทั้งหน้าจอเว็บหลัก 00-21 และ flow ย่อย p01-p30 มีธีมสว่างและมืด', en: 'Designed in Figma: main web screens 00-21 and sub-flows p01-p30, light and dark themes.' },
        result: { th: 'โค้ดทุกโมดูลหลักครบ ทดลองติดตั้งบน Raspberry Pi แล้ว ยังไม่เปิดใช้จริง และยังไม่มี CI', en: 'All main modules coded and trial-installed on a Raspberry Pi. Not yet in use, no CI yet.' }
      },
      stack: ['React', 'Vite', 'Tailwind', 'Chart.js', 'Flutter', 'FastAPI', 'SQLAlchemy', 'SQLite', 'pytest', 'Vitest', 'Figma'],
      images: ['assets/erp-01.png', 'assets/erp-02.png'],
      links: {
        github: 'https://github.com/Oscro5017/ERP-Final-Project',
        figma: 'https://www.figma.com/design/g7jCoOpAvXb0qdXH8WgF3i/ERP-%E0%B8%9A%E0%B9%89%E0%B8%B2%E0%B8%99%E0%B8%9C%E0%B8%B1%E0%B8%81%E0%B8%AA%E0%B8%94%E0%B8%9F%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%A1-%E2%80%93-Web-screens?node-id=0-1'
      }
    },
    {
      id: 'ar-furniture',
      title: { th: 'Flutter AR-Furniture', en: 'Flutter AR-Furniture' },
      role: {
        th: 'ทีม 2 คน (เพื่อนทำเวอร์ชัน Unity แยก): พัฒนาแอป Flutter เกือบทั้งหมด เน้นการออกแบบหน้าจอและระบบ AR เพื่อนช่วยบางส่วน เช่น หน้า Budget, Cart และ Favorites',
        en: 'Team of 2 (the partner built a separate Unity version): built almost all of the Flutter app, focusing on screen design and the AR system; the partner helped with parts such as Budget, Cart and Favorites.'
      },
      summary: {
        th: 'มินิโปรเจกต์แอป Flutter สำหรับเลือกซื้อเฟอร์นิเจอร์และลองวางโมเดล 3D ในห้องจริงแบบ AR',
        en: 'A Flutter mini project for browsing furniture and placing 3D models in a real room in AR.'
      },
      problem: {
        th: 'แอปให้ผู้ใช้ดูสินค้า หมุนโมเดล 3D ลองวางเฟอร์นิเจอร์ในห้องจริงด้วยกล้อง AR คำนวณงบประมาณ และสั่งซื้อ โดยมีโหมดผู้ใช้ทั่วไปและผู้ดูแลระบบ',
        en: 'The app lets users browse products, rotate 3D models, place furniture in a real room through the AR camera, track a budget and check out, with a general user mode and an admin mode.'
      },
      design: {
        th: 'หน้าจอแบ่งตามขั้นตอน ได้แก่ หน้าแรก แคตตาล็อก หน้ารายละเอียด 3D สแกนห้อง AR ตะกร้า ชำระเงิน ใบเสร็จ และหน้า Admin หน้าแรกมี Budget Tracker แถบหมวดหมู่ การ์ด "Try Furniture in AR" และสินค้าแนะนำที่ใช้ชื่อสินค้าภาษาไทย ส่วนหน้า Admin Dashboard ใช้เพิ่ม แก้ไข และลบสินค้า',
        en: 'Screens are organized by step: home, catalog, 3D detail, AR room scan, cart, checkout, receipt, and an admin area. The home screen has a Budget Tracker, category chips, a "Try Furniture in AR" card and recommended items with Thai product names; the Admin Dashboard is used to add, edit and delete products.'
      },
      build: {
        th: 'พัฒนาด้วย Flutter และ Dart ใช้ Provider จัดการ state, GoRouter นำทาง และ model_viewer_plus แสดงโมเดล 3D และ AR บน Android',
        en: 'Built with Flutter and Dart, using Provider for state, GoRouter for navigation, and model_viewer_plus for 3D and AR on Android.'
      },
      result: {
        th: 'แอปทำงานครบทั้งโหมดผู้ใช้และโหมดผู้ดูแลระบบ เคยนำเสนอต่อคณะกรรมการ แต่ยังไม่ได้นำไปใช้จริง ชำระเงินและใบเสร็จเป็นระบบจำลอง ไม่มีการตัดเงินจริง',
        en: 'A complete, working app with a user mode and an admin mode; presented to a committee, but not used in real life. Checkout and receipt are simulated, with no real payment.'
      },
      // Short lines for the Portfolio PDF only; the full story is above.
      brief: {
        problem: { th: 'ให้ผู้ใช้ลองวางเฟอร์นิเจอร์ในห้องจริงผ่าน AR ก่อนสั่งซื้อ', en: 'Let users try furniture in their own room with AR before ordering.' },
        design: { th: 'หน้าจอเรียงตามขั้นตอน: แคตตาล็อก โมเดล 3D สแกนห้อง ตะกร้าและงบประมาณ ชำระเงิน', en: 'Screens follow the steps: catalog, 3D view, room scan, cart and budget, checkout.' },
        result: { th: 'แอปทำงานครบ เคยนำเสนอต่อคณะกรรมการ ยังไม่ได้ใช้จริง และการชำระเงินเป็นระบบจำลอง', en: 'A complete, working app, presented to a committee. Not used in real life; payment is simulated.' }
      },
      stack: ['Flutter', 'Dart', 'Provider', 'GoRouter'],
      images: ['assets/ar-furniture-01.png', 'assets/ar-furniture-02.png'],
      links: { github: 'https://github.com/Oscro5017/Flutter-AR-MiniProject' }
    },
    {
      id: 'wallboard',
      title: { th: 'Agent Wallboard', en: 'Agent Wallboard' },
      role: {
        th: 'งานในชั้นเรียน (เวลาจำกัด) ทำเป็นทีม: วางแนวหน้าจอตั้งแต่ต้น (องค์ประกอบและสีฝั่ง Supervisor) ปรับฝั่ง Agent ให้เป็นระเบียบ และเชื่อมทุกหน้าของ Agent และ Supervisor ใน Figma ว่ากดแต่ละจุดแล้วไปหน้าไหน',
        en: 'Class assignment (short time frame), team project: planned the screen look from the start (elements and colors on the Supervisor side), tidied up the Agent side, and wired every AGENT and Supervisor screen together in Figma (what each click leads to).'
      },
      summary: {
        th: 'ระบบ Wallboard สำหรับ Agent และ Supervisor ออกแบบหน้าจอแยกตามบทบาท',
        en: 'A wallboard system for agents and supervisors, with screens designed separately per role in Figma.'
      },
      problem: {
        th: 'ระบบ Wallboard ต้องรองรับผู้ใช้สองบทบาท คือ Agent ที่ตั้งสถานะของตัวเองและอ่านข้อความ กับ Supervisor ที่ดูสถานะ Agent ทั้งหมดและส่งข้อความถึง Agent ได้',
        en: 'The wallboard has to serve two roles: an Agent who sets their own status and reads messages, and a Supervisor who sees every agent\'s status and can send messages to an agent.'
      },
      design: {
        th: 'ไฟล์ Figma แยกเป็นกลุ่ม Prototype (เป็นเพียงแบบร่าง ยังไม่ได้เชื่อมหน้า), AGENT และ Supervisor เพื่อออกแบบแยกตามบทบาท หน้าจอ Supervisor มีการ์ดสรุปจำนวน Agent ตามสถานะ รายการ Agent พร้อมช่องค้นหา และแผงส่งข้อความพร้อมข้อความสำเร็จรูป ส่วนหน้าจอ Agent ใน Figma เป็นเลย์เอาต์แนวตั้ง มีปุ่มเปลี่ยนสถานะ (Available, Busy, Break, Offline) และกล่องข้อความที่แยกใหม่/อ่านแล้ว',
        en: 'The Figma file is split into Prototype (only a draft, not wired), AGENT and Supervisor groups, so each role is designed separately. The Supervisor screen has status summary cards, an agent list with search, and a message panel with quick templates. The Figma Agent screen is a portrait layout with status controls (Available, Busy, Break, Offline) and a message inbox that separates new from read.'
      },
      build: {
        th: 'รีโป agent-wallboard-system แยกเป็น backend (Node.js, Express, Socket.io, JWT, MongoDB), แอป Agent บนเดสก์ท็อป (Electron, React) และ admin panel (React) พร้อมฐานข้อมูลแบบผสม SQLite และ MongoDB',
        en: 'The agent-wallboard-system repo is split into a backend (Node.js, Express, Socket.io, JWT, MongoDB), an Agent desktop app (Electron, React) and a React admin panel, with a hybrid SQLite and MongoDB database.'
      },
      result: {
        th: 'โค้ด backend, แอป Agent บนเดสก์ท็อป และ admin panel อยู่ในรีโปบน GitHub',
        en: 'The code for the backend, the Agent desktop app and the admin panel is in the GitHub repo.'
      },
      // Short lines for the Portfolio PDF only; the full story is above.
      brief: {
        problem: { th: 'Supervisor ต้องเห็นสถานะ Agent ทุกคนและส่งข้อความได้ ส่วน Agent ต้องตั้งสถานะและอ่านข้อความ', en: 'Supervisors need every agent\'s status and messaging; agents set a status and read messages.' },
        design: { th: 'แยกหน้าจอตามบทบาท: การ์ดสรุปสถานะฝั่ง Supervisor และเลย์เอาต์แนวตั้งฝั่ง Agent', en: 'Separate screens per role: status cards for the Supervisor, a portrait layout for the Agent.' },
        result: { th: 'โค้ด backend, แอป Agent และ admin panel อยู่ในรีโปบน GitHub', en: 'Code for the backend, Agent app and admin panel is on GitHub.' }
      },
      stack: ['Figma', 'React', 'Electron', 'Node.js', 'Express', 'Socket.io', 'MongoDB', 'SQLite'],
      images: ['assets/wallboard-01.jpg', 'assets/wallboard-02.jpg'],
      links: {
        github: 'https://github.com/Oscro5017/agent-wallboard-system',
        figma: 'https://www.figma.com/design/HlquR3w5HMIPURAkCDqsVh/Agent-wall-board-system?node-id=0-1'
      }
    }
  ],
  otherWorks: [
    {
      name: 'YOLO Coins',
      desc: { th: 'ตรวจจับเหรียญไทย 2, 5 และ 10 บาทด้วย YOLO ทดสอบกับรูปภาพ วิดีโอ และเว็บแคม', en: 'Detects 2, 5 and 10 baht Thai coins with YOLO, tested on images, video and a webcam' },
      url: 'https://github.com/Oscro5017/AI_YOLO_MiniProject_Coins'
    },
    {
      name: 'weatherApp',
      desc: { th: 'เว็บแอปสภาพอากาศ (HTML, CSS, JavaScript) จำการค้นหาล่าสุด มีเดโมบน GitHub Pages', en: 'A weather web app (HTML, CSS, JavaScript) that remembers recent searches, with a live demo on GitHub Pages' },
      url: 'https://github.com/Oscro5017/weatherApp'
    },
    {
      name: 'my-react-workshop-todolist',
      desc: { th: 'งานเวิร์กชอป React (Vite): รายการสิ่งที่ต้องทำ', en: 'A React (Vite) workshop project: a to-do list' },
      url: 'https://github.com/Oscro5017/my-react-workshop-todolist'
    },
    {
      name: 'portfolio-website',
      desc: { th: 'เว็บ Portfolio ส่วนตัวหน้าเดียวด้วย HTML, CSS และ JavaScript ล้วน รองรับมือถือ และมีเมนูที่ไฮไลต์ส่วนที่กำลังดูอยู่', en: 'A single-page personal portfolio site in plain HTML, CSS and JavaScript: responsive, with a navigation bar that highlights the current section.' },
      url: 'https://github.com/Oscro5017/portfolio-website'
    }
  ],
  skills: [
    {
      group: { th: 'ออกแบบ', en: 'Design' },
      items: ['Figma']
    },
    {
      group: { th: 'เว็บ', en: 'Web' },
      items: ['HTML', 'CSS', 'JavaScript / Node.js', 'React', 'Vite', 'Tailwind', 'Chart.js']
    },
    {
      group: { th: 'มือถือ', en: 'Mobile' },
      items: ['Flutter / Dart']
    },
    {
      group: { th: 'แบ็กเอนด์และข้อมูล', en: 'Backend and data' },
      items: ['Python', 'FastAPI', 'SQLAlchemy', 'SQLite']
    },
    {
      group: { th: 'เครื่องมือและการทดสอบ', en: 'Tools and testing' },
      items: ['Git / GitHub', 'pytest', 'Vitest']
    }
  ],
  education: {
    school: { th: 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา เชียงใหม่', en: 'Rajamangala University of Technology Lanna, Chiang Mai' },
    program: { th: 'แผนกวิศวกรรมไฟฟ้า หลักสูตรวิศวกรรมซอฟต์แวร์', en: 'Department of Electrical Engineering, Software Engineering program' },
    year: { th: 'ชั้นปีที่ 3', en: 'Year 3' },
    gpa: { th: 'เกรดเฉลี่ย (GPA) 3.53', en: 'GPA 3.53' }
  }
};
