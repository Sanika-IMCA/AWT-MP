import Desktop from './components/Desktop.jsx'
import MultiplayerCursors from './components/MultiplayerCursors.jsx'

export default function App() {
    return (
        <div className="h-screen w-screen overflow-hidden bg-black relative">
            {/* This layer sits on top and tracks/shows everyone's cursors */}
            <MultiplayerCursors />

            {/* This is your actual OS content */}
            <Desktop />
        </div>
    )
}