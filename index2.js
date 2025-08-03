app.get("/api/users", (req,res)=>{
    return res.json(users);
});

app.get("users",(req,res)=>{const html=`<ul>`})