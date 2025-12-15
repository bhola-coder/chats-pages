const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride('_method'));

main()
   .then(() => {
    console.log("connected");
   })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}  

//?Index Route

app.get("/chats", async (req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs", { chats });
});

//?New Route

app.get("/chats/new", (req, res) => {
   // throw new ExpressError(404, "page is not found");
    res.render("new.ejs");
});

//?Create Route

app.post("/chats", (req, res) => {
    try {
        let { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date(),
    });
    newChat.save()
        .then((res) => {
            console.log("chat was saved");
        })
        .catch((err) => {
            console.log(err);
        });
    res.redirect("/chats");
    }catch (err) {
        next(err);
    }
});

//?New Show route
app.get("/chats/:id", async (req, res, next) => {
    let { id }= req.params;
    let chat = await chat.findById(id);
    if(!chat) {
        next( new ExpressError(404, "chat not found"));
    }
    res.render("edit.ejs", {chat});
});

//?Edit route

app.get("/chats/:id/edit", async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});
});

//?Update route
app.put("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let { msg: newMsg } = req.body;
    let updatedchat = await Chat.findByIdAndUpdate(
        id,
        {msg: newMsg },
        { runValidators: true, new: true},
    );
    console.log(updatedchat);
    res.redirect("/chats");
});

//?Destroy route
app.delete("/chats/:id", async (req, res) => {
    let { id } = req.params;
    let deleteChat = await Chat.findByIdAndDelete(id);
    console.log(deleteChat);
    res.redirect("/chats");
});

app.get("/", (req, res) => {
    res.send("Working is done.");
});

//?Error Middelware
app.use((err, req, res, next) => {
    let { status = 500, message = "Something is wrong"} = err;
    res.status(status).send(message);
})

app.listen(8080, () => {
    console.log("server is listening on port 8080.");
});