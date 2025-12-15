const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
   .then(() => {
    console.log("connected");
   })
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/fakewhatsapp');
}  

let allChats = [
    {
        from: "Aman",
        to: "Bhola",
        msg: "Where r u",
        created_at: new Date(),
    },
    {
        from: "Abhay",
        to: "Aman",
        msg: "not chat me why",
        created_at: new Date(),
    },
    {
        from: "Abhay",
        to: "Bhola",
        msg: "Every thing is good",
        created_at: new Date(),
    },
    {
        from: "Mrutu",
        to: "Bhola",
        msg: "setup is done",
        created_at: new Date(),
    },
];

Chat.insertMany(allChats);