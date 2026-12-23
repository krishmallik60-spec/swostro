import React, { createContext, useContext } from 'react';

const DemoContactContext = createContext(null);

export function DemoContactProvider({ onDemo, children }) {
  return <DemoContactContext.Provider value={onDemo}>{children}</DemoContactContext.Provider>;
}

export default function DemoContactLink({ onClick, children, ...props }) {
  const onDemo = useContext(DemoContactContext);
  return (
    <a
      {...props}
      href="#contact"
      onClick={(event) => {
        event.preventDefault();
        onClick?.(event);
        onDemo?.();
      }}
    >
      {children}
    </a>
  );
}
