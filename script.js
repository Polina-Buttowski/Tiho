document.addEventListener("DOMContentLoaded", () => {
  // 17
  let t17Area = document.querySelector("[data-js='t17-area']")

  function CreateDiv() {
    let x = Math.floor(Math.random() * 660)
    let y = Math.floor(Math.random() * 220)
    let div = document.createElement("div")

    div.style.position = 'absolute'
    div.style.width = '100px'
    div.style.height = '100px'
    div.style.background = '#111'
    div.style.backgroundImage = 'url("img/car.jpg")'
    div.style.backgroundSize = 'cover'
    div.style.left = `${x}px`
    div.style.bottom = `${y}px`
    
    t17Area.append(div)
  }
  setInterval(CreateDiv, 1000)

  // 18
  let t18Area = document.querySelector("[data-js='t18-area']")
  let cars18 = [] 

  function CreateCar18() { 
    let car = document.createElement("div")
    let areaWidth = t18Area.clientWidth
    
    car.style.position = 'absolute'
    car.style.width = '100px'
    car.style.height = '100px'
    car.style.background = '#111'
    car.style.backgroundImage = 'url("img/car.jpg")'
    car.style.backgroundSize = 'cover'
    car.style.left = `${areaWidth}px`
    car.style.bottom = `${Math.floor(Math.random() * 220)}px`
    
    t18Area.append(car)
    cars18.push(car)
  }

  function MoveCars18() { 
    for (let i = cars18.length - 1; i >= 0; i--) {
      let car = cars18[i]
      let left = parseInt(car.style.left)
      
      left = left - 2
      car.style.left = `${left}px`
      
      if (left + 100 < 0) {
        car.remove()
        cars18.splice(i, 1)
      }
    }
    requestAnimationFrame(MoveCars18)
  }

  setInterval(CreateCar18, 1000)
  MoveCars18()

  // 19
  let t19Area = document.querySelector("[data-js='t19-area']")
  let cars19 = [] // переименовал

  function CreateCar19() { // переименовал
    let car = document.createElement("div")
    let areaWidth = t19Area.clientWidth
    let areaHeight = t19Area.clientHeight
    let maxTop = areaHeight - 100
    
    car.style.position = 'absolute'
    car.style.width = '100px'
    car.style.height = '100px'
    car.style.background = '#111'
    car.style.backgroundImage = 'url("img/car.jpg")'
    car.style.backgroundSize = 'cover'
    car.style.left = `${areaWidth}px`
    car.style.top = `${Math.floor(Math.random() * maxTop)}px`
    
    t19Area.append(car)
    cars19.push(car)
  }

  function MoveCars19() { // переименовал
    for (let i = cars19.length - 1; i >= 0; i--) {
      let car = cars19[i]
      let left = parseInt(car.style.left)
      
      left = left - 2
      car.style.left = `${left}px`
      
      if (left + 100 < 0) {
        car.remove()
        cars19.splice(i, 1)
      }
    }
    requestAnimationFrame(MoveCars19)
  }

  setInterval(CreateCar19, 1000)
  MoveCars19()
  



//20
  let t20Area = document.querySelector("[data-js='t20-area']")
  let t20Score = document.querySelector("[data-js='t20-score']")
  let score20 = 0
  let cars20 = []

  function CreateCar20() {
    let car = document.createElement("div")
    let areaWidth = t20Area.clientWidth
    let areaHeight = t20Area.clientHeight
    let maxTop = areaHeight - 100
    
    car.style.position = 'absolute'
    car.style.width = '100px'
    car.style.height = '100px'
    car.style.background = '#111'
    car.style.backgroundImage = 'url("img/car.jpg")'
    car.style.backgroundSize = 'cover'
    car.style.cursor = 'pointer'
    
    car.style.left = `${areaWidth}px`
    car.style.top = `${Math.floor(Math.random() * maxTop)}px`
    
    car.addEventListener('click', function() {
      score20 = score20 + 1
      t20Score.textContent = score20
      
      let index = cars20.indexOf(this)
      if (index !== -1) {
        cars20.splice(index, 1)
      }
      this.remove()
    })
    
    t20Area.append(car)
    cars20.push(car)
  }

  function MoveCars20() {
    for (let i = cars20.length - 1; i >= 0; i--) {
      let car = cars20[i]
      let left = parseInt(car.style.left)
      
      left = left - 2
      car.style.left = `${left}px`
      
      if (left + 100 < 0) {
        car.remove()
        cars20.splice(i, 1)
      }
    }
    requestAnimationFrame(MoveCars20)
  }

  setInterval(CreateCar20, 1000)
  MoveCars20()
  
//21

  let t21Area = document.querySelector("[data-js='t21-area']")
  let t21Score = document.querySelector("[data-js='t21-score']")
  let t21Lives = document.querySelector("[data-js='t21-lives']")
  let t21GameOver = document.querySelector("[data-js='t21-game-over']")
  let t21Restart = document.querySelector("[data-js='t21-restart']")
  
  let score21 = 0
  let lives21 = 3
  let cars21 = []
  let gameActive21 = true
  let createInterval21
  let animationFrame21

  function CreateCar21() {
    if (!gameActive21) return
    
    let car = document.createElement("div")
    let areaWidth = t21Area.clientWidth
    let areaHeight = t21Area.clientHeight
    let maxTop = areaHeight - 100
    
    car.style.position = 'absolute'
    car.style.width = '100px'
    car.style.height = '100px'
    car.style.background = '#111'
    car.style.backgroundImage = 'url("img/car.jpg")'
    car.style.backgroundSize = 'cover'
    car.style.cursor = 'pointer'
    
    car.style.left = `${areaWidth}px`
    car.style.top = `${Math.floor(Math.random() * maxTop)}px`
    
    car.addEventListener('click', function() {
      if (!gameActive21) return
      
      score21 = score21 + 1
      t21Score.textContent = score21
      
      let index = cars21.indexOf(this)
      if (index !== -1) {
        cars21.splice(index, 1)
      }
      this.remove()
    })
    
    t21Area.append(car)
    cars21.push(car)
  }

  function MoveCars21() {
    if (!gameActive21) {
      animationFrame21 = requestAnimationFrame(MoveCars21)
      return
    }
    
    for (let i = cars21.length - 1; i >= 0; i--) {
      let car = cars21[i]
      let left = parseInt(car.style.left)
      
      left = left - 2
      car.style.left = `${left}px`
      
      if (left + 100 < 0) {
        car.remove()
        cars21.splice(i, 1)
        
        lives21 = lives21 - 1
        t21Lives.textContent = lives21
        
        if (lives21 === 0) {
          gameActive21 = false
          t21GameOver.hidden = false
          clearInterval(createInterval21)
        }
      }
    }
    animationFrame21 = requestAnimationFrame(MoveCars21)
  }

  function RestartGame21() {
    gameActive21 = true
    lives21 = 3
    score21 = 0
    t21Lives.textContent = lives21
    t21Score.textContent = score21
    t21GameOver.hidden = true
    
    for (let i = cars21.length - 1; i >= 0; i--) {
      cars21[i].remove()
    }
    cars21 = []
    
    clearInterval(createInterval21)
    createInterval21 = setInterval(CreateCar21, 1000)
  }

  t21Restart.addEventListener('click', RestartGame21)
  
  createInterval21 = setInterval(CreateCar21, 1000)
  MoveCars21()

  enableTooltips()
})