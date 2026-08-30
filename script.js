// ==========================================
// RANJANI CHATBOT
// ==========================================


// ==========================================
// RANJANI'S INFORMATION
// ==========================================

const ranjani = {

    introduction:
        "Hi! 👋 I'm Ranjani's virtual assistant. I can tell you about Ranjani's skills, projects, education, experience, and goals.",

    skills:
        "Ranjani is learning and working with HTML, CSS, JavaScript, Java, MySQL, GitHub, and problem solving.",

    projects:
        "Ranjani currently has two projects she is showcasing: Cosmic Odyssey and this chatbot.",

    education:
        "Ranjani is currently in her third year of Computer Science at NGM College, Pollachi. She is expected to graduate in 2027.",

    experience:
        "Ranjani is currently building her technical skills through software practice, internships, coursework, and personal projects.",

    cosmicOdyssey:
        "Cosmic Odyssey is a front-end project based around space. It is an interactive space-themed web project created to explore front-end development.",

    graduation:
        "Ranjani is currently in her third year and is expected to graduate in 2027.",

    goal:
        "Ranjani is working toward becoming a stronger software developer by improving her programming, web development, and problem-solving skills."
};


// ==========================================
// DEFAULT RESPONSE
// ==========================================

const fallbackResponse =
    "Sorry! I don't know the answer to that yet. 😄 You can ask me about Ranjani's skills, projects, education, experience, or goals.";


// ==========================================
// GET HTML ELEMENTS
// ==========================================

const messages = document.getElementById("messages");

const messageForm = document.getElementById("message-form");

const userInput = document.getElementById("user-input");

const clearChatButton = document.getElementById("clear-chat");

const suggestionButtons =
    document.querySelectorAll(".suggestion-button");


// ==========================================
// CLEAN QUESTION
// ==========================================

function cleanQuestion(text) {

    return text
        .toLowerCase()
        .trim()
        .replace(/[?!.,'"]/g, "")
        .replace(/\s+/g, " ");
}


// ==========================================
// GREETINGS
// ==========================================

function isGreeting(question) {

    return (
        question === "hi" ||
        question === "hello" ||
        question === "hey" ||
        question === "hii" ||
        question === "hiii" ||
        question === "hai" ||
        question === "hi there" ||
        question === "hello there" ||
        question === "hey there" ||
        question === "good morning" ||
        question === "good afternoon" ||
        question === "good evening"
    );
}


// ==========================================
// INTRODUCTION QUESTIONS
// ==========================================

function isIntroductionQuestion(question) {

    return (
        question.includes("who are you") ||
       
        question.includes("who is this") ||
        question.includes("introduce yourself") ||
        question.includes("tell me about yourself") ||
        question.includes("can you introduce yourself") ||
        question.includes("may i know who you are")
    );
}


// ==========================================
// SKILL QUESTIONS
// ==========================================

function isSkillQuestion(question) {

    return (
        question === "skill" ||
        question === "skills" ||
        question === "technical skill" ||
        question === "technical skills" ||
        question === "engineering skill" ||
        question === "engineering skills" ||
        question === "what are your skills" ||
        question === "what is your skill" ||
        question === "what skills do you have" ||
        question === "tell me about your skills" ||
        question === "tell me your skills" ||
        question === "what are your technical skills" ||
        question === "what are your engineering skills" ||
        question === "what technical skills do you have" ||
        question === "what technologies do you know" ||
        question === "what technology do you know" ||
        question === "what programming languages do you know" ||
        question === "what skills does ranjani have" ||
        question === "what are ranjanis skills" ||
        question === "what are ranjani skills" ||
        question === "tell me about ranjanis skills"
    );
}


// ==========================================
// PROJECT QUESTIONS
// ==========================================

function isProjectQuestion(question) {

    return (
        question === "project" ||
        question === "projects" ||
        question === "your project" ||
        question === "your projects" ||
        question === "tell me about your project" ||
        question === "tell me about your projects" ||
        question === "tell me your project" ||
        question === "tell me your projects" ||
        question === "what is your project" ||
        question === "what are your projects" ||
        question === "what projects have you built" ||
        question === "what projects have you made" ||
        question === "what projects have you worked on" ||
        question === "what have you built" ||
        question === "what did you build" ||
        question === "what projects does ranjani have" ||
        question === "what are ranjanis projects" ||
        question === "what are ranjani projects" ||
        question === "tell me about ranjanis projects"
    );
}


// ==========================================
// COSMIC ODYSSEY QUESTIONS
// ==========================================

function isCosmicOdysseyQuestion(question) {

    return (
        question === "cosmic odyssey" ||
        question === "cosmic odyssey project" ||
        question === "what is cosmic odyssey" ||
        question === "tell me about cosmic odyssey" ||
        question === "tell me about the cosmic odyssey project"
    );
}


// ==========================================
// EDUCATION QUESTIONS
// ==========================================

function isEducationQuestion(question) {

    return (
        question === "education" ||
        question === "study" ||
        question === "studies" ||
        question === "college" ||
        question === "degree" ||
        question === "what is your education" ||
        question === "tell me about your education" ||
        question === "tell me your education" ||
        question === "what is your educational background" ||
        question === "what is your academic background" ||
        question === "tell me about your educational background" ||
        question === "what do you study" ||
        question === "what are you studying" ||
        question === "what course do you study" ||
        question === "what course are you studying" ||
        question === "which college do you attend" ||
        question === "what college do you attend" ||
        question === "where do you study" ||
        question === "where are you studying" ||
        question === "which university do you attend" ||
        question === "what degree are you studying" ||
        question === "what is ranjanis education" ||
        question === "what is ranjani education" ||
        question === "tell me about ranjanis education" ||
        question === "tell me about ranjani education" ||
        question === "what college does ranjani attend" ||
        question === "where does ranjani study"
    );
}


// ==========================================
// EXPERIENCE QUESTIONS
// ==========================================

function isExperienceQuestion(question) {

    return (
        question === "experience" ||
        question === "internship" ||
        question === "internships" ||
        question === "what is your experience" ||
        question === "tell me about your experience" ||
        question === "tell me your experience" ||
        question === "what work experience do you have" ||
        question === "what professional experience do you have" ||
        question === "do you have internship experience" ||
        question === "tell me about your internship" ||
        question === "tell me about your internships" ||
        question === "what internships have you done" ||
        question === "what internship experience do you have" ||
        question === "what is ranjanis experience" ||
        question === "tell me about ranjanis experience"
    );
}


// ==========================================
// GRADUATION QUESTIONS
// ==========================================

function isGraduationQuestion(question) {

    return (
        question === "graduation" ||
        question === "graduate" ||
        question === "graduation year" ||
        question === "graduating year" ||
        question === "when will you graduate" ||
        question === "when are you graduating" ||
        question === "when do you graduate" ||
        question === "what year will you graduate" ||
        question === "what is your graduation year" ||
        question === "what year are you graduating" ||
        question === "when will ranjani graduate" ||
        question === "what year will ranjani graduate"
    );
}


// ==========================================
// GOAL QUESTIONS
// ==========================================

function isGoalQuestion(question) {

    return (
        question === "goal" ||
        question === "goals" ||
        question === "career" ||
        question === "future" ||
        question === "what is your goal" ||
        question === "what are your goals" ||
        question === "what is your career goal" ||
        question === "what are your career goals" ||
        question === "what do you want to become" ||
        question === "what do you want to do" ||
        question === "what are your future plans" ||
        question === "what is your future goal" ||
        question === "tell me about your goal" ||
        question === "tell me about your goals" ||
        question === "tell me about your career goal" ||
        question === "what is ranjanis goal" ||
        question === "what are ranjanis goals" ||
        question === "what is ranjani goal" ||
        question === "what are ranjani goals"
    );
}


// ==========================================
// GET BOT RESPONSE
// ==========================================

function getBotResponse(userText) {

    const question = cleanQuestion(userText);


    // --------------------------------------
    // GREETING
    // --------------------------------------

    if (isGreeting(question)) {
        return "Hi! 👋 I'm Ranjani's virtual assistant. Ask me anything about Ranjani!";
    }


    // --------------------------------------
    // WHO ARE YOU
    // --------------------------------------

    if (isIntroductionQuestion(question)) {
        return ranjani.introduction;
    }


    // --------------------------------------
    // COSMIC ODYSSEY
    // --------------------------------------

    if (isCosmicOdysseyQuestion(question)) {
        return ranjani.cosmicOdyssey;
    }


    // --------------------------------------
    // PROJECTS
    // --------------------------------------

    if (isProjectQuestion(question)) {
        return ranjani.projects;
    }


    // --------------------------------------
    // SKILLS
    // --------------------------------------

    if (isSkillQuestion(question)) {
        return ranjani.skills;
    }


    // --------------------------------------
    // EDUCATION
    // --------------------------------------

    if (isEducationQuestion(question)) {
        return ranjani.education;
    }


    // --------------------------------------
    // GRADUATION
    // --------------------------------------

    if (isGraduationQuestion(question)) {
        return ranjani.graduation;
    }


    // --------------------------------------
    // EXPERIENCE
    // --------------------------------------

    if (isExperienceQuestion(question)) {
        return ranjani.experience;
    }


    // --------------------------------------
    // GOAL
    // --------------------------------------

    if (isGoalQuestion(question)) {
        return ranjani.goal;
    }


    // --------------------------------------
    // UNKNOWN
    // --------------------------------------

    return fallbackResponse;
}


// ==========================================
// ADD MESSAGE
// ==========================================

function addMessage(text, sender) {

    const message = document.createElement("div");

    message.classList.add("message");


    if (sender === "bot") {

        message.classList.add("bot-message");

    } else {

        message.classList.add("user-message");
    }


    const paragraph = document.createElement("p");

    paragraph.textContent = text;

    message.appendChild(paragraph);

    messages.appendChild(message);


    // Scroll only the message area

    messages.scrollTop =
        messages.scrollHeight;
}


// ==========================================
// SEND MESSAGE
// ==========================================

function sendMessage(text) {

    const question = text.trim();


    if (question === "") {
        return;
    }


    // Display user's message

    addMessage(
        question,
        "user"
    );


    // Empty the input box

    userInput.value = "";


    // Generate bot reply

    setTimeout(function () {

        const response =
            getBotResponse(question);

        addMessage(
            response,
            "bot"
        );

    }, 400);
}


// ==========================================
// FORM SUBMISSION
// ==========================================

messageForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();

        sendMessage(
            userInput.value
        );

    }
);


// ==========================================
// SUGGESTION BUTTONS
// ==========================================

suggestionButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                const question =
                    button.dataset.question;

                sendMessage(question);

            }
        );

    }
);


// ==========================================
// CLEAR CHAT
// ==========================================

clearChatButton.addEventListener(
    "click",
    function () {

        messages.innerHTML = "";

        addMessage(
            "Hi! 👋 I'm Ranjani's virtual assistant. Ask me anything about Ranjani!",
            "bot"
        );

    }
);


// ==========================================
// INITIAL MESSAGE
// ==========================================

messages.innerHTML = "";

addMessage(
    "Hi! 👋 I'm Ranjani's virtual assistant. Ask me anything about Ranjani!",
    "bot"
);