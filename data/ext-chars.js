const extChars = [
  { char: "健", pinyin: "jiàn", strokes: 10, words: ["健康","健壮","健身"] },
  { char: "呱", pinyin: "guā", strokes: 8, words: ["呱呱","呱呱坠地"], isDuoyinzi: true, pronunciations: ["guā","gū"] },
  { char: "咪", pinyin: "mī", strokes: 9, words: ["猫咪","笑眯眯"] },
  { char: "啪", pinyin: "pā", strokes: 11, words: ["啪啪","啪嗒"] },
  { char: "己", pinyin: "jǐ", strokes: 3, words: ["自己","知己","舍己为人"] },
  { char: "康", pinyin: "kāng", strokes: 11, words: ["健康","康复","小康"] },
  { char: "砰", pinyin: "pēng", strokes: 10, words: ["砰砰","砰然"] },
  { char: "糯", pinyin: "nuò", strokes: 20, words: ["糯米","糯糯","软糯"] },
  { char: "艘", pinyin: "sōu", strokes: 15, words: ["一艘","船只"] },
  { char: "蛹", pinyin: "yǒng", strokes: 13, words: ["虫蛹","蛹化","蚕蛹"] },
  { char: "谅", pinyin: "liàng", strokes: 10, words: ["原谅","谅解","体谅"] },
  { char: "骗", pinyin: "piàn", strokes: 12, words: ["骗子","欺骗","骗人"] }
];
function getExtCharSet() { return new Set(extChars.map(function(c){return c.char})); }
function getExtCharInfo(char) { return extChars.find(function(c){return c.char===char}) || null; }
function getAllExtChars() { return extChars; }
module.exports = { extChars: extChars, getExtCharSet: getExtCharSet, getExtCharInfo: getExtCharInfo, getAllExtChars: getAllExtChars };
