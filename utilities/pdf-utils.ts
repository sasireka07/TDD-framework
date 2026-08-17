import fs from 'fs';
import{PDFParse} from 'pdf-parse';

export class pdfUtils{

    static async readPdf(filePath: string): Promise<string> {
        //Verify whether the PDF file exists
 if(!fs.existsSync(filePath)){
    throw new Error(`PDF File not found within the : ${filePath}`);

}
//Read PDF file as a buffer
const pdfBuffer = fs.readFileSync(filePath);//convert into raw byte format

//convert the PDF buffer into unit8Array(wrapping all the byte content into a single file)
const pdfUint8Array = new Uint8Array(pdfBuffer);

//convert all the bytes collected in unit8Array into a string.
const pdfData=new PDFParse(pdfUint8Array);
const pdfText=(await pdfData.getText()).text;
return pdfText;
    }
};
