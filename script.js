function sumOfDistinct(set1, set2) {
    let sum = 0;

    
    for (let i = 0; i < set1.length; i++) {
        let found = false;
        for (let j = 0; j < set2.length; j++) {
            if (set1[i] === set2[j]) {
                found = true;
                break;
            }
        }
        if (!found) sum += set1[i];
    };

    
    for (let i = 0; i < set2.length; i++) {
        let found = false;
        for (let j = 0; j < set1.length; j++) {
            if (set2[i] === set1[j]) {
                found = true;
                break;
            }
        }
        if (!found) sum += set2[i];
    }

    return sum;
};

function calculateDistinctSum() {
    const set1 = document.getElementById("set1").value.split(",").map(Number);
    const set2 = document.getElementById("set2").value.split(",").map(Number);
    const sum = sumOfDistinct(set1, set2);
    document.getElementById("sumResult").textContent = "Sum of distinct elements: " + sum;
};


function dotProduct(v1, v2) {
    let ps = 0;
    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }
    return ps;
};

function checkOrthogonalVectors(vectorPairs) {
    let resultText = "";
    for (let i = 0; i < vectorPairs.length; i++) {
        const pair = vectorPairs[i];
        const v1 = pair[0];
        const v2 = pair[1];
        const ps = dotProduct(v1, v2);
        if (ps === 0) {
            resultText += `Vectors pair ${i + 1} are orthogonal<br>`;
        } else {
            resultText += `Vectors pair ${i + 1} are not orthogonal<br>`;
        }
    }
    document.getElementById("vectorResult").innerHTML = resultText;
};

function checkVectors() {
    const input = document.getElementById("vectorPairs").value;
    const pairs = input.split(";").map(pair => pair.split("|").map(v => v.split(",").map(Number)));
    checkOrthogonalVectors(pairs);
};
