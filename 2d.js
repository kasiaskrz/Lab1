// Using the map method to iterate through the 'ages' array
const ages = [25, 31, 42, 77];

let myArray = ages.map(
    (element)=> {
        // If the age is less than 70, double the value
        if (element < 70) {
            console.log(element * 2);
        } else {
            console.log(element);
        }
    }
)

