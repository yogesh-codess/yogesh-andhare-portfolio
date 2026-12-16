const fs=require('node:fs');process.chdir(__dirname);fs.writeFileSync('../public/zoro/widget.js','(()=>{\n'+fs.readFileSync('facts.js','utf8')+'\n'+fs.readFileSync('widget.txt','utf8')+'\n})();');
