function 나의기능() {
    alert("기능이 실행됐어요!")
}
// undefined
나의기능()
// undefined
setTimeout(나의기능, 3000)
// 15
// [Violation] 'setTimeout' handler took 8133ms
setTimeout(나의기능, 3000)
16
// [Violation] 'setTimeout' handler took 2982ms
setInterval(나의기능, 2000)
17
// [Violation] 'setInterval' handler took 2192ms
// [Violation] 'setInterval' handler took 1255ms
// [Violation] 'setInterval' handler took 2225ms
// [Violation] 'setInterval' handler took 1518ms
// [Violation] 'setInterval' handler took 1287ms
// [Violation] 'setInterval' handler took 1018ms
// [Violation] 'setInterval' handler took 1506ms
// [Violation] 'setInterval' handler took 6007ms
clearInterval(17)
// [Violation] 'setInterval' handler took 32206ms
// undefined