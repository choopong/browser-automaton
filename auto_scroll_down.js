const interval = 100
let enabled = true

function scrollToBottom() {
  if (enabled) {
    window.scrollTo(0, document.body.scrollHeight)
  }
  setTimeout(scrollToBottom, interval)
}

setTimeout(scrollToBottom, interval)
