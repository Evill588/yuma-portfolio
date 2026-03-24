import React from "react";

type ParentType = "nav" | "section" | "footer" | "header";

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  parent?: ParentType;
}

const Container: React.FC<ContainerProps> = ({
  children,
  className = "",
  parent,
}) => {
  let parentStyles = "";

  switch (parent) {
    case "nav":
      parentStyles = "flex-between";
      break;
    case "section":
    case "footer":
    case "header":
      parentStyles = "py-10";
      break;
    default:
      parentStyles = "";
  }

  return (
    <div className={`max-w-7xl mx-auto px-4 ${parentStyles} ${className}`}>
      {children}
    </div>
  );
};

export default Container;