import fs from 'node:fs/promises';
import {reviewAssessment} from '../assessment.mjs';
const filename=process.argv[2];
if(!filename){console.error('Usage: node examples/review-evidence.mjs assessment.json');process.exit(2);}
try {const result=reviewAssessment(JSON.parse(await fs.readFile(filename,'utf8')));console.log(JSON.stringify(result,null,2));process.exitCode=result.blockers.length?1:0;} catch(error){console.error('Cannot review assessment: '+error.message);process.exitCode=2;}
