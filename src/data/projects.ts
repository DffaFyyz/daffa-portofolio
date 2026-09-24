import alzheimerHome from "../assets/projects/Alzheimer Classification/home.webp";
import alzheimerPredict from "../assets/projects/Alzheimer Classification/Predict.webp";
import alzheimerResearch from "../assets/projects/Alzheimer Classification/research.webp";
import himtiLogin from "../assets/projects/HIMTI Internal Tools/Login.webp";
import himtiShortener from "../assets/projects/HIMTI Internal Tools/internal-tools-shortener.webp";
import himtiUsers from "../assets/projects/HIMTI Internal Tools/users.webp";
import malariaFeatureExtraction from "../assets/projects/Malaria Detection/feature-extraction.webp";
import malariaHome from "../assets/projects/Malaria Detection/home.webp";
import malariaPredict from "../assets/projects/Malaria Detection/predict.webp";
import retentioCustomerDetail from "../assets/projects/Retentio/customer-detail.webp";
import retentioCustomers from "../assets/projects/Retentio/customers.webp";
import retentioLogin from "../assets/projects/Retentio/login.webp";
import retentioOverview from "../assets/projects/Retentio/overview.webp";
import retentioSignup from "../assets/projects/Retentio/signup.webp";
import tinyCareBookings from "../assets/projects/TinyCareHub/bookings.webp";
import tinyCareChat from "../assets/projects/TinyCareHub/chat.webp";
import tinyCareDaycares from "../assets/projects/TinyCareHub/daycares.webp";
import tinyCareHome from "../assets/projects/TinyCareHub/home.webp";

export type ProjectImage = {
  src: string;
  alt: string;
  label: string;
};

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tags: string[];
  impact: string[];
  status: string;
  images: ProjectImage[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "himti-internal-tools",
    title: "HIMTI Internal Tools",
    summary:
      "Internal web tools for HIMTI operations, including URL shortening, user management, and organization workflows.",
    description:
      "A suite of internal tools built to support HIMTI BINUS web operations and reduce repetitive administrative work. The platform focuses on maintainable organization utilities, including a URL shortener, account management, and internal service workflows used by the web division.",
    tags: ["Internal Tools", "Web Platform", "CI/CD", "Admin System"],
    impact: [
      "Built operational tools for HIMTI web division workflows.",
      "Supported URL shortening and user management use cases.",
      "Designed around maintainability for organization services.",
    ],
    status: "Organization Platform",
    images: [
      {
        src: himtiShortener,
        alt: "HIMTI Internal Tools URL shortener interface",
        label: "URL Shortener",
      },
      {
        src: himtiUsers,
        alt: "HIMTI Internal Tools user management interface",
        label: "Users",
      },
      {
        src: himtiLogin,
        alt: "HIMTI Internal Tools login screen",
        label: "Login",
      },
    ],
    links: [
      {
        label: "GitHub Organization",
        href: "https://github.com/HIMTI-Binus-University",
      },
    ],
  },
  {
    slug: "retentio",
    title: "Retentio",
    summary:
      "Machine learning customer retention platform using XGBoost to predict churn and surface customer risk signals.",
    description:
      "Retentio is a machine learning based customer retention project that uses XGBoost to predict customer churn. It combines model-driven risk prediction with a product dashboard, customer records, and overview screens so churn insights can be reviewed through a clean operational interface.",
    tags: ["XGBoost", "Machine Learning", "Churn Prediction", "Dashboard"],
    impact: [
      "Used XGBoost to support customer churn prediction workflows.",
      "Presented machine learning insights through dashboard and customer views.",
      "Built product screens including login, overview, and customer management.",
    ],
    status: "ML Product",
    images: [
      {
        src: retentioOverview,
        alt: "Retentio overview dashboard screen",
        label: "Overview",
      },
      {
        src: retentioCustomers,
        alt: "Retentio customers management screen",
        label: "Customers",
      },
      {
        src: retentioCustomerDetail,
        alt: "Retentio customer detail and churn prediction screen",
        label: "Customer Detail",
      },
      {
        src: retentioLogin,
        alt: "Retentio login screen",
        label: "Login",
      },
      {
        src: retentioSignup,
        alt: "Retentio sign up screen",
        label: "Sign Up",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/DffaFyyz/retentio-app",
      },
    ],
  },
  {
    slug: "alzheimer-classification",
    title: "Alzheimer Classification",
    summary:
      "Deep learning classification project using ResNet50 with a web prediction workflow for Alzheimer-related image analysis.",
    description:
      "A deep learning medical-image classification project using ResNet50 for Alzheimer classification. The project presents the prediction workflow through a web interface with a clear home screen, upload/prediction flow, and result-oriented experience.",
    tags: ["ResNet50", "Deep Learning", "Classification", "Computer Vision"],
    impact: [
      "Used ResNet50 as the deep learning backbone for classification.",
      "Presented model predictions through a simple web workflow.",
      "Connected medical-image AI experimentation with an accessible product experience.",
    ],
    status: "Deep Learning",
    images: [
      {
        src: alzheimerHome,
        alt: "Alzheimer Classification home screen",
        label: "Home",
      },
      {
        src: alzheimerPredict,
        alt: "Alzheimer Classification prediction screen",
        label: "Prediction",
      },
      {
        src: alzheimerResearch,
        alt: "Alzheimer Classification research information screen",
        label: "Research",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/DffaFyyz/alzheimer-detection",
      },
    ],
  },
  {
    slug: "malaria-detection",
    title: "Malaria Detection",
    summary:
      "Machine learning malaria detection project with Logistic Regression and Random Forest model options.",
    description:
      "A machine learning project for malaria detection workflows with two available model options: Logistic Regression and Random Forest. The web interface provides a clear entry point and prediction screen so users can run model-based detection through a more approachable product experience.",
    tags: ["Machine Learning", "Logistic Regression", "Random Forest", "Prediction UI"],
    impact: [
      "Implemented two model options: Logistic Regression and Random Forest.",
      "Built a prediction-oriented interface for malaria detection workflows.",
      "Structured the app around a direct home-to-prediction flow.",
    ],
    status: "ML Detection",
    images: [
      {
        src: malariaHome,
        alt: "Malaria Detection home screen",
        label: "Home",
      },
      {
        src: malariaPredict,
        alt: "Malaria Detection prediction screen",
        label: "Prediction",
      },
      {
        src: malariaFeatureExtraction,
        alt: "Malaria Detection feature extraction screen",
        label: "Feature Extraction",
      },
    ],
    links: [
      {
        label: "GitHub Repository",
        href: "https://github.com/DffaFyyz/malaria-detection-app",
      },
    ],
  },
  {
    slug: "tinycarehub",
    title: "TinyCareHub",
    summary:
      "Daycare discovery and booking platform with daycare listings, booking flows, and parent-caregiver chat.",
    description:
      "TinyCareHub is a childcare service platform concept designed around daycare discovery, booking management, and direct communication. The project brings together daycare listings, booking screens, and chat-based coordination into a practical product experience for parents and daycare providers.",
    tags: ["Web App", "Booking Flow", "Chat", "Product UI"],
    impact: [
      "Built product screens for daycare discovery, bookings, and communication.",
      "Structured user flows around parent needs and daycare service management.",
      "Designed a practical interface for service browsing and coordination.",
    ],
    status: "Product Platform",
    images: [
      {
        src: tinyCareHome,
        alt: "TinyCareHub home screen",
        label: "Home",
      },
      {
        src: tinyCareDaycares,
        alt: "TinyCareHub daycare listings screen",
        label: "Daycares",
      },
      {
        src: tinyCareBookings,
        alt: "TinyCareHub bookings screen",
        label: "Bookings",
      },
      {
        src: tinyCareChat,
        alt: "TinyCareHub chat screen",
        label: "Chat",
      },
    ],
  },
];
