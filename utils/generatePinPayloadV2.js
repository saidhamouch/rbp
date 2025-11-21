const encodeImage = require("./encodeImage");

async function generatePayload(index, poster) {
  try {
    const payload = {
      link: poster.posterLink + "?art=5eda570e734ef",
      title: poster.title + " " + "Displate Metal Poster" + " - " + index,
      description:
        poster.title + " " + "Displate Metal Poster" + " " + poster.tags,
      alt_text:
        poster.title + " " + "Displate Metal Poster" + " " + poster.tags,
      //board_id: boardId,
      media_source: {
        source_type: "image_base64",
        content_type: "image/jpeg",
        data: await encodeImage(poster.imageLink),
      },
    };
    return payload;
  } catch (error) {
    console.log(error);
  }
}

module.exports = generatePayload;
