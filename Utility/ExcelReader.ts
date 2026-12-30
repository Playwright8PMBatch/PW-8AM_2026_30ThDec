import * as XLSX from 'xlsx'

export class ExcelReader{
    static readExcel<T>(filepath:string, sheetName:string):T[]{
        // Read Excel file
        const workbook = XLSX.readFile(filepath);
        const worksheet = workbook.Sheets[sheetName];

        if(!workbook){
            throw new Error(`workbook not found file path is ${workbook}`)
        }
        if(!worksheet){
            throw new Error(`worksheet not found file path is ${worksheet}`)
        }

        const data = XLSX.utils.sheet_to_json<T>(worksheet);
        return data;
    }
}