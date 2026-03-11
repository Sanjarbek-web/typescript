// 1-masala
function upperCaseKeys(obj: Record<string,any>): object {
    let newObj : Record<string,any> = {};
    for(let key in obj){
        newObj[key.toUpperCase()] = obj[key];
    }
    return newObj;
}

const data = { name: "Ali", age: 25, country: "Uzbekistan" };

console.log(upperCaseKeys(data));



// 2-masala
function fizzBuzz(n: number): string[] {
    let newArr: string[] = [];
    for(let i = 1;i<=n;i++){
        if(i%3 == 0 && i%5 == 0) newArr.push("FizzBuzz");
        else{
            if(i%3==0) newArr.push("Fizz");
            else if(i%5==0) newArr.push("Buzz");
            else newArr.push(i.toString());
        }
    }
    return newArr;
}

console.log(fizzBuzz(15));



// 3-masala
function getPermutations(str: string): string[] {
    if (str.length === 0) return [""];
    if (str.length === 1) return [str];
    let result: string[] = [];
    for (let i = 0; i < str.length; i++) {
        const currentChar = str[i];
        const remaining = str.slice(0, i) + str.slice(i + 1);
        const perms = getPermutations(remaining);
        for (let perm of perms) {
            result.push(currentChar + perm);
        }
    }
    return result;
}
console.log(getPermutations("abc"));



// 4-masala
function jsonDiff(obj1: any, obj2: any): object {
    let newObj : any = {};
    for(let key in obj1){
        if(obj1[key] != obj2[key]) newObj[key] = {old:obj1[key],new:obj2[key]};
    }
    for(let key in obj2){
        if(!(key in obj1)) newObj[key] = {old:obj1[key],new:obj2[key]};
    }
    return newObj;
}
const oldData = { name: "Ali", age: 25, city: "Toshkent" };
const newData = { name: "Ali", age: 26, country: "Uzbekistan" };
console.log(jsonDiff(oldData, newData));



// 5-masala
function sortIPs(ips: string[]): string[] {
    ips = ips.sort();
    return ips;
}
console.log(sortIPs(["192.168.1.1", "10.0.0.1", "172.16.0.1", "192.168.0.1"]));



// // 6-masala
function compressString(str: string): string {
    let i:number = 0;
    let newStr : string = "";
    while(i<str.length){
        let j:number = i;
        while(str[i] == str[j]) j+=1;
        newStr+=str[i]+(j-i).toString();
        i = j;
    }
    return newStr;
}
console.log(compressString("aaabbcddd")); 
console.log(compressString("hhhello")); 
console.log(compressString("abcd")); 




// 7-masala
function isValidSudoku(board: number[][]): boolean {
    // gorizontal(qatorlar) tekshirish
    for(let i = 0;i<9;i++){
        let seen:number[] = [];
        for(let j = 0;j<9;j++){
            let val:number = board[i][j];
            if(val!=0){
                if(seen.includes(val)) return false;
                else seen.push(val);
            }
        }
    }
    // vertikal(ustunlar) tekshirish
    for(let i = 0;i<9;i++){
        let seen:number[] = [];
        for(let j = 0;j<9;j++){
            let val:number = board[j][i];
            if(val!=0){
                if(seen.includes(val)) return false;
                else seen.push(val);
            }
            
        }
    }

    // 3X3 maydonlarni tekshirish
    for(let i = 0;i<9;i+=3){
        for(let j = 0;j<9;j+=3){
            let seen:number[] = [];
            for(let i1 = 0;i1<3;i1++){
                for(let j1=0;j1<3;j1++){
                    let val:number = board[i+i1][j+j1];
                    if(val!=0){
                        if(seen.includes(val)) return false;
                        else seen.push(val);
                    }
                }
            }
        }
    }
    return true;
}

const board = [
  [5, 3, 0, 0, 7, 0, 0, 0, 0],
  [6, 0, 0, 1, 9, 5, 0, 0, 0],
  [0, 9, 8, 0, 0, 0, 0, 6, 0],
  [8, 0, 0, 0, 6, 0, 0, 0, 3],
  [4, 0, 0, 8, 0, 3, 0, 0, 1],
  [7, 0, 0, 0, 2, 0, 0, 0, 6],
  [0, 6, 0, 0, 0, 0, 2, 8, 0],
  [0, 0, 0, 4, 1, 9, 0, 0, 5],
  [0, 0, 0, 0, 8, 0, 0, 7, 9]
];

console.log(isValidSudoku(board)); 



// 8-masala
function groupAnagrams(words: string[]): string[][] {
    let guruh:any = {};
    for(let i = 0;i<words.length;i++){
        let element:string = words[i]?.split("").sort().join("");

        if(guruh[element]) guruh[element].push(words[i]);
        else guruh[element] = [words[i]];
    }
    let newArr: string[][] = [];
    for(let key in guruh){
        newArr.push(guruh[key]);
    }
    return newArr;
}

console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));
