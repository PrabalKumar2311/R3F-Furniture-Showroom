import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Scene } from "./components/Scene";
import List from "./components/List";
import { useState, useEffect } from 'react'

function App() {

  const [show, setShow] = useState(false)
  const [mode, setMode] = useState(false)

  const backgroundStyle = {
    backgroundColor : mode ? 'rgb(53, 53, 53)' : 'white',
    color: mode ? 'rgb(237, 237, 237)' : 'rgb(53, 53, 53)'
  }

  return (
    <>
      <Canvas camera={{ position: [0, 4, 16], fov: 42 }}
      style={backgroundStyle}>
        <group position-y={-2}>
          <Scene show={show} style={backgroundStyle} mode={mode}/>
          <ContactShadows opacity={0.32} blur={2} />
        </group>
        <OrbitControls
          maxPolarAngle={Math.PI / 2}
          minDistance={8}
          maxDistance={20}
          enablePan={false}
        />
        <Environment preset="warehouse" />
      </Canvas>

      <List show={show} setShow={setShow} mode={mode} setMode={setMode}/>
    </>
  );
}

export default App;
