

const ExampleComponent = () => {
    const isVowel = (ch: string): boolean => {
        const vowelList = ['a', 'e', 'i', 'o', 'u']
        return vowelList.includes(ch.toLowerCase())

    }


    const countVowel = (name: string): void => {
        let count = 0
        for (let i = 0; i < name.length; i++)
            if (isVowel(name[i]))
                count++;
        console.log(count)
    }
    const triangle1 = (x: number): void => {
        for (let i = 0; i < x; i++)
            console.log('* '.repeat(i + 1))
    }

    const triangle2 = (x: number): void => {
        for (let i = 0; i < x; i++)
            console.log('* '.repeat(x - i))
    }
    const triangle3 = (x: number): void => {
        for (let i = 0; i < x; i++) {
            console.log('* '.repeat(x))
        }
    }
    const triangle4 = (n: number): void => {
        for (let i = n; i > 0; i--) {
            console.log('* '.repeat(i))
        }
    }
    const triangle5 = (n: number): void => {
        for (let i = 0; i < n; i++) {
            console.log('@ '.repeat(i), '* '.repeat(n - i + 1))
        }
    }

    const takeAverage = (...n: number[]): void => {
        let sum = 0
        for (let i = 0; i < n.length; i++){
            sum += n[i]
        }
        console.log(sum / n.length)
    }


    const countZeros = (...n: number[]): void => {
        let count = 0
        for (let i = 0; i < n.length; i++)
            if (n[i] === 0)
                count++;
        console.log(count)
    }

    const countNumber = (x: number, n: number[]): void => {
        let count = 0
        for (let i = 0; i < n.length; i++)
            if (n[i] === x)
                count++;
        console.log(count)
    }
    // checking for 1 number
    const doesExist = (x: number, n: number[]): void => {
        n.includes(x)
        console.log(true)
        //  for(let i = 0 ; i< n.length; i++)
        //      if (n.includes(x))
        //          console.log(true)

    }

    // checking for 2 numbers
    const doesExist1 = (x:number, y:number, ...n:number[]):void => {
        for(let i = 0 ; i<n.length; i++){
            if(n.includes(x) || n.includes(y))
                console.log(true)
        }
    }

    const minValue = (n: number[]): void => {
        let min = n[0]
        for (let i = 0; i < n.length; i++) {
            if (n[i] < min) {
                min = n[i]
            }

        }

        console.log(`min value is ${min}`)
    }
    const minValue1 = (...n: number[]): void => {
        let min = n[0]
        for (let i = 0; i < n.length; i++) {
            if (n[i] < min) {
                min = n[i]
            }

        }

        console.log(`min value is ${min}`)
    }

    const maxValue = (...n:number[]):void => {
        let max = n[0];
        for(let i=0; i<n.length; i++){
            if(n[i] > max){
                max = n[i];
            }
        }
        console.log(`max value is ${max}`)
    }



    return (
        <div className="flex flex-col">
            <button className="bg-green-500" onClick={() => maxValue(7, 6, 8, 0, 5, 5, 8, 3)}>max value</button>
            <button className="bg-green-500" onClick={() => minValue1(7, 6, 8, 0, 5, 5, 8, 3)}>min value</button>
            <button className="bg-green-500" onClick={() => minValue([7, 6, 8, 0, 5, 5, 8, 3])}>min value</button>
            <button className="bg-green-500" onClick={() => doesExist(5, [7, 6, 8, 0, 5, 5, 8, 3])}>does exist</button>
            <button className="bg-green-500" onClick={() => doesExist1(5,4, 7, 6, 8, 0, 5, 5, 8, 3)}>does exist</button>
            <button className="bg-green-500" onClick={() => countNumber(5, [7, 6, 8, 0, 5, 5, 8, 3])}>count number</button>
            <button className="bg-green-500" onClick={() => countZeros(5, 7, 6, 8, 0, 8, 3)}>count zeros</button>
            <button className="bg-green-500" onClick={() => takeAverage(5, 7, 6, 8, 0, 8, 3)}>average</button>
            <button className="bg-yellow-500" onClick={() => triangle1(5)}>T1</button>
            <button className="bg-red-500" onClick={() => triangle2(5)}>T2</button>
            <button className="bg-teal-500" onClick={() => triangle3(5)}>T3</button>
            <button className="bg-purple-500" onClick={() => triangle4(5)}>T4</button>
            <button className="bg-orange-500" onClick={() => triangle5(5)}>T5</button>
            <button className="" onClick={() => countVowel("Zawar Ali")}>Count Vowel</button>
        </div>
    )
}
export default ExampleComponent