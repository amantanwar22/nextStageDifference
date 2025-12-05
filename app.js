
let rawData = `[ReadScore]:&&&rohitagarwal :STAGE: 1
[CodeScore]:|python->40||spark->20|
[ReadScore]:|python->90||trending->10||Analytics->10||AgenticAI->10|
[QuizScore]:|python->60||spark->40||llm->20|`;



function getLatestBlock(rawData, type) {
    let lines = rawData.split("\n");
    let matches = [];
    let marker = `[${type}Score]:`;

    lines.forEach(line => {
        let trimmed = line.trim();
        if (trimmed.startsWith(marker)) {
            matches.push(trimmed.substring(marker.length));
        }
    });

    if (matches.length === 0) return "";
    return matches[matches.length - 1];
}

function parseBlock(block) {
    if (!block) block = "";
    let parts = block.split("|");

    let temp = {};

    parts.forEach(part => {
        if (part.includes("->")) {
            let [key, value] = part.split("->");
            key = key.trim().toLowerCase();
            value = parseInt(value.trim());
            if (!isNaN(value)) temp[key] = value;
        }
    });

    return {
        python: temp.python || 0,
        spark: temp.spark || 0,
        llm: temp.llm || 0,
    };
}

function convertRawToFinal(rawData) {
    let readBlock = getLatestBlock(rawData, "Read");
    let codeBlock = getLatestBlock(rawData, "Code");
    let quizBlock = getLatestBlock(rawData, "Quiz");

    return {
        read: parseBlock(readBlock),
        code: parseBlock(codeBlock),
        quiz: parseBlock(quizBlock)
    };
}

const data = convertRawToFinal(rawData);


const STAGE2_REQUIREMENTS = {
    read:  { python: 200, spark: 200, llm: 200 },
    code:  { python: 200, spark: 200, llm: 50 },
    quiz:  { python: 1000, spark: 1000, llm: 1000 }
};


function getPointsNeeded(data) {
    let needed = { read:{}, code:{}, quiz:{} };

    ["read", "code", "quiz"].forEach(section => {
        ["python", "spark", "llm"].forEach(skill => {
            let current = data[section][skill] || 0;
            let required = STAGE2_REQUIREMENTS[section][skill];
            needed[section][skill] = Math.max(required - current, 0);
        });
    });
    return needed;
}



function renderCurrentScores(data) {
    return `
LIVE-SCORE ==> rohitagarwal :STAGE: 1
[ReadScore]:|python->${data.read.python}||spark->${data.read.spark}||llm->${data.read.llm}|
[CodeScore]:|python->${data.code.python}||spark->${data.code.spark}||llm->${data.code.llm}|
[QuizScore]:|python->${data.quiz.python}||spark->${data.quiz.spark}||llm->${data.quiz.llm}|
`;
}

function renderRequiredScores() {
    return `
: Stage 2 entry score metrics :
python-read:${STAGE2_REQUIREMENTS.read.python} , spark-read:${STAGE2_REQUIREMENTS.read.spark} , llm-read:${STAGE2_REQUIREMENTS.read.llm}
python-code:${STAGE2_REQUIREMENTS.code.python} , spark-code:${STAGE2_REQUIREMENTS.code.spark} , llm-code:${STAGE2_REQUIREMENTS.code.llm}
python-quiz:${STAGE2_REQUIREMENTS.quiz.python} , spark-quiz:${STAGE2_REQUIREMENTS.quiz.spark} , llm-quiz:${STAGE2_REQUIREMENTS.quiz.llm}
`;
}

function renderPointsNeededBlock(data) {
    let need = getPointsNeeded(data);

    return `
: Points needed to reach next stage :
python-read:${need.read.python} , spark-read:${need.read.spark} , llm-read:${need.read.llm}
python-code:${need.code.python} , spark-code:${need.code.spark} , llm-code:${need.code.llm}
python-quiz:${need.quiz.python} , spark-quiz:${need.quiz.spark} , llm-quiz:${need.quiz.llm}
########################################################
`;
}

$(document).ready(function () {

    let finalOutput = 
        renderCurrentScores(data) +
        "\n" +
        renderRequiredScores() +
        "\n" +
        renderPointsNeededBlock(data);

    $("#terminal").text(finalOutput);
});

