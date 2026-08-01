// const selectedFruits = document.querySelectorAll(".fruits:checked");
// const selectedFruitValues = [];
// for (let checked of selectedFruits) {
//     selectedFruitValues.push(checked.value)
// }
// console.log(selectedFruitValues);

const fruitCheckboxes = document.getElementsByClassName('fruits');
const selectedFruitValues = [];
for (let checkbox of fruitCheckboxes) {
    if (checkbox.checked) {
        selectedFruitValues.push(checkbox.value);
    }
}
console.log(selectedFruitValues);