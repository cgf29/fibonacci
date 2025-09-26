function fibonacci(n) {
    if (n <= 0) return "Error"
    if (n <= 2) return 1
    
    let a = 1, b = 1
    for(let i = 3; i <= n; i++) {
        [a, b] = [b, a + b]
    }
    return b
}