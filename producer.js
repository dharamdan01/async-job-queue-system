import {Queue} from "bullmq";

const notificationsQueue = new Queue("Email-Queue", {connection: {
    host: '127.0.0.1',
    port: '6379' // must
}});

async function init()
{
    const response = await notificationsQueue.add("sent to pardeep", {name: "Pardeep Dan", email: "pardeep2323@gmail.com", subject: "leverage of efu life assurance", body: "about advice to taking leverage from efu life assurance"});
    console.log("Job added to queue: ", response.id);
}


init();