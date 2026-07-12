const { fileTypeFromBuffer } = require("file-type");
const fs = require("fs/promises");

const fileDetector = async (filepath) => {
    const buffer = await fs.readFile(filepath);
    const type = await fileTypeFromBuffer(buffer);
    console.log(type.ext)
    return type.ext
}

module.exports = fileDetector