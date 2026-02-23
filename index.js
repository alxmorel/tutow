const express = require('express');
const mysql = require('mysql');
const app = express();

//create connection 

const connection = mysql.createConnection({
    host: "localhost",
    port: '3309',
    user: "root",
    password: "root",
    database: "tutow_bdd"
});

connection.connect((err) => {
    if (err) {
        throw err;
    }
    console.log("connect done to db")
})

// connection.query('SELECT * from userinfo AS USERS_INFOS', (err, rows, fields) => {
//     if (err) throw err
//     console.log(rows);
// })

app.get('/', (req, res) => {
    res.send('hello world')
});

app.get("/insertUser", (req, res) => {
    var todayDate = new Date().toISOString().slice(0, 10);
    console.log(todayDate);
    let user = {
        id_user: 'arierfhd2',
        name: 'Morel',
        surname: 'Alexandre',
        email: 'alexandre.morel69@gmail.com',
        date_subscription: todayDate,
        description: '',
        nb_subscription: 0,
        nb_subscriber: 0,
        nb_total_like: 0,
        nb_video: 0,
    };
    let sql = "INSERT INTO userinfo SET ?";
    let query = connection.query(sql, user, (err, result) => {
        if (err) throw err
        console.log(result);
        res.send("User successfully added !");
    });
});
app.route("/getVideos")
    .get((req, res) => {
        let sql = "SELECT * FROM video";
        let query = connection.query(sql, (err, result) => {
            if (err) throw err
            console.log(result);
            res.send("Videos fetched");
        });
    });

app.get("/getUsers", (req, res) => {
    let sql = "SELECT * FROM userinfo";
    let query = connection.query(sql, (err, result) => {
        if (err) throw err
        console.log(result);
        res.send("Users fetched");
    });
});

app.get("/getUser/:id_user", (req, res) => {
    let sql = `SELECT * FROM userinfo WHERE id_user= "${req.params.id_user}"`;
    let query = connection.query(sql, (err, result) => {
        if (err) throw err
        console.log(result);
        res.send("Single user fetched");
    });
});

app.get("/updateDesc/:id_user", (req, res) => {
    let newDesc = "Jaime beaucoup les slips";
    let sql = `UPDATE userinfo SET description = '${newDesc}' WHERE id_user= "${req.params.id_user}"`;
    let query = connection.query(sql, (err, result) => {
        if (err) throw err
        console.log(result);
        res.send("Description updated");
    });
});

app.get("/removeUser/:id_user", (req, res) => {
    let sql = `DELETE FROM userinfo WHERE id_user= "${req.params.id_user}"`;
    let query = connection.query(sql, (err, result) => {
        if (err) throw err
        console.log(result);
        res.send("User deleted");
    });
});


app.listen("3000", () => {
    console.log("Server is successfully running on port 3000");
});