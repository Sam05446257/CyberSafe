
// ==========================================
// CYBERSAFE - INTERACTIVE CYBERSECURITY TOOLKIT
// ==========================================


// 1. PASSWORD SECURITY CHECKER

const passwordInput = document.getElementById("passwordInput");
const checkPassword = document.getElementById("checkPassword");
const passwordResult = document.getElementById("passwordResult");

if (checkPassword) {
    checkPassword.addEventListener("click", () => {
        const password = passwordInput.value;
        let score = 0;
        const suggestions = [];

        if (password.length >= 8) score++;
        else suggestions.push("Use at least 8 characters.");

        if (/[A-Z]/.test(password)) score++;
        else suggestions.push("Add an uppercase letter.");

        if (/[a-z]/.test(password)) score++;
        else suggestions.push("Add a lowercase letter.");

        if (/[0-9]/.test(password)) score++;
        else suggestions.push("Add a number.");

        if (/[^A-Za-z0-9]/.test(password)) score++;
        else suggestions.push("Add a special character.");

        if (!password) {
            passwordResult.textContent = "Please enter a password.";
            return;
        }

        let strength;

        if (score <= 2) {
            strength = "Weak";
        } else if (score <= 4) {
            strength = "Moderate";
        } else {
            strength = "Strong";
        }

        passwordResult.textContent =
            `Password Strength: ${strength} (${score}/5). ` +
            (suggestions.length
                ? suggestions.join(" ")
                : "Good job! All basic checks passed.");

    });
}


// 2. STRONG PASSWORD GENERATOR

const generatePassword = document.getElementById("generatePassword");
const generatedPassword = document.getElementById("generatedPassword");

if (generatePassword) {
    generatePassword.addEventListener("click", () => {

        const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        const lower = "abcdefghijklmnopqrstuvwxyz";
        const numbers = "0123456789";
        const symbols = "!@#$%^&*()-_=+";

        const allCharacters = upper + lower + numbers + symbols;

        function secureRandom(max) {
            const random = new Uint32Array(1);
            crypto.getRandomValues(random);
            return random[0] % max;
        }

        let password = [
            upper[secureRandom(upper.length)],
            lower[secureRandom(lower.length)],
            numbers[secureRandom(numbers.length)],
            symbols[secureRandom(symbols.length)]
        ];

        while (password.length < 16) {
            password.push(
                allCharacters[secureRandom(allCharacters.length)]
            );
        }

        // Shuffle the password characters
        for (let i = password.length - 1; i > 0; i--) {
            const j = secureRandom(i + 1);
            [password[i], password[j]] = [password[j], password[i]];
        }

        generatedPassword.textContent = password.join("");
    });
}


// 3. REAL URL REPUTATION ANALYZER - VIRUSTOTAL

const analyzeURL = document.getElementById("analyzeURL");
const urlInput = document.getElementById("urlInput");
const urlResult = document.getElementById("urlResult");

if (analyzeURL) {
    analyzeURL.addEventListener("click", async () => {

        const url = urlInput.value.trim();

        if (!url) {
            urlResult.textContent = "Please enter a URL.";
            return;
        }

        // Validate URL format
        try {
            const parsedURL = new URL(url);

            if (!["http:", "https:"].includes(parsedURL.protocol)) {
                throw new Error("Only HTTP and HTTPS URLs are supported.");
            }

        } catch (error) {
            urlResult.textContent =
                "Invalid URL. Enter a complete URL beginning with http:// or https://";
            return;
        }

        analyzeURL.disabled = true;
        urlResult.textContent = "Connecting to VirusTotal...";

        try {
            const response = await fetch("/api/analyze-url", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ url: url })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "URL analysis failed.");
            }

            if (data.status === "not_found") {
                urlResult.textContent = data.message;
                return;
            }

            // Display VirusTotal results safely
            urlResult.replaceChildren();

            const heading = document.createElement("h3");
            heading.textContent = "VirusTotal Analysis Results";
            urlResult.appendChild(heading);

            const results = [
                ["URL", data.url],
                ["Malicious detections", data.detections],
                ["Suspicious detections", data.suspicious],
                ["Harmless detections", data.harmless],
                ["Undetected", data.undetected],
                ["Total engines", data.total]
            ];

            results.forEach(([label, value]) => {
                const paragraph = document.createElement("p");
                paragraph.textContent = `${label}: ${value}`;
                urlResult.appendChild(paragraph);
            });

            const notice = document.createElement("small");
            notice.textContent =
                "Important: These results are reputation signals, not a guarantee that a URL is safe.";
            urlResult.appendChild(notice);

        } catch (error) {
            urlResult.textContent = error.message;
        } finally {
            analyzeURL.disabled = false;
        }
    });
}


// 4. PHISHING AWARENESS SIMULATOR

const phishingYes = document.getElementById("phishingYes");
const phishingNo = document.getElementById("phishingNo");
const phishingResult = document.getElementById("phishingResult");

function showPhishingFeedback(isPhishing) {

    if (!phishingResult) return;

    if (isPhishing) {
        phishingResult.textContent =
            "Correct! This is a simulated phishing message. Warning signs include urgency, suspicious links and requests for sensitive information.";
    } else {
        phishingResult.textContent =
            "Not quite! This example is designed to demonstrate phishing. Always check the sender, links and requests before responding.";
    }
}

if (phishingYes) {
    phishingYes.addEventListener("click", () => {
        showPhishingFeedback(true);
    });
}

if (phishingNo) {
    phishingNo.addEventListener("click", () => {
        showPhishingFeedback(false);
    });
}


// 5. CYBERSECURITY SELF-ASSESSMENT

const assessmentQuestions =
    document.getElementById("assessmentQuestions");

const submitAssessment =
    document.getElementById("submitAssessment");

const assessmentResult =
    document.getElementById("assessmentResult");

const questions = [
    {
        question: "Do you use different passwords for different accounts?",
        options: ["Yes", "No", "Sometimes"],
        safe: "Yes"
    },
    {
        question: "Do you enable two-factor authentication?",
        options: ["Yes", "No", "On important accounts only"],
        safe: "Yes"
    },
    {
        question: "Do you verify links before clicking them?",
        options: ["Always", "Never", "Sometimes"],
        safe: "Always"
    },
    {
        question: "Do you install software only from trusted sources?",
        options: ["Yes", "No", "Sometimes"],
        safe: "Yes"
    },
    {
        question: "Do you regularly update your devices and applications?",
        options: ["Yes", "No", "Sometimes"],
        safe: "Yes"
    }
];

// Build assessment questions
if (assessmentQuestions) {

    questions.forEach((item, index) => {

        const container = document.createElement("div");
        container.className = "assessment-question";

        const heading = document.createElement("h3");
        heading.textContent = `${index + 1}. ${item.question}`;
        container.appendChild(heading);

        item.options.forEach(option => {

            const label = document.createElement("label");
            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = `question${index}`;
            radio.value = option;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(" " + option));

            container.appendChild(label);
        });

        assessmentQuestions.appendChild(container);
    });
}


// Calculate assessment score

if (submitAssessment) {

    submitAssessment.addEventListener("click", () => {

        let score = 0;
        let unanswered = false;

        questions.forEach((item, index) => {

            const selected = document.querySelector(
                `input[name="question${index}"]:checked`
            );

            if (!selected) {
                unanswered = true;
                return;
            }

            if (selected.value === item.safe) {
                score++;
            }
        });

        if (unanswered) {
            assessmentResult.textContent =
                "Please answer all questions before submitting.";
            return;
        }

        let level;
        let advice;

        if (score >= 4) {
            level = "Good";
            advice = "Keep following safe cybersecurity practices.";
        } else if (score >= 2) {
            level = "Moderate";
            advice = "Improve your password habits, link checking and account security.";
        } else {
            level = "Needs Improvement";
            advice = "Start with strong passwords, two-factor authentication and safe browsing.";
        }

        assessmentResult.textContent =
            `Your score: ${score}/5. Security awareness: ${level}. ${advice}`;
    });
}

console.log("CyberSafe toolkit loaded successfully!");


