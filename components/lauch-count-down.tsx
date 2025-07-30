'use client'
import React from 'react'
import { useEffect, useState } from 'react'

const LaunchCountdown = () => {
    const [remainingTime, setRemainingTime] = useState<number>(0)

    useEffect(() => {
        const launchDate = new Date()
        launchDate.setDate(launchDate.getDate() + 30)

        const updateTimer = () => {
            const now = new Date().getTime()
            const distance = launchDate.getTime() - now
            setRemainingTime(distance)
        }

        updateTimer()
        const interval = setInterval(updateTimer, 1000)
        return () => clearInterval(interval)
    }, [])

    const getTimeComponents = () => {
        const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24))
        const hours = Math.floor((remainingTime / (1000 * 60 * 60)) % 24)
        const minutes = Math.floor((remainingTime / 1000 / 60) % 60)
        const seconds = Math.floor((remainingTime / 1000) % 60)
        return { days, hours, minutes, seconds }
    }

    const { days, hours, minutes, seconds } = getTimeComponents()

    return (
        <div className="text-3xl font-semibold text-[#04092f] flex gap-4 justify-center mb-6">
            <div>{days}j</div>
            <div>{hours}h</div>
            <div>{minutes}m</div>
            <div>{seconds}s</div>
        </div>
    )
}

export default LaunchCountdown
