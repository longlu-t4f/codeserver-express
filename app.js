const express = require('./');
const app = express();

app.get('/', (req, res) => {

  // 返回完整的 HTML 结构
  res.send(`
    <!DOCTYPE html>
    <html lang="zh-CN">ls
    
    <head>
        <meta charset="UTF-8">
        <style>
            body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; background-color: #f0f2f5; }
            .card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            h1 { color: #007bff; }
        </style>
        <title>Express </title>
    </head>
    <body>
        <div class="card">
            <h1>Hello Express</h1>
            <p>code server</p>
            <p>首页</p>
            <p>服务器时间: ${new Date().toLocaleString()}</p>
        </div>
    </body>
    </html>
  `);
});

const PORT = 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
