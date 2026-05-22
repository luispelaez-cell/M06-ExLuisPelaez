import fs from 'fs';
import path from 'path';
import express from "express";

import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.listen(3000, () => {
    console.log('Servidor en http://localhost:3000');
});
//1
app.get('/mostraNoms', (req, res) => {
    const ruta = "../ExamenAaDLuisPelaez"
    fs.readdir(ruta, {recursive: true}, (err, files) => {
        if (err) return res.status(500).send('Error');
        res.json({elements: files});
    });
});
//2
app.put('/copiaFicher', (req, res) => {
    const origen = path.join("./Documents", "/FitxerOrigen.txt");
    const desti = path.join("./Documents", "/Docs1", "FitcherDesti.txt");

    fs.copyFile(origen, desti, (err) => {
        if (err) return res.status(500).send(err + 'Error copiant');
        res.send('Fitxer copiat');
    });
});
//que chiste mas malo Jajaj
//3
app.post('/writeBuffersPelaez', (req, res) => {
    const nom = Buffer.from("Luis")
    const cognom = Buffer.from("Pelaez")
    const cognom2 = Buffer.from("Martos")

    fs.mkdir("./Documents/Buffers", {recursive: true}, (err) => {
        if (err) return res.status(500).send('Error');
        res.send('Carpeta creada');
        const writeStream = fs.createWriteStream("./Documents/Buffers/ex4.LuisPelaez.txt")
        writeStream.write(nom+" ")
        writeStream.write(cognom+" ")
        writeStream.write(cognom2+" ")
        writeStream.write("22/05/2026")
        writeStream.end()
    });
})
//4
// se ha intentado
app.post("/llegirImatgePelaez", (req,res, )=>{
    const imatge = "Imatge1.jpg"
    const readableStream = fs.createReadStream("./Imatges/"+imatge,{ highWaterMark: 4096})
    if (imatge[0] === "I" || imatge[0] ==="i" && imatge[7] ==="j" && imatge[8] ==="p"&& imatge[9] ==="g" ||
        imatge[7] ==="p" && imatge[8] ==="n"&& imatge[9] ==="g"){
        readableStream.on('data', (chunk) => {
            console.log(imatge)
            console.log(imatge + " " + chunk)
        })
    }else {
        return res.status(500).send(+'Nah!');
    }

})