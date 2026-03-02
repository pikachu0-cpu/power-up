const express = require('express');
const fs = require('fs');
const path = require('path');
const XLSX = require('xlsx');

const app = express();
const PORT = 3000;

// 读取 Excel 数据
function getExcelData() {
    const filePath = path.join(__dirname, 'PowerUp1.xlsx');
    const workbook = XLSX.readFile(filePath);
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

    const coursesData = {};
    let currentCourse = null;

    data.slice(1).forEach(row => {
        if (row[0] !== undefined && row[0] !== null) {
            currentCourse = row[0];
            coursesData[currentCourse] = { vocab: [], grammar: '' };
        }

        if (row[1] && row[2] && currentCourse) {
            coursesData[currentCourse].vocab.push({
                en: row[1],
                cn: row[2]
            });
        }

        if (row[3] && currentCourse) {
            coursesData[currentCourse].grammar = row[3];
        }
    });

    return coursesData;
}

// API 路由
app.get('/api/data', (req, res) => {
    const data = getExcelData();
    res.json(data);
});

// 静态文件服务
app.use(express.static(path.join(__dirname, 'public')));

// 主页
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`🚀 PowerUp 出题系统运行在 http://localhost:${PORT}`);
    console.log('按 Ctrl+C 停止服务器');
});
