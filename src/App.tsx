import './App.css'
import { WizardProvider } from './Context'
import UserInfoStep from './UserInfoStep'
import Wizard from './Wizard'


const stepsData = [
    {
        id: 1,
        title: "User Info",
        isCompleted: false,
        isActive: true,
        stepComponent: UserInfoStep
    },
    {
        id: 1,
        title: "Address",
        isCompleted: false,
        isActive: true,
        stepComponent: <div>Step 2</div>
    }
]

function App() {

  return (
    <WizardProvider initialSteps={stepsData}>
      <Wizard />
    </WizardProvider>
  )
}

export default App
