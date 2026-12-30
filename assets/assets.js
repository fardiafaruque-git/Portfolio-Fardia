import user_image from './user-image.png';
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import profile_img from './profile-img.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import frontend from './frontend.png';
import backend from './backend.png';
import tools from './tools.png';
import aiml from './ai-ml.png';

export const assets = {
    user_image,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    profile_img,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    frontend,
    backend,
    tools,
    aiml
};

export const workData = [
    {
        title: 'Ecommerce Website',
        description: 'HTML, CSS, JS, PHP, MySQL',
        bgImage: '/work-1.jpg',
        link: "https://github.com/fardiafaruque-git/Petshop-ecommerce-website",
    },
    {
        title: 'Detection App',
        description: 'Android Studio(Java),YOLOv5',
        bgImage: '/work-2.jpg',
        link:"https://github.com/fardiafaruque-git/Traffic_signal_detection_app_using_YOLOV5",
    },
    {
        title: 'Flappy Bird(Customized)',
        description: 'Python, Pygame',
        bgImage: '/work-3.jpg',
        link:"https://github.com/fardiafaruque-git/Flappy-Bird-Game-customized-version-",
        },
    {
        title: 'Hall Management System',
        description: 'Java Swing, MySQL',
        bgImage: '/work-4.jpg',
        link:"https://github.com/fardiafaruque-git/Hall-Management-System-Java_Project",
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Full Stack Development', description: 'Web development is the process of building, programming...', link: '' },
    { icon: assets.mobile_icon, title: 'Mobile app', description: 'Mobile app development involves creating software for mobile devices...', link: '' },
    { icon: assets.ui_icon, title: 'Software Development', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
   
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'Python, C, C++, JavaScript, PHP' },
    { icon: assets.backend, iconDark: assets.backend, title: 'Backend', description: 'Odoo, FastAPI, PostgreSQL, MySQL' },
    { icon: assets.frontend, iconDark: assets.frontend, title: 'Frontend', description: 'React.js, Next.js, HTML, CSS, Tailwind CSS' },
    { icon: assets.aiml, iconDark: assets.aiml, title: 'AI/ML', description: 'OpenCV, YOLO (v5/v8), CRAFT, TensorFlow, PyTorch' },
    { icon: assets.tools, iconDark: assets.tools, title: 'Tools', description: 'VS Code, Docker, Git, Linux, Virtual Machine (VM)' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.Sc. in Computer Science and Engineering, Chittagong University of Engineering and Technology (CUET)' }
    
];

export const experienceData = [
  {
    title: "Tirzok DMS",
    category: "Distribution Management System",
    description:
      "Worked on an Odoo-based distribution management system connecting distributors, sales representatives, dealers, and retailers.",
    contributions: [
      "Developed dynamic and customized business reports.",
      "Implemented Profit & Loss and Cash Flow reports.",
      "Worked on custom report preview and reporting functionalities.",
    ],
    tech: ["Python", "Odoo", "JavaScript", "PostgreSQL"],
  },
  {
    title: "Construction ERP",
    category: "Construction Management System",
    description:
      "Contributed to an ERP solution for construction project management, integrated with a React frontend.",
    contributions: [
      "Developed BOQ-related reports with Excel export functionality.",
      "Implemented project progress tracking and project sequence features.",
      "Developed APIs to integrate project and sub-project data with React.",
      "Worked on JWT-based authentication.",
    ],
    tech: ["Python", "Odoo", "React", "JWT", "PostgreSQL"],
  },
  {
    title: "Philex ERP",
    category: "Enterprise Resource Planning",
    description:
      "Worked on ERP reporting functionalities and sales-related business operations.",
    contributions: [
      "Developed and customized business reports.",
      "Worked on sales module functionalities.",
      "Improved reporting and business workflow operations.",
    ],
    tech: ["Python", "Odoo", "PostgreSQL"],
  },
  {
    title: "Real Estate ERP",
    category: "Real Estate Management System",
    description:
      "Contributed to real estate ERP functionalities focused on installment management and financial operations.",
    contributions: [
      "Implemented installment recalculation functionalities.",
      "Worked on refund management and related business logic.",
      "Developed financial reports and customized UI components.",
    ],
    tech: ["Python", "Odoo", "JavaScript", "PostgreSQL"],
  },
  {
    title: "REDX Courier Integration",
    category: "Custom Odoo Integration Module",
    description:
      "Developed a custom Odoo module to integrate REDX courier services into ERP operations.",
    contributions: [
      "Implemented shipment creation functionality.",
      "Integrated delivery tracking.",
      "Developed area synchronization functionality.",
    ],
    tech: ["Python", "Odoo", "REST API", "PostgreSQL"],
  },
];
