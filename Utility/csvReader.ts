import fs from'node:fs';
import {parse} from 'csv-parse/sync'
import {LoginData} from '../interfaces/empData'


export class CSVReader {
    static readCSV(filePath:string):LoginData[]{
        const filecontent = fs.readFileSync(filePath, 'utf-8');
        const records: LoginData[] = parse(filecontent, {
                                columns:true,
                                skip_empty_lines: true,
                                trim:true,
                                bom:true
        });
        return records;
    }
}