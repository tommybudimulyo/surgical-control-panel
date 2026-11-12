import type { PageId } from '../App'
import TimeBar from '../components/dashboard/TimeBar'
import EnvironmentPanel from '../components/dashboard/EnvironmentPanel'
import ControlPanel from '../components/dashboard/ControlPanel'
import MedicalGasPanel from '../components/dashboard/MedicalGasPanel'
import AirQualityPanel from '../components/dashboard/AirQualityPanel'

export default function DashboardPage({ go }: { go: (p: PageId) => void }) {
  return (
    <div className="dash">
      {/* Bagian atas: waktu */}
      <TimeBar />

      {/* Bagian bawah: environment | control | gas + air quality */}
      <div className="main-row">
        <EnvironmentPanel />
        <ControlPanel go={go} />
        <div className="right">
          <MedicalGasPanel />
          <AirQualityPanel />
        </div>
      </div>
    </div>
  )
}
