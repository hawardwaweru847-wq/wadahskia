const express=require('express');
const multer=require('multer');
const fs=require('fs');
const app=express();

app.use(express.static('.'));
app.use('/uploads',express.static('uploads'));
app.use('/covers',express.static('covers'));

if(!fs.existsSync('uploads'))fs.mkdirSync('uploads');
if(!fs.existsSync('covers'))fs.mkdirSync('covers');

const upload=multer({dest:'temp/'});

app.get('/albums',(req,res)=>{
 const db=JSON.parse(fs.readFileSync('db.json'));
 res.json(db.albums);
});

app.post('/upload',upload.fields([{name:'songs'},{name:'cover'}]),(req,res)=>{
 const db=JSON.parse(fs.readFileSync('db.json'));
 const name=req.body.name;

 let songNames=[];
 req.files['songs'].forEach(f=>{
  const newName=Date.now()+f.originalname;
  fs.renameSync(f.path,'uploads/'+newName);
  songNames.push(newName);
 });

 const coverFile=req.files['cover'][0];
 const coverName=Date.now()+coverFile.originalname;
 fs.renameSync(coverFile.path,'covers/'+coverName);

 db.albums.push({name,cover:coverName,songs:songNames});
 fs.writeFileSync('db.json',JSON.stringify(db));

 res.send('ok');
});

app.listen(3000,()=>console.log('running'));
