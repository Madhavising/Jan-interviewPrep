function isAnagram(s1, s2) {
  if (s1.length !== s2.length) return false;

  let freq = {};

  for (let ch of s1) {
    freq[ch] = (freq[ch] || 0) + 1;
  }

  for (let ch of s2) {
    if (!freq[ch]) return false;
    freq[ch]--;
  }

  console.log(freq);

  return true;
}

console.log(isAnagram("silent", "listen"));

/* My Method

let str1 = "silent";
let str2 = "listen";

function checkAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  let freq1 = {};
  let freq2 = {};

  for (let i = 0; i < str1.length; i++) {
    if (freq1[str1[i]]) {
      freq1[str1[i]]++;
    } else {
      freq1[str1[i]] = 1;
    }
  }
  for (let j = 0; j < str2.length; j++) {
    if (freq2[str2[j]]) {
      freq2[str2[j]]++;
    } else {
      freq2[str2[j]] = 1;
    }
  }

  for (let key in freq1) {
    if (freq1[key] !== freq2[key]) {
      return false;
    }
  }
  return true;
}
console.log(checkAnagram(str1, str2)); */
