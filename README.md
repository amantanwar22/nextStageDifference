## 1) Stage-2 Requirement Mapping

app.js line 62

This object defines the minimum required points for Python, Spark, and LLM across Read, Code, and Quiz sections:

const STAGE2_REQUIREMENTS = {
    read:  { python: 200, spark: 200, llm: 200 },
    code:  { python: 200, spark: 200, llm: 50 },
    quiz:  { python: 1000, spark: 1000, llm: 1000 }
};


This acts as the reference against which the user's current scores are compared.

## 2) Difference Calculator

Function at line 69 app.js :

function getPointsNeeded(data)

This function compares the user's scores with required stage metrics and computes the remaining points needed to level up.

If the user meets/exceeds a requirement → shows 0

Otherwise it returns (required - current)

The output is an object containing 9 values (python, spark, llm × read, code, quiz).

## 3) Renderer for the Difference Block

Function at line 102 app.js

Function responsible for rendering the new section in the output:

function renderPointsNeededBlock(data)

It formats the required difference in the same style as your terminal screenshot, producing lines like:

python-read:120 , spark-read:0 , llm-read:300

