const input = document.getElementById("input")
const debounceStatus = document.getElementById("debounceStatus")
const throttleStatus = document.getElementById("throttleStatus")

function throttleFunction(value) {
  throttleStatus.textContent = value;
}

function debounceFunction(value) {
  debounceStatus.textContent = value
}

function myDebounceFunction(fn, delay) {
  let timer;

  return function(...args) {
    clearTimeout(timer)
    timer = setTimeout(() => {
      fn(...args)
    }, delay)
  }
}

function myThrottledFunction(fn, delay) {
  let timer = null;
  let last = 0;

  return function(...args) {
    let now = Date.now()
    if(now - last >= delay) {
      last = now;
      fn(...args)
    } else {
      if(timer) clearTimeout(timer)
      timer = setTimeout(() => {
        last = now;
        fn(...args)
      }, (delay - (now - last))
      )
    }
  }
}

const callWithDebounce = myDebounceFunction(debounceFunction, 1000)
const callWithThrottle = myThrottledFunction(throttleFunction, 1000)

input.addEventListener("input", (e) => {
  callWithDebounce(e.target.value)
  callWithThrottle(e.target.value)
})
