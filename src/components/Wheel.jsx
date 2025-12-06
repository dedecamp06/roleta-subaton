import { useEffect, useRef, useMemo } from 'react'
import './Wheel.css'

function Wheel({ names, spinning, winner, spinDuration = 3000 }) {
  const canvasRef = useRef(null)
  const rotationRef = useRef(0)
  const animationRef = useRef(null)
  const startTimeRef = useRef(null)

  const colors = useMemo(() => [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A',
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2',
    '#F8B500', '#6C5CE7', '#00B894', '#FDCB6E'
  ], [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(centerX, centerY) - 10

    const drawWheel = (rotation) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      if (names.length === 0) {
        ctx.fillStyle = '#ddd'
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI)
        ctx.fill()
        ctx.fillStyle = '#666'
        ctx.font = 'bold 20px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('Adicione nomes', centerX, centerY)
        return
      }

      const anglePerSegment = (2 * Math.PI) / names.length

      // Desenha os segmentos
      names.forEach((name, index) => {
        const startAngle = rotation + index * anglePerSegment
        const endAngle = startAngle + anglePerSegment

        // Segmento
        ctx.fillStyle = colors[index % colors.length]
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.arc(centerX, centerY, radius, startAngle, endAngle)
        ctx.closePath()
        ctx.fill()

        // Borda
        ctx.strokeStyle = '#fff'
        ctx.lineWidth = 3
        ctx.stroke()

        // Texto
        ctx.save()
        ctx.translate(centerX, centerY)
        ctx.rotate(startAngle + anglePerSegment / 2)
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle = '#fff'
        
        // Começar com fonte grande e ajustar baseado no comprimento
        let fontSize = 24
        if (name.length > 10) fontSize = 22
        if (name.length > 15) fontSize = 20
        if (name.length > 20) fontSize = 18
        if (name.length > 30) fontSize = 16
        if (name.length > 40) fontSize = 14
        if (name.length > 50) fontSize = 12
        if (name.length > 60) fontSize = 11
        if (name.length > 70) fontSize = 10
        
        ctx.font = `bold ${fontSize}px Arial`
        ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
        ctx.shadowBlur = 4
        
        // Largura máxima permitida para o texto (menor para garantir que fique dentro)
        const maxWidth = radius * 0.7
        
        // Quebrar texto em linhas
        const words = name.split(' ')
        let lines = []
        let currentLine = ''
        
        for (let i = 0; i < words.length; i++) {
          const testLine = currentLine === '' ? words[i] : currentLine + ' ' + words[i]
          const metrics = ctx.measureText(testLine)
          
          if (metrics.width > maxWidth && currentLine !== '') {
            lines.push(currentLine)
            currentLine = words[i]
          } else {
            currentLine = testLine
          }
        }
        if (currentLine !== '') {
          lines.push(currentLine)
        }
        
        const finalLines = []
        for (let line of lines) {
          if (ctx.measureText(line).width > maxWidth) {
            const chars = line.split('')
            let tempLine = ''
            for (let char of chars) {
              const testLine = tempLine + char
              if (ctx.measureText(testLine).width > maxWidth && tempLine !== '') {
                finalLines.push(tempLine)
                tempLine = char
              } else {
                tempLine = testLine
              }
            }
            if (tempLine !== '') finalLines.push(tempLine)
          } else {
            finalLines.push(line)
          }
        }
        
        const lineHeight = fontSize + 2
        const totalHeight = finalLines.length * lineHeight
        const startY = -(totalHeight / 2) + (lineHeight / 2)
        
        const textRadius = radius * 0.55
        
        finalLines.forEach((line, i) => {
          ctx.fillText(line, textRadius, startY + i * lineHeight)
        })
        
        ctx.restore()
      })

      ctx.fillStyle = '#2c3e50'
      ctx.beginPath()
      ctx.arc(centerX, centerY, 40, 0, 2 * Math.PI)
      ctx.fill()
      ctx.strokeStyle = '#ecf0f1'
      ctx.lineWidth = 6
      ctx.stroke()

      ctx.fillStyle = '#e74c3c'
      ctx.beginPath()
      ctx.moveTo(centerX, 25)
      ctx.lineTo(centerX - 20, 60)
      ctx.lineTo(centerX + 20, 60)
      ctx.closePath()
      ctx.fill()
      ctx.strokeStyle = '#c0392b'
      ctx.lineWidth = 3
      ctx.stroke()
    }

    if (spinning && winner) {
      const winnerIndex = names.indexOf(winner)
      const anglePerSegment = (2 * Math.PI) / names.length

      const winnerCenterAngle = winnerIndex * anglePerSegment + anglePerSegment / 2
      
      const pointerAngle = -Math.PI / 2
      
      const targetAngle = pointerAngle - winnerCenterAngle
      
      const initialRotation = rotationRef.current
      
      
      const constantSpeed = -8 * Math.PI 
      
    
      const decelerationTime = 2000
      const spinningTime = Math.max(spinDuration - decelerationTime, 1000)
      
     
      const constantSpinDistance = constantSpeed * (spinningTime / 1000)
      
    
      const positionAfterConstantSpin = initialRotation + constantSpinDistance
      

      let finalAngle = targetAngle
      
    
      while (finalAngle > positionAfterConstantSpin) {
        finalAngle -= 2 * Math.PI
      }
      
    
      const minExtraRotations = 3
      while (finalAngle > positionAfterConstantSpin - minExtraRotations * 2 * Math.PI) {
        finalAngle -= 2 * Math.PI
      }
      
      const finalTarget = finalAngle
      
      startTimeRef.current = Date.now()
      
      const animate = () => {
        const elapsed = Date.now() - startTimeRef.current
        
        if (elapsed < spinningTime) {
          const distanceTraveled = constantSpeed * (elapsed / 1000)
          rotationRef.current = initialRotation + distanceTraveled
        } else {
          const decelerationElapsed = elapsed - spinningTime
          const decelerationProgress = Math.min(decelerationElapsed / decelerationTime, 1)
          
          const easeOut = decelerationProgress * (2 - decelerationProgress)
          
          const startDeceleration = initialRotation + constantSpinDistance
          rotationRef.current = startDeceleration + easeOut * (finalTarget - startDeceleration)
        }

        drawWheel(rotationRef.current)

        if (elapsed < spinDuration) {
          animationRef.current = requestAnimationFrame(animate)
        }
      }

      animate()
    } else if (spinning) {
      startTimeRef.current = Date.now()
      const initialRotation = rotationRef.current
      
      const animate = () => {
        const elapsed = Date.now() - startTimeRef.current
        const speed = 0.3
        rotationRef.current = initialRotation + elapsed * speed

        drawWheel(rotationRef.current)

        if (!winner) {
          animationRef.current = requestAnimationFrame(animate)
        }
      }

      animate()
    } else {
      drawWheel(rotationRef.current)
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [names, spinning, winner, spinDuration, colors])

  return (
    <div className="wheel-container">
      <canvas
        ref={canvasRef}
        width={600}
        height={600}
        className="wheel-canvas"
      />
    </div>
  )
}

export default Wheel
