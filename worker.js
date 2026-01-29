import { Worker } from "bullmq";

const sendEmail = () =>
  new Promise((res, rej) => setTimeout(() => res(), 2 * 1000));

const myWorker = new Worker(
  "Email Queue",
  async (job) => {
    console.log(`Message record id: ${job.id}`);
    console.log("Processing message");
    console.log(`Sending email to ${job.data.name}`);
    await sendEmail();
    console.log("Email successfully sent");
  },
  {
    connection: {
      host: "127.0.0.1", // or your Redis host
      port: 6379,
    },
  },
);


