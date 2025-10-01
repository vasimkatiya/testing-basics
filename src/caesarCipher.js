export function shiftChar(char, shift) {
    const isUpperCase = char >= 'A' && char <= 'Z';
    const isLowerCase = char >= 'a' && char <= 'z';

    if (!isUpperCase && !isLowerCase) return char;

    const base = isUpperCase ? 'A'.charCodeAt(0) : 'a'.charCodeAt(0);
    const charCode = char.charCodeAt(0) - base;
    const shiftedCode = (charCode + shift + 26) % 26;

    return String.fromCharCode(base + shiftedCode);
}

export function caesarCipher(str, shift = 3) {
    return str
        .split('')
        .map(char => shiftChar(char, shift))
        .join('');
}

// Testing
console.log(caesarCipher('xyz', 3));       // abc
console.log(caesarCipher('HeLLo', 3));     // khOOr
console.log(caesarCipher('hello world !', 3)); // khoor zruog !
