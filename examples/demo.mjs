import { normalizer, runPipeline } from '../src/index.js';
console.log(runPipeline({ reference: 'فاتورة بمبلغ ٢٥٠ جنيه', hypothesis: 'فاتورة بمبلغ 250 جنيه' }));

const request = 'عاوز ٥ كتب';
console.log(normalizer.searchKey(request)); // عايز 5 كتب
console.log(normalizer.normalizeForTTS(request)); // عايز خمسة كتب
