import { calculator } from "./calcu";
import { Reverse } from "./reverse";
import { AnalyzeArr } from "./analyzeArr";
import { Capitalize } from "./capitalize";
import { caesarCipher } from "./caesarCipher";


describe('capitalize', () => {
  test('capitalize the first letter', () => {
    expect(Capitalize("hello")).toBe("Hello");
    expect(Capitalize("javaScript")).toBe("JavaScript");
    expect(Capitalize("")).toBe("");
  });
});


describe('reverse',()=>{
    test("reverse the given string",()=>{
        expect(Reverse("hello")).toBe("olleh");
        expect(Reverse('vasim')).toBe('misav');
        expect(Reverse('')).toBe('');
    })
})



describe('calculator object', () => {
  test("perform basic calc operations", () => {
    expect(calculator.addition(10, 5)).toBe(15);
    expect(calculator.subtraction(10, 5)).toBe(5);
    expect(calculator.multiplication(10, 5)).toBe(50);
    expect(calculator.division(10, 5)).toBe(2);
    expect(calculator.division(10, 0)).toBeNull();
  });
});


describe('caesarCipher',()=>{
    test('shift letters correctly',()=>{
        expect(caesarCipher('xyz',3)).toBe('abc');
        expect(caesarCipher('HeLLo',3)).toBe('khOOr');
        expect(caesarCipher('abc',-3)).toBe('xyz');
    })
});

describe('analyzeArray',()=>{
    test('analyzes an array of numbers',()=>{
        const result = AnalyzeArr([1,8,3,4,2,6]);
        expect(result).toEqual({
            average : 4,
            min : 1,
            max : 8,
            lengths : 6
        })
    })
})