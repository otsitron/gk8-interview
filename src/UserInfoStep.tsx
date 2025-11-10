import { useWizard } from "./Context";

const UserInfoStep = () => {
    const {name, setName, email, setEmail} = useWizard()


    const setNameHandler = (e) => {
        const currentValue = e.target.value
        setName(currentValue)
    }

    const validate = () => {
        
    }


    return <div>
        <input value={name} onChange={setNameHandler} onBlur={validate} />
    </div>
}

export default UserInfoStep;