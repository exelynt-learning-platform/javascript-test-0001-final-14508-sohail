function printDiamond(n) {
    let result = "";

    // Upper half (including middle)
    for (let i = 1; i <= n; i++) {
        let row = "";

        // Leading spaces
        for (let j = i; j < n; j++) {
            row += " ";
        }

        // Stars with spaces between
        for (let j = 1; j <= (2 * i - 1); j++) {
            if (j === 1 || j === (2 * i - 1)) {
                row += "*";
            } else {
                row += " ";
            }
        }

        result += row + "\n";
    }

    // Lower half
    for (let i = n - 1; i >= 1; i--) {
        let row = "";

        // Leading spaces
        for (let j = n; j > i; j--) {
            row += " ";
        }

        // Stars with spaces between
        for (let j = 1; j <= (2 * i - 1); j++) {
            if (j === 1 || j === (2 * i - 1)) {
                row += "*";
            } else {
                row += " ";
            }
        }

        result += row + "\n";
    }

    console.log(result);
}

printDiamond(5);
