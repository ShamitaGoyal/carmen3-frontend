import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ToastProvider } from './components/Toast'

import Mode from './routes/Mode/Mode'
import ServerConnection from './routes/ServerConnection/ServerConnection'
import Welcome from './routes/Welcome/Welcome'
import Home from './routes/Home/Home'
import HomeStrategies from './routes/HomeStrategies/HomeStrategies'
import StrategyInteraction from './routes/StrategyInteraction/StrategyInteraction'
import Break from './routes/Break/Break'
import BreakSession from './routes/BreakSession/BreakSession'
import Help from './routes/Help/Help'
import TextSetting from './routes/TextSetting/TextSetting'
import VolumeSetting from './routes/VolumeSetting/VolumeSetting'
import SpeedSetting from './routes/SpeedSetting/SpeedSetting'
import Settings from './routes/Settings/Settings'
import AdminSettings from './routes/AdminSettings/AdminSettings'
import ProgressBarDemo from './routes/ProgressBarDemo/ProgressBarDemo'
import UiPreview from './routes/UiPreview/UiPreview'

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/mode" replace />} />
          <Route path="/mode" element={<Mode />} />
          <Route path="/server-connection" element={<ServerConnection />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/home" element={<Home />} />
          <Route path="/home-strategies" element={<HomeStrategies />} />
          <Route path="/strategy-interaction" element={<StrategyInteraction />} />
          <Route path="/break" element={<Break />} />
          <Route path="/break-session/:minutes" element={<BreakSession />} />
          <Route path="/help" element={<Help />} />
          <Route path="/text-setting" element={<TextSetting />} />
          <Route path="/volume-setting" element={<VolumeSetting />} />
          <Route path="/speed-setting" element={<SpeedSetting />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/admin-settings" element={<AdminSettings />} />
          <Route path="/progressbar" element={<ProgressBarDemo />} />
          <Route path="/ui-preview" element={<UiPreview />} />
          <Route path="*" element={<Navigate to="/mode" replace />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  )
}
