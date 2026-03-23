/*
const EventEmitter = require("events");
const emitter = new EventEmitter();

const eventCounts = {
  "user-login":0,
  "user-purchase":0,
  "profile-update":0,
  "user-logout":0,
};

emitter.on("user-login", (user) => {
  eventCounts["user-login"]++;
  console.log(`User logged in!: ${user}`)
  
  //console.log(eventCounts{"user-login"});
});

emitter.on("user-purchase", (user) => {
   eventCounts["user-purchase"]++;
  console.log(`User purchased: ${user}`)
   
  //console.log(user-purchase);
});

emitter.on("profile-update", (user, secname) => {
   eventCounts["profile-update"]++;
  console.log(`${user}  updated their profile: ${secname}`)
  
  //console.log(profile-update);
});

emitter.on("user-logout", (user) => {
  eventCounts["user-logout"]++;
  console.log(`User logged out!: ${user}`)
   
 // console.log(user-logout);
});

emitter.on("summary", () => {
  console.log(eventCounts);

});


emitter.emit("user-login", "harshit");
emitter.emit("user-purchase", "Triumph Speed");
emitter.emit("profile-update","harshit", "sanjana");
emitter.emit("user-logout", "harshit");

emitter.emit("summary"); */



const EventEmitter = require('events');
const emitter = new EventEmitter();
const fs = require('fs/promises');
const path = require('path');

const filePath = path.join(__dirname, "data.json");

let eventCounter = {};

// 🔹 Load File Data (Auto-create if not exists)
const filedDta = async () => {
  try {
    const res = await fs.readFile(filePath, "utf8");
    eventCounter = JSON.parse(res);
  } catch (err) {
    if (err.code === "ENOENT") {
      // File doesn't exist → create default
      eventCounter = {
        login: 0,
        purchase: 0,
        profUpdate: 0,
        logout: 0,
      };

      await fs.writeFile(filePath, JSON.stringify(eventCounter, null, 2));
    } else {
      throw err;
    }
  }
  return eventCounter;
}; 

// 🔹 Login Event
emitter.on('login', (arg) => {
  eventCounter.login = (eventCounter.login || 0) + 1;
  console.log(`${arg.name} logged in successfully`);
});

// 🔹 Purchase Event
emitter.on('purchase', (arg) => {
  eventCounter.purchase = (eventCounter.purchase || 0) + 1;
  console.log(`${arg.name} your purchase of ${arg.item} was successful`);
});

// 🔹 Update Profile Event
emitter.on('profUpdate', (arg) => {
  eventCounter.profUpdate = (eventCounter.profUpdate || 0) + 1;
  console.log(`${arg.username} updated their ${arg.email}`);
});

// 🔹 Logout Event
emitter.on('logout', (arg) => {
  eventCounter.logout = (eventCounter.logout || 0) + 1;
  console.log(`${arg.username} logged out`);
});

// 🔹 Launcher
const startApp = async () => {
  await filedDta();

  console.log("Initial Data:", eventCounter);

  emitter.emit('login', { name: 'Heet' });
  emitter.emit('purchase', { name: 'Heet', item: "Earphones" });
  emitter.emit('profUpdate', { username: "Heet", email: "email" });
  emitter.emit('logout', { username: 'Heet' });

  await fs.writeFile(filePath, JSON.stringify(eventCounter, null, 2));

  console.log("Updated Data Saved:", eventCounter);
};

startApp();