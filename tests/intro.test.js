import { describe, it, expect} from "vitest";
import { calculateAverage, factorial, fizzBuzz, max } from "../src/intro";

describe("max",()=>{
    it("should return the first argument when it is greater",()=>{
        // Arrange
        const a = 3;
        const b = 1;

        // Act
        const result = max(a,b) 

        // Assert
        expect(result).toBe(3)
    }),
    it("should return the second argument when it is greater",()=>{
        expect(max(1,3)).toBe(3)
    }),
    it("should return the first argument when two arguments are equal",()=>{
        expect(max(1,1)).toBe(1)
    })
})

describe("fizzBuzz",()=>{
    it("should return FizzBuzz if the argument divided by 3 and 5 is equal to zero",()=>{
        const n = 15;
        
        const result = fizzBuzz(n)

        expect(result).toBe("FizzBuzz")
    }),
    it("should return Fizz if the argument divided by 3 is equal to zero",()=>{
        expect(fizzBuzz(9)).toBe("Fizz")
    }),
    it("should return Buzz if the argument divided by 5 is equal to zero",()=>{
        expect(fizzBuzz(10)).toBe("Buzz")
    }),
    it("should return the argument as a string if the argument is not divisible by 3 or 5",()=>{
        expect(fizzBuzz(7)).toBe("7")
    })
})

// TDD Approach (write tests first, then implement the function)
describe("calculateAverage",()=>{
    it("should return NaN if array is empty",()=>{
        const arr = []

        const result = calculateAverage(arr)

        expect(result).toBe(NaN)
    }),
    it("should return the average of array elements if array has one element",()=>{
        expect(calculateAverage([3])).toBe(3)
    }),
    it("should return the average of array elements if array has multiple elements",()=>{
        expect(calculateAverage([2,4])).toBe(3)
    }),
    it("should return the average of array elements if array has multiple elements",()=>{
        expect(calculateAverage([2,4,6,8])).toBe(5)
    })
})

// 0! = 1, 1! = 1, 2! = 2*1 = 2, 3! = 3*2*1 = 6, 4! = 4*3*2*1 = 24
describe("factorial",()=>{
    it("should return 1 if the argument is 0",()=>{
        expect(factorial(0)).toBe(1)
    }),
    it("should return 1 if the argument is 1",()=>{
        expect(factorial(1)).toBe(1)
    }),
    it("should return 2 if the argument is 2",()=>{
        expect(factorial(2)).toBe(2)
    }),
    it("should return 6 if the argument is 3",()=>{
        expect(factorial(3)).toBe(6)
    }),
    it("should return 24 if the argument is 4",()=>{
        expect(factorial(4)).toBe(24)
    }),
    it("should return undefined if the argument is negative number",()=>{
        expect(factorial(-1)).toBeUndefined()
    })
})