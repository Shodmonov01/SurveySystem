import { Toaster } from '@/components/ui/toaster'
import { AppLayout } from '@/layouts/app-layout'
import { Routes } from '@/routes'

function App() {
    return (
        <>
            <AppLayout>
                <Routes />
            </AppLayout>
            <Toaster />
        </>
    )
}

export default App
