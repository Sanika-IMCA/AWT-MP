import React, { useEffect, useRef } from 'react'

export default function DoomEngine({ onExit }) {
  const screenRef = useRef(null)

  useEffect(() => {
    const screenWidth = 80
    const screenHeight = 40
    const mapWidth = 16
    const mapHeight = 16
    const fov = Math.PI / 3.0
    const depth = 16.0
    const speed = 0.05
    const rotSpeed = 0.03

    const map = [
      1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
      1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,
      1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,
      1,0,0,1,1,0,1,0,0,1,0,0,0,0,0,1,
      1,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,
      1,0,0,1,0,0,0,0,0,1,1,1,1,0,0,1,
      1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
      1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
      1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,
      1,0,0,0,0,0,0,0,0,0,1,1,1,0,0,1,
      1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,
      1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,
      1,0,1,1,1,1,1,0,0,0,1,0,0,0,0,1,
      1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,
      1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
      1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
    ]

    const player = { x: 2.0, y: 2.0, a: 0.0 }
    const keys = { w: false, a: false, s: false, d: false }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onExit()
      
      let key = e.key.toLowerCase()
      if (key === 'arrowup') key = 'w'
      if (key === 'arrowdown') key = 's'
      if (key === 'arrowleft') key = 'a'
      if (key === 'arrowright') key = 'd'

      if (keys.hasOwnProperty(key)) keys[key] = true
    }
    
    const handleKeyUp = (e) => {
      let key = e.key.toLowerCase()
      if (key === 'arrowup') key = 'w'
      if (key === 'arrowdown') key = 's'
      if (key === 'arrowleft') key = 'a'
      if (key === 'arrowright') key = 'd'

      if (keys.hasOwnProperty(key)) keys[key] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    let animationFrameId

    const gameLoop = () => {
      let moveStep = 0
      if (keys.w) moveStep = speed
      if (keys.s) moveStep = -speed
      if (keys.a) player.a -= rotSpeed
      if (keys.d) player.a += rotSpeed

      if (moveStep !== 0) {
        let newX = player.x + Math.cos(player.a) * moveStep
        let newY = player.y + Math.sin(player.a) * moveStep
        
        if (map[Math.floor(newY) * mapWidth + Math.floor(newX)] === 0) {
          player.x = newX
          player.y = newY
        }
      }

      let screenChars = new Array(screenWidth * screenHeight).fill(' ')

      for (let x = 0; x < screenWidth; x++) {
        let rayAngle = (player.a - fov / 2.0) + (x / screenWidth) * fov
        let eyeX = Math.cos(rayAngle)
        let eyeY = Math.sin(rayAngle)

        let distanceToWall = 0
        let hitWall = false

        while (!hitWall && distanceToWall < depth) {
          distanceToWall += 0.1
          let testX = Math.floor(player.x + eyeX * distanceToWall)
          let testY = Math.floor(player.y + eyeY * distanceToWall)

          if (testX < 0 || testX >= mapWidth || testY < 0 || testY >= mapHeight) {
            hitWall = true
            distanceToWall = depth
          } else {
            if (map[testY * mapWidth + testX] === 1) {
              hitWall = true
            }
          }
        }

        let ceiling = (screenHeight / 2.0) - screenHeight / distanceToWall
        let floor = screenHeight - ceiling

        let shade = ' '
        if (distanceToWall <= depth / 4.0) shade = '█'
        else if (distanceToWall < depth / 3.0) shade = '▓'
        else if (distanceToWall < depth / 2.0) shade = '▒'
        else if (distanceToWall < depth) shade = '░'
        else shade = ' '

        for (let y = 0; y < screenHeight; y++) {
          if (y < ceiling) {
            screenChars[y * screenWidth + x] = ' '
          } else if (y > ceiling && y <= floor) {
            screenChars[y * screenWidth + x] = shade
          } else {
            let b = 1.0 - ((y - screenHeight / 2.0) / (screenHeight / 2.0))
            if (b < 0.25) screenChars[y * screenWidth + x] = '#'
            else if (b < 0.5) screenChars[y * screenWidth + x] = 'x'
            else if (b < 0.75) screenChars[y * screenWidth + x] = '.'
            else screenChars[y * screenWidth + x] = ' '
          }
        }
      }

      let frameOutput = ""
      for (let y = 0; y < screenHeight; y++) {
        for (let x = 0; x < screenWidth; x++) {
          frameOutput += screenChars[y * screenWidth + x]
        }
        frameOutput += '\n'
      }

      if (screenRef.current) {
        screenRef.current.innerText = frameOutput
      }

      animationFrameId = requestAnimationFrame(gameLoop)
    }

    gameLoop()

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      cancelAnimationFrame(animationFrameId)
    }
  }, [onExit])

  return (
    <div className="absolute inset-0 bg-black z-50 flex flex-col items-center justify-center font-mono">
      <div className="text-green-500 mb-2 font-bold animate-pulse text-sm">
        [Arrows/WASD] to Move | [ESC] to Exit
      </div>
      <pre 
        ref={screenRef} 
        className="text-[10px] sm:text-xs leading-[0.8] tracking-tighter text-green-500 bg-black border-2 border-green-900 p-2 shadow-[0_0_20px_#00ff0033]"
        style={{ userSelect: 'none' }}
      ></pre>
    </div>
  )
}
