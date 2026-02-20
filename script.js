// ============================================
// 1. MULTIPLY FUNCTION (variable arguments)
// ============================================

function multiply(...args) {
    var validNumbers = [];
    for (var i = 0; i < args.length; i++) {
        var num = parseFloat(args[i]);
        if (!isNaN(num)) {
            validNumbers.push(num);
        }
    }
    if (validNumbers.length === 0) {
        return 1;
    }
    var result = 1;
    for (var i = 0; i < validNumbers.length; i++) {
        result *= validNumbers[i];
    }
    return result;
}

document.getElementById('multiply-btn').addEventListener('click', function() {
    var input = document.getElementById('numbers').value;
    var resultElement = document.getElementById('result');

    if (input.trim() === '') {
        resultElement.textContent = 'Please enter some numbers.';
        console.log('Parsed array:', []);
        return;
    }

    var parts = input.split(',');
    console.log('Parsed array:', parts);

    var result = multiply.apply(null, parts);
    resultElement.textContent = 'Result: ' + result;
});


// ============================================
// 2. API FETCH + DATA VISUALIZATION
// ============================================

async function loadData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    const cleaned = users.map(user => ({
        name: user.name.split(' ')[0],
        latitude: parseFloat(user.address.geo.lat)
    }))
    .filter(item => !isNaN(item.latitude));

    return cleaned;
}

async function run() {
    const statusEl = document.getElementById('status');

    try {
        const data = await loadData();
        statusEl.textContent = 'Loaded ' + data.length + ' users';

        // Bar chart: User latitude (geographic position)
        const barChartData = data
            .sort((a, b) => b.latitude - a.latitude)
            .map(d => ({
                index: d.name,
                value: d.latitude
            }));

        tfvis.render.barchart(
            { name: 'User Locations by Latitude' },
            barChartData,
            {
                xLabel: 'User',
                yLabel: 'Latitude',
                height: 300,
                width: 500
            }
        );

    } catch (error) {
        statusEl.textContent = 'Failed to load data';
    }
}

document.addEventListener('DOMContentLoaded', run);
