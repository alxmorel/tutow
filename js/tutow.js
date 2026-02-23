fetch("http://localhost:3000/getUsers", {
    method: 'GET',
    mode: "no-cors",
    cache: "no-cache",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" }
}).then(res => {
    return res.text();
}).then(res => {
    console.log("res2", res)

}).catch(res => {
    console.log("Exception : ", res);
})