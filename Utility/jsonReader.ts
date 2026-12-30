import * as fs from 'node:fs';
import * as path from 'node:path'
import process from 'process';
import { json } from 'node:stream/consumers';

export function readJson<T>(fileName:string):T{
    const filepath = path.resolve(process.cwd(),fileName);
    const fileContent = fs.readFileSync(filepath,'utf-8');

    const jsonData:T = JSON.parse(fileContent);
    return jsonData;
}