import React from 'react'

const creatContext = createContext('children');

function context() {
    const [count, setcount] = useState('');

  return (
    <ThemeContext.Provider value={theme}>
      <children />
    </ThemeContext.Provider>

  );
}

export default context