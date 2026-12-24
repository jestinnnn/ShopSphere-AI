# ShopSphere AI — Intelligent E-Commerce Platform

**A full-stack, AI-powered e-commerce platform integrating the MEAN stack with computer vision and intelligent product recommendations.**

## Project Overview

ShopSphere AI is a smart e-commerce platform designed to enhance the online shopping experience through artificial intelligence. The application combines traditional e-commerce functionalities with image-based product discovery and intelligent recommendations.

Users can browse products, search using images, discover related products, manage shopping carts and place orders. Sellers can manage product listings through a dedicated dashboard.

The platform integrates Angular, Node.js, Express.js, MongoDB and Python-based machine learning models within a modular architecture.

## Key Features

### Customer Module

- User registration and authentication
- Product browsing and catalogue exploration
- Image-based visual search
- Intelligent product recommendations
- Detailed product information
- Shopping cart management
- Checkout and order placement
- Order history

### Seller Module

- Seller registration and authentication
- Dedicated seller dashboard
- Product addition and management
- Product information updates
- Product deletion

### AI Module

- YOLOv8-based object detection
- ResNet and MobileNet-based image feature extraction
- TF-IDF-based textual feature extraction
- Similar product discovery
- Intelligent product recommendations

## AI-Powered Visual Search and Recommendations

ShopSphere AI incorporates computer vision and text-processing techniques to help customers discover relevant products.

| Technique           | Purpose                               |
| ------------------- | ------------------------------------- |
| YOLOv8              | Object detection in uploaded images   |
| ResNet              | Deep visual feature extraction        |
| MobileNet           | Lightweight visual feature extraction |
| TF-IDF              | Textual feature representation        |
| Similarity analysis | Retrieval of related products         |

The Python module contains model training and inference scripts supporting image-based and text-based product discovery.

## Application Screenshots

### Customer Interface

| Registration | Home Page |
|:---:|:---:|
| ![Registration](screenshots/01-customer-registration.jpg) | ![Home](screenshots/03-home.jpg) |

| Shopping Cart | Order History |
|:---:|:---:|
| ![Cart](screenshots/02-cart.jpg) | ![Orders](screenshots/04-orders.jpg) |

### AI-Powered Shopping

| Product Details | Visual Search |
|:---:|:---:|
| ![Product Details](screenshots/05-product-details.jpg) | ![Visual Search](screenshots/06-visual-search-input.jpg) |

**Search Recommendations**

![Recommendations](screenshots/07-search-recommendations.jpg)

### Seller Interface

| Seller Registration | Seller Dashboard |
|:---:|:---:|
| ![Seller Registration](screenshots/08-seller-registration.jpg) | ![Seller Dashboard](screenshots/09-seller-home.jpg) |

**Product Update**

<p align="center">
  <img src="screenshots/10-update-product.jpg" width="40%">
</p>

## System Architecture

```mermaid
flowchart TD
    A[Customer / Seller] --> B[Angular Frontend]
    B --> C[Express REST API]
    C --> D[Authentication and Middleware]
    C --> E[Product and Order Management]
    D --> F[(MongoDB)]
    E --> F
    C --> G[Python AI Module]
    G --> H[YOLOv8 Object Detection]
    G --> I[ResNet / MobileNet]
    G --> J[TF-IDF]
    H --> K[Product Retrieval]
    I --> K
    J --> K
    K --> C
    C --> B
```

## Technology Stack

| Component        | Technology                     |
| ---------------- | ------------------------------ |
| Frontend         | Angular, TypeScript, HTML, CSS |
| Backend          | Node.js, Express.js            |
| Database         | MongoDB                        |
| AI Development   | Python                         |
| Object Detection | YOLOv8                         |
| Deep Learning    | ResNet, MobileNet              |
| Text Processing  | TF-IDF                         |
| Communication    | REST APIs                      |
| Version Control  | Git, GitHub                    |

## Project Structure

```text
ShopSphere-AI/
├── my-express-app/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── constants.js
│   ├── index.js
│   └── package.json
│
├── python/
│   ├── app.py
│   ├── data.py
│   ├── resnet_mobileNet_Train.py
│   ├── tf_idf_Train.py
│   ├── utils.py
│   ├── yoloTrain.py
│   └── requirements.txt
│
├── shop-app/
│   ├── public/
│   ├── src/
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
│
├── screenshots/
├── .gitignore
└── README.md
```

## Installation Instructions

### Prerequisites

- Node.js and npm
- Angular CLI
- Python
- MongoDB or MongoDB Atlas
- Required trained AI model files
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/jestinnnn/ShopSphere-AI.git
cd ShopSphere-AI
```

### 2. Backend Setup

```bash
cd my-express-app
npm install
```

Configure the required environment variables before starting the backend.

```bash
node index.js
```

### 3. Angular Frontend Setup

Open a separate terminal from the project root.

```bash
cd shop-app
npm install
npx ng serve
```

Access the frontend at:

```text
http://localhost:4200
```

### 4. Python AI Module Setup

Open another terminal.

```bash
cd python
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install -r requirements.txt
```

Start the Python inference application:

```bash
python app.py
```

## Environment Variable Configuration

Create a `.env` file inside `my-express-app/`.

Example configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Adjust the variable names and port numbers according to the backend configuration.

Never commit actual credentials, database connection strings or authentication secrets to the repository.

## Python Model Setup

The Python module contains separate scripts for model development.

| Script                      | Purpose                                  |
| --------------------------- | ---------------------------------------- |
| `app.py`                    | AI application and inference entry point |
| `data.py`                   | Data preparation                         |
| `resnet_mobileNet_Train.py` | Visual feature model training            |
| `tf_idf_Train.py`           | Text feature extraction                  |
| `yoloTrain.py`              | YOLO model training                      |
| `utils.py`                  | Supporting utility functions             |

Place the required trained model files and feature representations in the appropriate directories configured by the Python scripts.

Large datasets and trained model weights are excluded from the source repository and may require separate setup.

## Security and Privacy

- Environment-based credential management
- Authentication middleware
- Separate customer and seller workflows
- Exclusion of confidential datasets and credentials from version control
- Controlled access to product management functionalities

## Future Enhancements

- Improved multimodal product recommendations
- Personalized shopping suggestions
- Faster visual search and feature indexing
- Enhanced recommendation ranking
- Cloud deployment
- Automated testing and CI/CD integration
- Responsive mobile shopping interface

## Author

**Jestin Joy**

Developed as an academic full-stack development project integrating artificial intelligence, computer vision and modern web technologies.
