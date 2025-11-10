import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

// Define the shape of our wizard state
interface WizardStep {
  id: string;
  title: string;
  isCompleted: boolean;
  isActive: boolean;
  stepComponent: ReactNode
}

interface WizardContextType {
  // Current step management
  currentStep: number;
  totalSteps: number;
  steps: WizardStep[];
  
  // Navigation methods
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (stepIndex: number) => void;
  
  // Step management
  addStep: (step: Omit<WizardStep, 'isCompleted' | 'isActive'>) => void;
  completeStep: (stepIndex: number) => void;
  
  // Form data (generic object to store any wizard data)
  formData: Record<string, unknown>;
  updateFormData: (data: Record<string, unknown>) => void;
  
  // Wizard state
  isComplete: boolean;
  canGoNext: boolean;
  canGoPrev: boolean;
}

// Create the context
const WizardContext = createContext<WizardContextType | undefined>(undefined);

// Provider component props
interface WizardProviderProps {
  children: ReactNode;
  initialSteps?: Omit<WizardStep, 'isCompleted' | 'isActive'>[];
}

// Provider component
export const WizardProvider: React.FC<WizardProviderProps> = ({ 
  children, 
  initialSteps = [] 
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Record<string, unknown>>({});
  const [steps, setSteps] = useState<WizardStep[]>(
    initialSteps.map((step, index) => ({
      ...step,
      isCompleted: false,
      isActive: index === 0,
    }))
  );
  

  const totalSteps = steps.length;
  const isComplete = currentStep >= totalSteps;
  const canGoNext = currentStep < totalSteps - 1;
  const canGoPrev = currentStep > 0;

  const updateStepsState = (newCurrentStep: number) => {
    setSteps(prev => prev.map((step, index) => ({
      ...step,
      isActive: index === newCurrentStep,
      isCompleted: index < newCurrentStep,
    })));
  };

  const nextStep = () => {
    if (canGoNext) {
      const newStep = currentStep + 1;
      setCurrentStep(newStep);
      updateStepsState(newStep);
    }
  };

  const prevStep = () => {
    if (canGoPrev) {
      const newStep = currentStep - 1;
      setCurrentStep(newStep);
      updateStepsState(newStep);
    }
  };

  const goToStep = (stepIndex: number) => {
    if (stepIndex >= 0 && stepIndex < totalSteps) {
      setCurrentStep(stepIndex);
      updateStepsState(stepIndex);
    }
  };

  const addStep = (step: Omit<WizardStep, 'isCompleted' | 'isActive'>) => {
    setSteps(prev => [...prev, {
      ...step,
      isCompleted: false,
      isActive: false,
    }]);
  };

  const completeStep = (stepIndex: number) => {
    setSteps(prev => prev.map((step, index) => 
      index === stepIndex ? { ...step, isCompleted: true } : step
    ));
  };

  const updateFormData = (data: Record<string, unknown>) => {
    setFormData(prev => ({ ...prev, ...data }));
  };

  const contextValue: WizardContextType = {
    currentStep,
    totalSteps,
    steps,
    nextStep,
    prevStep,
    goToStep,
    addStep,
    completeStep,
    formData,
    updateFormData,
    isComplete,
    canGoNext,
    canGoPrev,
  };

  return (
    <WizardContext.Provider value={contextValue}>
      {children}
    </WizardContext.Provider>
  );
};

// Custom hook to use the wizard context
export const useWizard = (): WizardContextType => {
  const context = useContext(WizardContext);
  if (!context) {
    throw new Error('useWizard must be used within a WizardProvider');
  }
  return context;
};

// Export the context for advanced use cases
export { WizardContext };