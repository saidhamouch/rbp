const cron = require("node-cron");

const generatePayload = require("./utils/generatePinPayloadV2");
const createPin = require("./utils/createPinV2");

const file = "posters.json";
const filePath = path.join(__dirname, file);
let data = require("./" + file); // Load once at start

///comment
cron.schedule("*/20 * * * * *", async () => {
  console.log("20 seconds passed: " + new Date().toJSON());
  try {
    for (let j = 0; j < 1 /*data.length*/; j++) {
      const poster = data[j];

      if (!poster.shared) {
        // Generate Pin Payload
        const pinPayload = await generatePayload(j, poster);

        // Create Pin
        const pin = await createPin(pinPayload);
        console.log("Pin created:", pin.data.id);

        // ⭐ UPDATE POSTER OBJECT
        poster.shared = true;
        poster.pin_id = pin.data.id;

        // ⭐ SAVE ARRAY BACK TO FILE
        fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

        console.log("Poster updated & saved.");

        break; // important: stop after 1 poster
      }
    }
  } catch (error) {
    console.log(error);
  }
});
