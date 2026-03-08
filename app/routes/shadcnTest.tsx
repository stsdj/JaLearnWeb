import React from 'react'
import AppForm from '../components/AppForm'
import { ThemeProvider } from '../components/theme-provider'
import { ModeToggle } from '../components/mode-toggle'
const shadcnTest = () => {
    return (
        <div>
            <ThemeProvider>
                <ModeToggle />
                <AppForm />
            </ThemeProvider>
        </div>
    )
}

export default shadcnTest