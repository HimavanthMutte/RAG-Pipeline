const { PDFParse } = require("pdf-parse");
const fs = require("fs/promises");

const pdfParser = async (filepath) => {
    const buffer = await fs.readFile(filepath);
    const parser = new PDFParse({ data: buffer });
    const result = await parser.getText();
    console.log(result.text);
    return result.text;
};

module.exports = pdfParser;