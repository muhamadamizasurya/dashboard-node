fetch('/api/statistik')
.then(res => res.json())
.then(data => {

    // bersihkan chart (jaga-jaga)
    d3.select('#chart').html('');

    const width = 500;
    const height = 300;
    const margin = { top: 20, right: 20, bottom: 50, left: 50 };

    const svg = d3.select('#chart')
        .append('svg')
        .attr('width', width)
        .attr('height', height);

    // skala X (nama prodi)
    const x = d3.scaleBand()
        .domain(data.map(d => d.nama_prodi))
        .range([margin.left, width - margin.right])
        .padding(0.3);

    // skala Y (mahasiswa aktif)
    const y = d3.scaleLinear()
        .domain([0, d3.max(data, d => d.mahasiswa_aktif)])
        .nice()
        .range([height - margin.bottom, margin.top]);

    // batang
    svg.selectAll('rect')
        .data(data)
        .enter()
        .append('rect')
        .attr('x', d => x(d.nama_prodi))
        .attr('y', d => y(d.mahasiswa_aktif))
        .attr('width', x.bandwidth())
        .attr('height', d => height - margin.bottom - y(d.mahasiswa_aktif))
        .attr('fill', 'steelblue');

    // sumbu X
    svg.append('g')
        .attr('transform', `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(x));

    // sumbu Y
    svg.append('g')
        .attr('transform', `translate(${margin.left},0)`)
        .call(d3.axisLeft(y));

        // ===== LINE CHART =====
const width2 = 500;
const height2 = 300;

const svg2 = d3.select('#lineChart')
  .append('svg')
  .attr('width', width2)
  .attr('height', height2);

// urutkan data berdasarkan tahun
data.sort((a, b) => a.tahun - b.tahun);

const x2 = d3.scaleLinear()
  .domain(d3.extent(data, d => d.tahun))
  .range([50, width2 - 20]);

const y2 = d3.scaleLinear()
  .domain([0, d3.max(data, d => d.mahasiswa_aktif)])
  .range([height2 - 40, 20]);

const line = d3.line()
  .x(d => x2(d.tahun))
  .y(d => y2(d.mahasiswa_aktif));

svg2.append('path')
  .datum(data)
  .attr('fill', 'none')
  .attr('stroke', 'green')
  .attr('stroke-width', 2)
  .attr('d', line);

// sumbu
svg2.append('g')
  .attr('transform', `translate(0,${height2 - 40})`)
  .call(d3.axisBottom(x2).tickFormat(d3.format('d')));

svg2.append('g')
  .attr('transform', 'translate(50,0)')
  .call(d3.axisLeft(y2));

// =====================
// GRAFIK 3: PIE CHART
// =====================

const width3 = 300;
const height3 = 300;
const radius = Math.min(width3, height3) / 2;

const svg3 = d3.select('#pieChart')
  .append('svg')
  .attr('width', width3)
  .attr('height', height3)
  .append('g')
  .attr('transform', `translate(${width3 / 2}, ${height3 / 2})`);

const pie = d3.pie()
  .value(d => d.mahasiswa_aktif);

const arc = d3.arc()
  .innerRadius(0)
  .outerRadius(radius);

const color = d3.scaleOrdinal(d3.schemeCategory10);

const pieData = pie(data);

svg3.selectAll('path')
  .data(pieData)
  .enter()
  .append('path')
  .attr('d', arc)
  .attr('fill', (d, i) => color(i));

// =====================
// GRAFIK 4: BAR CHART (LULUSAN)
// =====================

// kelompokkan lulusan per prodi
const lulusanMap = d3.rollup(
    data,
    v => d3.sum(v, d => d.lulusan),
    d => d.nama_prodi
);

const lulusanData = Array.from(lulusanMap, ([key, value]) => ({
    nama_prodi: key,
    lulusan: value
}));

const width4 = 500;
const height4 = 300;
const margin4 = { top: 20, right: 20, bottom: 50, left: 50 };

const svg4 = d3.select('#graduateChart')
    .append('svg')
    .attr('width', width4)
    .attr('height', height4);

const x4 = d3.scaleBand()
    .domain(lulusanData.map(d => d.nama_prodi))
    .range([margin4.left, width4 - margin4.right])
    .padding(0.3);

const y4 = d3.scaleLinear()
    .domain([0, d3.max(lulusanData, d => d.lulusan)])
    .nice()
    .range([height4 - margin4.bottom, margin4.top]);

svg4.selectAll('rect')
    .data(lulusanData)
    .enter()
    .append('rect')
    .attr('x', d => x4(d.nama_prodi))
    .attr('y', d => y4(d.lulusan))
    .attr('width', x4.bandwidth())
    .attr('height', d => height4 - margin4.bottom - y4(d.lulusan))
    .attr('fill', 'orange');

svg4.append('g')
    .attr('transform', `translate(0,${height4 - margin4.bottom})`)
    .call(d3.axisBottom(x4));

svg4.append('g')
    .attr('transform', `translate(${margin4.left},0)`)
    .call(d3.axisLeft(y4));

    // =====================
// GRAFIK 5: AREA CHART
// =====================

// urutkan data berdasarkan tahun
const areaData = data
    .sort((a, b) => a.tahun - b.tahun);

const width5 = 500;
const height5 = 300;
const margin5 = { top: 20, right: 20, bottom: 40, left: 50 };

const svg5 = d3.select('#areaChart')
    .append('svg')
    .attr('width', width5)
    .attr('height', height5);

const x5 = d3.scaleLinear()
    .domain(d3.extent(areaData, d => d.tahun))
    .range([margin5.left, width5 - margin5.right]);

const y5 = d3.scaleLinear()
    .domain([0, d3.max(areaData, d => d.mahasiswa_aktif)])
    .nice()
    .range([height5 - margin5.bottom, margin5.top]);

const area = d3.area()
    .x(d => x5(d.tahun))
    .y0(y5(0))
    .y1(d => y5(d.mahasiswa_aktif));

svg5.append('path')
    .datum(areaData)
    .attr('fill', 'lightblue')
    .attr('d', area);

svg5.append('g')
    .attr('transform', `translate(0,${height5 - margin5.bottom})`)
    .call(d3.axisBottom(x5).ticks(5).tickFormat(d3.format('d')));

svg5.append('g')
    .attr('transform', `translate(${margin5.left},0)`)
    .call(d3.axisLeft(y5));

    // =====================
// GRAFIK 6: SCATTER CHART
// =====================

const width6 = 500;
const height6 = 300;
const margin6 = { top: 20, right: 20, bottom: 40, left: 50 };

const svg6 = d3.select('#scatterChart')
    .append('svg')
    .attr('width', width6)
    .attr('height', height6);

const x6 = d3.scaleLinear()
    .domain(d3.extent(data, d => d.tahun))
    .range([margin6.left, width6 - margin6.right]);

const y6 = d3.scaleLinear()
    .domain([0, d3.max(data, d => d.lulusan)])
    .nice()
    .range([height6 - margin6.bottom, margin6.top]);

svg6.selectAll('circle')
    .data(data)
    .enter()
    .append('circle')
    .attr('cx', d => x6(d.tahun))
    .attr('cy', d => y6(d.lulusan))
    .attr('r', 5)
    .attr('fill', 'purple')
    .attr('opacity', 0.7);

svg6.append('g')
    .attr('transform', `translate(0,${height6 - margin6.bottom})`)
    .call(d3.axisBottom(x6).tickFormat(d3.format('d')));

svg6.append('g')
    .attr('transform', `translate(${margin6.left},0)`)
    .call(d3.axisLeft(y6));

    // =====================
// TABEL DATABASE
// =====================

const tableBody = document.getElementById('dataTable');

data.forEach(d => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${d.tahun}</td>
        <td>${d.nama_prodi}</td>
        <td>${d.mahasiswa_aktif}</td>
        <td>${d.lulusan}</td>
    `;
    tableBody.appendChild(row);
});


});
