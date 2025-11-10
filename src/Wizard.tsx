import { useWizard } from "./Context"



const Wizard = () => {

    const {currentStep, steps, } = useWizard()

    console.log(currentStep)
    const {stepComponent: CurrentStepComponent} = () => steps[currentStep]

    return <div>
        <Step>
            <CurrentStepComponent />
        </Step>
    </div>
}

export default Wizard