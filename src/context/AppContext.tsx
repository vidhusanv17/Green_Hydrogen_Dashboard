import React, { createContext, useContext, useState, ReactNode } from 'react';

interface SystemData {
  powerGeneration: {
    inputPower: number;
    outputPower: number;
  };
  powerStorage: {
    inputPower: number;
    outputPower: number;
    storageLevel: number;
    capacity: number;
  };
  electrolysis: {
    powerConsumption: number;
    waterInput: number;
    hydrogenProduced: number;
  };
  h2Storage: {
    pressure: number;
    temperature: number;
    hydrogenLevel: number;
  };
}

interface AppContextType {
  systemData: SystemData;
  updatePowerGeneration: (inputPower: number) => void;
  updatePowerStorage: (inputPower: number, outputPower: number) => void;
  updateElectrolysis: (powerConsumption: number, waterInput: number) => void;
  updateH2Storage: (pressure: number, temperature: number, hydrogenLevel: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [systemData, setSystemData] = useState<SystemData>({
    powerGeneration: {
      inputPower: 500,
      outputPower: 425,
    },
    powerStorage: {
      inputPower: 200,
      outputPower: 100,
      storageLevel: 2500,
      capacity: 5000,
    },
    electrolysis: {
      powerConsumption: 400,
      waterInput: 100,
      hydrogenProduced: 8,
    },
    h2Storage: {
      pressure: 350,
      temperature: 25,
      hydrogenLevel: 50,
    },
  });

  const updatePowerGeneration = (inputPower: number) => {
    const outputPower = inputPower * 0.85;
    setSystemData((prev) => ({
      ...prev,
      powerGeneration: { inputPower, outputPower },
    }));
  };

  const updatePowerStorage = (inputPower: number, outputPower: number) => {
    setSystemData((prev) => {
      const newStorageLevel = Math.max(
        0,
        Math.min(
          prev.powerStorage.capacity,
          prev.powerStorage.storageLevel + inputPower - outputPower
        )
      );
      return {
        ...prev,
        powerStorage: {
          ...prev.powerStorage,
          inputPower,
          outputPower,
          storageLevel: newStorageLevel,
        },
      };
    });
  };

  const updateElectrolysis = (powerConsumption: number, waterInput: number) => {
    const hydrogenProduced = powerConsumption * 0.02;
    setSystemData((prev) => ({
      ...prev,
      electrolysis: { powerConsumption, waterInput, hydrogenProduced },
    }));
  };

  const updateH2Storage = (pressure: number, temperature: number, hydrogenLevel: number) => {
    setSystemData((prev) => ({
      ...prev,
      h2Storage: { pressure, temperature, hydrogenLevel },
    }));
  };

  return (
    <AppContext.Provider
      value={{
        systemData,
        updatePowerGeneration,
        updatePowerStorage,
        updateElectrolysis,
        updateH2Storage,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
