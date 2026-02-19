
async function loadData() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();

    const cleaned = users.map(user => ({
        name: user.name,
        nameLength: user.name.length
    }))
    .filter(item => item.name != null);

    return cleaned;
}


async function run() {
    const statusEl = document.getElementById('status');

    try {
        const data = await loadData();
        statusEl.textContent = 'Loaded ' + data.length + ' users';


        const barChartData = data.map(d => ({
            index: d.name.split(' ')[0],
            value: d.nameLength
        }));

        tfvis.render.barchart(
            { name: 'User Name Lengths' },
            barChartData,
            {
                xLabel: 'User',
                yLabel: 'Name Length',
                height: 300,
                width: 500
            }
        );

    } catch (error) {
        statusEl.textContent = 'Failed to load data';
    }
}

document.addEventListener('DOMContentLoaded', run);
