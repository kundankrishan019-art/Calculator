const input = document.getElementById("numbertype");
const result = document.getElementById("result");
//handling the operatioin 
function handleclick(el) {
    if (el.innerText == "=") {
        result.value = eval(input.value);
    }
    else {
        const exp = `${input.value}${el.innerText}`;
        input.value = exp;
    }
}
//resetting the values
function reset() {
    result.value = "";
    input.value = "";
}