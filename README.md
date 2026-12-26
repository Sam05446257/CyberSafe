#  CyberSafe – Interactive Cybersecurity Web Application

**Learn. Identify. Protect.**

## 1. Introduction

CyberSafe is an interactive cybersecurity web application developed to promote digital security awareness through practical tools and educational resources.

The application brings essential cybersecurity features together in one platform, helping users evaluate password strength, generate secure passwords, check URL reputation, identify phishing indicators, and assess their cybersecurity awareness.

CyberSafe aims to make cybersecurity learning more accessible, practical, and engaging for everyday internet users.

## 2. Problem Statement

With the increasing use of digital platforms, users face various cybersecurity threats, including phishing attacks, malicious URLs, weak passwords, and unsafe online practices.

Many users lack the practical knowledge required to recognize these threats and protect their digital accounts.

CyberSafe addresses this problem by providing an interactive platform where users can explore basic security tools and learn safer digital practices.

## 3. Project Objectives

- Promote cybersecurity awareness and safe browsing habits.
- Help users understand password security.
- Provide a secure password generation feature.
- Check URL reputation using VirusTotal threat intelligence.
- Educate users about common phishing techniques.
- Evaluate basic cybersecurity awareness through an assessment.
- Encourage responsible digital behaviour.

## 4. Key Features

## Password Strength Checker
Evaluates password characteristics such as length, uppercase letters, lowercase letters, numbers, and special characters. Provides suggestions to improve password strength.

## Secure Password Generator
Generates random passwords using browser-based cryptographic randomness.

## URL Reputation Analyzer
Checks submitted URLs against existing VirusTotal reports and displays available malicious, suspicious, harmless, and undetected statistics.

## Phishing Awareness Simulator
Provides simulated phishing examples and interactive feedback to help users recognize suspicious messages and common phishing indicators.

## Cybersecurity Self-Assessment
Allows users to answer security-related questions and receive an awareness score with improvement recommendations.

## Cybersecurity Learning Centre
Provides educational information about cybersecurity threats and safer online practices.

## 5. How the Application Works

1. **User Interaction:** Users access CyberSafe through a web browser and select the cybersecurity feature they want to explore.
2. **Password Analysis:** The password checker evaluates basic password characteristics and displays a strength assessment.
3. **Password Generation:** The generator creates a random password using browser-based cryptographic randomness.
4. **URL Analysis:** Users enter a URL, which is sent to the Python Flask backend.
5. **API Communication:** The backend securely communicates with the VirusTotal API using a server-side API key stored in an environment variable.
6. **Result Display:** Available URL reputation statistics are returned by the backend and displayed on the website.
7. **Awareness Testing:** Users interact with phishing simulations and cybersecurity assessments to improve their awareness.

## 6. Methodology

The project follows a modular web application development approach.

**Phase 1 – Requirement Analysis**

Identify common cybersecurity awareness problems and determine useful features.

**Phase 2 – Interface Development**

Develop the website interface using HTML and CSS.

**Phase 3 – Frontend Functionality**

Implement interactive features using JavaScript.

**Phase 4 – Backend Development**

Build a Python Flask backend to handle URL analysis requests.

**Phase 5 – API Integration**

Integrate the VirusTotal API to retrieve existing URL reputation reports.

**Phase 6 – Testing and Validation**

Test individual features, validate user inputs, and check communication between the frontend, backend, and external API.

## 7. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive interface |
| JavaScript | Interactive functionality |
| Python | Backend programming |
| Flask | Backend web framework |
| VirusTotal API | URL reputation intelligence |
| Requests | HTTP communication with the API |
| python-dotenv | Environment variable configuration |
| Git & GitHub | Version control and project hosting |

## 8. Project Structure

```text
CyberSafe/
│
├── index.html
├── style.css
├── script.js
├── app.py
├── requirements.txt
├── .gitignore
└── README.md
```

**Note:** The `.env` file is created locally during installation. It is excluded from the GitHub repository to protect API credentials.

## 9. Installation and Setup

Follow these steps to run CyberSafe on your local machine.

### Prerequisites

- Python 3 installed
- Git installed
- Visual Studio Code (recommended)
- Internet connection
- VirusTotal account and API key

### Step 1 – Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CyberSafe.git
```

### Step 2 – Navigate to the Project Directory

```bash
cd CyberSafe
```

### Step 3 – Create a Virtual Environment

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

### Step 4 – Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5 – Configure Environment Variables

Create a file named `.env` in the root directory of the project.

Add your VirusTotal API key:

```env
VT_API_KEY=YOUR_VIRUSTOTAL_API_KEY
```

Replace the placeholder with your own VirusTotal API key.

**Important:**
- The `.env` file is required for VirusTotal API integration.
- Never upload `.env` to GitHub.
- Never expose your API key in frontend JavaScript or public source code.
- The `.env` file is excluded through `.gitignore`.

### Step 6 – Run the Application

Start the Flask development server:

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

CyberSafe should now be accessible locally.

## 10. Usage Instructions

- **Password Checker:** Enter a password to view its basic strength assessment.
- **Password Generator:** Generate a random password.
- **URL Analyzer:** Enter a complete HTTP or HTTPS URL to retrieve an existing VirusTotal report.
- **Phishing Simulator:** Review the simulated message and identify whether it contains phishing indicators.
- **Security Assessment:** Answer all questions to receive your cybersecurity awareness score.
- **Learning Centre:** Explore educational information about cybersecurity threats and safe online practices.

## 11. Security and Privacy Considerations

- API credentials are stored in a local `.env` file.
- The `.env` file is excluded from version control using `.gitignore`.
- API keys must never be exposed in frontend JavaScript or committed to GitHub.
- Password checking is performed in the browser; passwords are not intentionally sent to the backend.
- The URL Analyzer retrieves existing VirusTotal reputation reports and does not automatically submit URLs for scanning.
- VirusTotal detection statistics are reputation indicators, not guarantees that a URL is safe.
- Avoid entering private, confidential, or sensitive URLs.
- CyberSafe is an educational project and is not a replacement for professional cybersecurity solutions.

## 12. Future Enhancements

- Introduce additional URL threat detection capabilities.
- Add more phishing scenarios and interactive challenges.
- Improve cybersecurity assessments with detailed recommendations.
- Introduce user progress tracking.
- Expand cybersecurity learning resources.
- Improve accessibility and mobile responsiveness.
- Add additional threat intelligence integrations.

## 13. Contribution

Contributions, suggestions, and improvements are welcome.

To contribute:

1. Fork this repository.
2. Create a new branch.
3. Make your changes.
4. Commit your changes.
5. Submit a pull request.

## 14. License

No license has been selected for this project yet. All rights are reserved by default unless a license is added.

## 15. Author

**CyberSafe – Interactive Cybersecurity Web Application**

GitHub: https://github.com/Sam05446257

---

**CyberSafe – Learn. Identify. Protect.**

*Making cybersecurity awareness more practical, accessible, and interactive.*
